import type { MenuItem } from '../../content-schema.ts'

/** tracks는 곡당 원하는 트랙 수. 비어 있으면 기본 트랙 수로 봅니다. */
export type Order = Record<string, { quantity: number; tracks?: number; double?: boolean; special?: boolean }>

const tracksOf = (item: MenuItem, line: Order[string]) => line.tracks ?? item.tracks?.base ?? 0

/** 기본 트랙을 넘는 만큼의 트랙 수 (모든 곡 합계) */
const extraTracks = (item: MenuItem, line: Order[string]) => (item.tracks && !line.special ? Math.max(0, tracksOf(item, line) - item.tracks.base) * line.quantity : 0)

/** over가 있으면 upTo까지는 기본 가격 하나, 넘는 1명(개)마다 over.price */
const overCount = (item: MenuItem, line: Order[string]) => (item.over ? Math.max(0, line.quantity - item.over.upTo) : 0)

const lineAmount = (item: MenuItem, line: Order[string]) =>
  item.over
    ? item.price + overCount(item, line) * item.over.price
    : item.special && line.special
    ? line.quantity * item.special.price
    : (line.quantity * item.price + extraTracks(item, line) * (item.tracks?.price ?? 0)) * (item.double && line.double ? 2 : 1)

const selected = (items: MenuItem[], order: Order) =>
  items.flatMap((item) => {
    const line = order[item.id]
    return line && line.quantity > 0 ? [{ item, line }] : []
  })

export const formatWon = (won: number) => `${won.toLocaleString('ko-KR')}원`

/** 하나만 고르는 묶음에서 id를 고를 때: 같은 묶음의 다른 선택은 지웁니다. */
export function pickOnly(order: Order, ids: string[], id: string, line: Order[string]): Order {
  return { ...Object.fromEntries(Object.entries(order).filter(([key]) => !ids.includes(key))), [id]: line }
}

export function orderTotal(items: MenuItem[], order: Order): number {
  return selected(items, order).reduce((sum, { item, line }) => sum + lineAmount(item, line), 0)
}

export function orderLines(items: MenuItem[], order: Order): string {
  return selected(items, order)
    .map(({ item, line }) => {
      if (item.special && line.special) {
        const note = item.special.note ? `, ${item.special.note}` : ''
        return `- ${item.name} (${item.special.name}) ${line.quantity}${item.special.unit}${note}: ${formatWon(lineAmount(item, line))}`
      }
      if (item.over) {
        const over = overCount(item, line)
        return `- ${item.name} ${line.quantity}${item.unit}${over ? ` (추가 ${over}${item.unit})` : ''}: ${formatWon(lineAmount(item, line))}`
      }
      const extra = extraTracks(item, line)
      const tracks = item.tracks ? `, 곡당 ${tracksOf(item, line)}트랙${extra ? ` (트랙 추가 ${extra})` : ''}` : ''
      const double = item.double && line.double ? `, ${item.double}` : ''
      return `- ${item.name} ${line.quantity}${item.unit}${tracks}${double}: ${formatWon(lineAmount(item, line))}`
    })
    .join('\n')
}

/** 30000 → "3.0", 5000 → "0.5", 12500 → "1.25" */
export function toMan(won: number): string {
  const man = won / 10000
  return Number.isInteger(won / 1000) ? man.toFixed(1) : String(man)
}

/** 한 번의 replace로 채우므로 입력값 안의 {{...}} 는 다시 치환되지 않습니다. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, (_, key: string) => (Object.hasOwn(values, key) && values[key].trim()) || '-')
}
