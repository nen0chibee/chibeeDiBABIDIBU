import { useEffect, useRef, type CSSProperties } from 'react'
import avatar from '../assets/avatar.png'
import leaf from '../assets/door-leaf.svg'
import art from '../assets/facade.svg'
import { isOpen, shop } from '../content.ts'
import type { Layout } from './layout.ts'
import { TouchMark } from './TouchMark.tsx'

/** 들어갈 때: closed → near(문 앞까지) → open(문이 열림) → inside. 나갈 때: inside → out(문밖으로) → shut(문이 닫힘) → closed */
export type Phase = 'closed' | 'near' | 'open' | 'inside' | 'out' | 'shut'

/** 각 단계의 움직임이 끝나면 넘어갈 단계 */
const next: Partial<Record<Phase, Phase>> = { near: 'open', open: 'inside', out: 'shut', shut: 'closed' }

// 그림 좌표에서 문 구멍은 (509, 364) 크기 182×364, 땅은 y=728입니다.
const plans = {
  landscape: { view: [1200, 760], scale: 0.8, ground: 716, markScale: 0.24, near: 2.1, lift: -25 },
  portrait: { view: [720, 1200], scale: 1.18, ground: 1010, markScale: 0.34, near: 1.9, lift: -13 },
} as const

type Props = { layout: Layout; markLabel: string; phase: Phase; onPhase: (phase: Phase) => void }

export function Entrance({ layout, markLabel, phase, onPhase }: Props) {
  const plan = plans[layout]
  const [width, height] = plan.view
  const { scale, ground } = plan
  const cx = width / 2
  const door = { x: cx - 91 * scale, y: ground - 364 * scale, w: 182 * scale, h: 364 * scale }
  const pct = (v: number, total: number) => `${(v / total) * 100}%`

  const scene = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const after = next[phase]
    if (!after) return
    // 느린 기기에서도 다가가기가 끝난 뒤에 문이 열리도록, 시간이 아니라 전환이 끝나는 때를 기다립니다.
    let stopped = false
    const moves = scene.current!.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition)
    void Promise.allSettled(moves.map((a) => a.finished)).then(() => {
      if (!stopped) onPhase(after)
    })
    return () => {
      stopped = true
    }
  }, [phase, onPhase])

  // 밖으로 나오면 키보드 초점을 문에 둡니다.
  const doorway = useRef<HTMLButtonElement>(null)
  const last = useRef(phase)
  useEffect(() => {
    if (phase === 'closed' && last.current === 'shut') doorway.current?.focus({ preventScroll: true })
    last.current = phase
  }, [phase])

  return (
    <div ref={scene} className={`scene entrance ${phase}`} inert={phase !== 'closed'}>
      <div className="fit" data-layout={layout} style={{ transformOrigin: `${pct(cx, width)} ${pct(door.y + door.h / 2, height)}`, '--near': plan.near, '--lift': `${plan.lift}%` } as CSSProperties}>
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
          {/* 문 구멍은 뚫려 있어 뒤의 실내가 보입니다. */}
          <g transform={`translate(${cx - 600 * scale} ${ground - 728 * scale}) scale(${scale})`}>
            <image href={art} x="-720" y="-660" width="2640" height="1960" />
            <clipPath id="medallion">
              <ellipse cx="600" cy="196" rx="34" ry="40" />
            </clipPath>
            <image href={avatar} x="560" y="156" width="80" height="80" clipPath="url(#medallion)" />
            <path id="arch-line" d="M432 178Q600 92 768 178" fill="none" />
            <text className="arch-sign">
              <textPath href="#arch-line" startOffset="50%" textAnchor="middle">
                Commission Café
              </textPath>
            </text>
            <g className="signboard">
              <path d="M428 -34V-6M772 -34V-6" />
              <path d="M392 -8h416q0 14 14 14v56q-14 0-14 14H392q0-14-14-14V6q14 0 14-14Z" />
              <path d="M400 0h400q2 12 14 14v40q-12 2-14 14H400q-2-12-14-14V14q12-2 14-14Z" />
              <text x="600" y="53" textAnchor="middle">
                {shop.name}
              </text>
            </g>
          </g>
        </svg>

        <button
          type="button"
          className="doorway"
          aria-label={`문 열고 카페로 들어가기${isOpen ? '' : ' (지금은 주문 마감)'}`}
          ref={doorway}
          onClick={() => onPhase('near')}
          style={{ left: pct(door.x, width), top: pct(door.y, height), width: pct(door.w, width), height: pct(door.h, height) }}
        >
          <span className="leaf left">
            <img src={leaf} alt="" />
          </span>
          <span className="leaf right">
            <img src={leaf} alt="" />
          </span>
          <svg className="door-mark" viewBox={`0 0 ${door.w} ${door.h}`} aria-hidden="true">
            <g className="open-plate" transform={`translate(${door.w / 2} ${door.h * 0.2}) scale(${plan.scale})`}>
              <path d="M-34 0L0 -30L34 0" />
              <rect x="-46" y="0" width="92" height="42" />
              <rect x="-41" y="5" width="82" height="32" />
              <text x="1" y={isOpen ? 28 : 26.5} textAnchor="middle" className={isOpen ? undefined : 'closed-text'}>
                {isOpen ? 'OPEN' : 'CLOSED'}
              </text>
            </g>
            <TouchMark x={door.w / 2} y={door.h * 0.66} scale={plan.markScale} label={markLabel} />
          </svg>
        </button>
      </div>
    </div>
  )
}
