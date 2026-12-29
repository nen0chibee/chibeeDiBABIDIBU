import type { ReactNode } from 'react'

export type Box = { x: number; y: number; w: number; h: number }

type Props = { id?: string; label: string; box: Box; /** 누르는 자리의 윤곽. 없으면 box 전체 */ area?: string; onOpen: () => void; children: ReactNode; mark: ReactNode }

export function Hotspot({ id, label, box, area, onOpen, children, mark }: Props) {
  return (
    <g
      id={id}
      className="hotspot"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={(e) => {
        e.currentTarget.focus({ preventScroll: true })
        onOpen()
      }}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return
        e.preventDefault()
        onOpen()
      }}
    >
      {area ? <path className="hit" d={area} fill="transparent" /> : <rect className="hit" x={box.x} y={box.y} width={box.w} height={box.h} fill="transparent" />}
      <g className="lift">
        {children}
        <rect className="focus-ring" x={box.x} y={box.y} width={box.w} height={box.h} />
      </g>
      {mark}
    </g>
  )
}
