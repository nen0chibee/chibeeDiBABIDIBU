import { useEffect, useRef, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import type { Field, MenuItem } from '../../content-schema.ts'
import avatar from '../assets/avatar.png'
import { menu, menuItems, shop } from '../content.ts'
import { EnvelopeBack, EnvelopeFront, flap, Seal } from '../scene/Envelope.tsx'
import { copyText } from '../lib/copy.ts'
import { fieldError } from '../lib/form.ts'
import { fillTemplate, formatWon, orderLines, orderTotal, pickOnly, toMan, type Order } from '../lib/order.ts'

export type Letter = {
  sealed: boolean
  order: Order
  values: Record<string, string>
  errors: Record<string, string>
  orderError: string
  status: string
}

export const blankLetter: Letter = { sealed: false, order: {}, values: {}, errors: {}, orderError: '', status: '' }

type Props = { state: Letter; onChange: Dispatch<SetStateAction<Letter>> }

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <span className="stepper-label">{label}</span>
      <button type="button" aria-label={`${label} 줄이기`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output>{value}</output>
      <button type="button" aria-label={`${label} 늘리기`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

function ItemCard({ item, line, onChange }: { item: MenuItem; line?: Order[string]; onChange: (line?: Order[string]) => void }) {
  const special = line?.special ? item.special : undefined
  const picked = !!line
  return (
    <li className={`item-card${picked ? ' picked' : ''}`}>
      <button type="button" className="item-pick" aria-pressed={picked} onClick={() => onChange(picked ? undefined : { quantity: 1, tracks: item.tracks?.base })}>
        <span className="item-name">{item.name}</span>
        <span className="price">
          {toMan(item.price)} / {item.over ? `${item.over.upTo}${item.unit}까지` : item.unit}
        </span>
        {(item.note || item.over) && (
          <span className="item-note">
            {[item.note, item.over && `${item.over.upTo}${item.unit} 초과 시 1${item.unit}당 +${toMan(item.over.price)}`].filter(Boolean).join(' · ')}
          </span>
        )}
      </button>
      {line && (
        <div className="item-controls">
          <Stepper
            label={special ? '참여 인원 수' : item.over ? `${item.name} 인원` : `${item.name} 수량`}
            value={line.quantity}
            min={0}
            max={99}
            onChange={(quantity) => onChange(quantity === 0 ? undefined : { ...line, quantity })}
          />
          {item.special && (
            <label className="double">
              <input
                type="checkbox"
                checked={!!line.special}
                onChange={(e) => onChange({ quantity: 1, tracks: item.tracks?.base, special: e.target.checked })}
              />
              <span>
                {item.special.name} ({toMan(item.special.price)} / {item.special.unit}
                {item.special.note && ` · ${item.special.note}`})
              </span>
            </label>
          )}
          {item.tracks && !special && (
            <label className="tracks">
              <span>
                곡당 원하는 트랙 수
                <small>
                  기본 {item.tracks.base}트랙, 넘으면 트랙당 +{toMan(item.tracks.price)}
                </small>
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                value={line.tracks ?? ''}
                onChange={(e) => {
                  const n = Math.min(99, Math.floor(Number(e.target.value)))
                  onChange({ ...line, tracks: n >= 1 ? n : undefined })
                }}
                onBlur={() => line.tracks === undefined && onChange({ ...line, tracks: item.tracks!.base })}
              />
            </label>
          )}
          {item.double && (
            <label className="double">
              <input type="checkbox" checked={!!line.double} onChange={(e) => onChange({ ...line, double: e.target.checked })} />
              {item.double} (총액 ×2)
            </label>
          )}
        </div>
      )}
    </li>
  )
}

const blanks = () => Object.fromEntries(shop.fields.map((f) => [f.label, '']))

function letterText(state: Letter) {
  return fillTemplate(shop.template, {
    ...blanks(),
    ...state.values,
    '신청 내역': orderLines(menuItems, state.order),
    '예상 금액': `${formatWon(orderTotal(menuItems, state.order))} (상담 후 확정)`,
  })
}

function FieldInput({ field, id, value, error, onChange }: { field: Field; id: string; value: string; error?: string; onChange: (v: string) => void }) {
  const common = {
    id,
    value,
    required: field.required,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined,
  }
  return (
    <div className="field">
      <label htmlFor={id}>
        {field.label} <span className="field-required">{field.required ? '(필수)' : '(선택)'}</span>
      </label>
      {field.type === 'textarea' ? (
        <textarea {...common} rows={3} maxLength={1000} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === 'select' ? (
        <select {...common} onChange={(e) => onChange(e.target.value)}>
          <option value="">골라 주세요</option>
          {field.options!.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type="text"
          inputMode={field.type === 'number' ? 'numeric' : undefined}
          maxLength={field.type === 'number' ? 2 : 200}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

/** 편지가 봉투에 들어가고 밀랍으로 봉해지는 그림 */
const SealingEnvelope = () => (
  <svg className="sealing" viewBox="-8 -130 672 580" aria-hidden="true">
    <EnvelopeBack />
    <path className="env-flap flap-open" d={flap} />
    <g className="slip">
      <path className="sheet" d="M40 24H616V400H40Z" />
      <path className="sheet-lines" d="M80 70H576M80 108H576M80 146H470" />
    </g>
    <EnvelopeFront />
    <path className="env-flap flap-shut" d={flap} />
    <g className="stamp-down">
      <Seal />
    </g>
  </svg>
)

const COPIED = '편지를 복사했어요. 아래 디스코드로 보내 주세요.'

export function LetterPanel({ state, onChange }: Props) {
  const { sealed, order, values, errors, orderError, status } = state
  const heading = useRef<HTMLHeadingElement>(null)
  const wasSealed = useRef(sealed)
  const total = orderTotal(menuItems, order)

  // 편지를 봉하거나 다시 펼치면 화면 읽기 프로그램과 키보드 사용자를 위해 제목으로 이동합니다.
  useEffect(() => {
    if (wasSealed.current === sealed) return
    wasSealed.current = sealed
    heading.current?.focus()
    heading.current?.closest('.panel-scroll')?.scrollTo(0, 0)
  }, [sealed])

  const patch = (next: Partial<Letter>) => onChange((prev) => ({ ...prev, ...next }))

  // only: 하나만 고르는 묶음이면 그 묶음의 id 목록
  const setLine = (id: string, line?: Order[string], only?: string[]) =>
    onChange((prev) => {
      let next = { ...prev.order }
      if (!line) delete next[id]
      else if (only) next = pickOnly(next, only, id, line)
      else next[id] = line
      return { ...prev, order: next, orderError: '' }
    })

  const copy = async (text: string, done: string, failed = '아래 버튼으로 복사해 주세요.') => {
    patch({ status: '' })
    const ok = await copyText(text)
    patch({ status: ok ? done : failed })
  }

  const seal = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const found: Record<string, string> = {}
    for (const field of shop.fields) {
      const error = fieldError(field, values[field.label] ?? '')
      if (error) found[field.label] = error
    }
    const noOrder = !menuItems.some((item) => order[item.id])
    const firstBad = shop.fields.findIndex((f) => found[f.label])
    if (noOrder || firstBad >= 0) {
      patch({ errors: found, orderError: noOrder ? '부탁할 작업을 하나 이상 골라 주세요' : '' })
      form.querySelector<HTMLElement>(noOrder ? '.item-pick' : `#field-${firstBad}`)?.focus()
      return
    }
    patch({ errors: {}, orderError: '', sealed: true, status: '' })
    void copy(letterText(state), COPIED)
  }

  if (sealed) {
    return (
      <div className="letter sent">
        <h2 ref={heading} tabIndex={-1}>
          편지를 봉했어요
        </h2>
        <SealingEnvelope />
        <p className="status" role="status">
          {status}
        </p>
        <div className="discord">
          <h3>디스코드로 부치기</h3>
          <p className="discord-id">{shop.discordId}</p>
          <button type="button" className="button" onClick={() => copy(shop.discordId, 'ID를 복사했어요.', 'ID를 직접 선택해서 복사해 주세요.')}>
            ID 복사
          </button>
          <p className="hint">디스코드의 친구 추가하기에 ID를 붙여 넣고, 친구가 되면 편지를 붙여 넣어 보내 주세요.</p>
        </div>
        <pre className="receipt">{letterText(state)}</pre>
        <button type="button" className="button primary wide" onClick={() => copy(letterText(state), COPIED)}>
          편지 다시 복사
        </button>
        <div className="button-row">
          <button type="button" className="button" onClick={() => patch({ sealed: false, status: '' })}>
            편지 고치기
          </button>
          <button type="button" className="button" onClick={() => onChange(blankLetter)}>
            새 편지 쓰기
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="letter" noValidate onSubmit={seal}>
      <div className="letter-head">
        <h2 ref={heading} tabIndex={-1}>
          <span lang="en">Dear.</span> {shop.letterTo}
        </h2>
        <span className="postage" aria-hidden="true">
          <img src={avatar} alt="" />
        </span>
      </div>
      <p className="greeting">안녕하세요, 아래 작업을 부탁드리고 싶어요.</p>
      {orderError && (
        <p className="field-error" role="alert">
          {orderError}
        </p>
      )}
      {menu.sections.map((section) => (
        <section key={section.title}>
          <h3>
            {section.title}
            {section.pick && <small className="pick-one"> 하나만 골라 주세요</small>}
          </h3>
          <ul className="item-list">
            {section.items.map((item) => (
              <ItemCard key={item.id} item={item} line={order[item.id]} onChange={(line) => setLine(item.id, line, section.pick && section.items.map((i) => i.id))} />
            ))}
          </ul>
        </section>
      ))}
      <p className="total">
        예상 금액 <strong className="price">{toMan(total)}</strong> ({formatWon(total)})
      </p>
      {shop.fields.map((field, i) => (
        <FieldInput
          key={field.label}
          id={`field-${i}`}
          field={field}
          value={values[field.label] ?? ''}
          error={errors[field.label]}
          onChange={(value) => onChange((prev) => ({ ...prev, values: { ...prev.values, [field.label]: value }, errors: { ...prev.errors, [field.label]: '' } }))}
        />
      ))}
      <p className="hint">이 편지에 적은 내용은 저장되거나 자동으로 전송되지 않아요.</p>
      <button type="submit" className="button primary wide">
        편지 봉하기
      </button>
    </form>
  )
}
