import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import type { Spot } from './layout.ts'

type Props = {
  title: string
  view: [number, number]
  active: boolean
  /** 실내에서 상판이 보이던 자리 */
  from: Spot
  /** 내려다볼 때 상판의 자리 */
  to: Spot
  /** 상판의 가로세로. 중심이 (0, 0) */
  size: [number, number]
  /** 실내에서 상판이 누워 보이는 각도 */
  tilt: number
  /** 상판과 같은 배율로 그린 바닥. 너비 3400, 높이는 floorHeight */
  floor: string
  floorHeight?: number
  backTo?: string
  /** holding일 때 다가갈 곳. 상판 좌표 */
  near?: { x: number; y: number }
  holding?: boolean
  onBack: () => void
  children: ReactNode
}

/** 누른 상판이 제자리에서 일어서며 바로 위에서 내려다보는 시점으로 바뀌는 장면 */
export function TopView({ title, view: [width, height], active, from, to, size: [w, h], tilt, floor, floorHeight = 2400, backTo = '카페로 돌아가기', near, holding = false, onBack, children }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  const scale = to.w / w
  const tall = h * scale

  useEffect(() => {
    if (active) heading.current?.focus({ preventScroll: true })
  }, [active])

  // 다가갈 곳을 화면 가운데로 옮기며 키웁니다.
  const [nearX, nearY] = near ? [((to.x + near.x * scale) / width) * 100, ((to.y + near.y * scale) / height) * 100] : [50, 50]
  const closer = { transformOrigin: `${nearX}% ${nearY}%`, '--near-x': `${50 - nearX}%`, '--near-y': `${50 - nearY}%` } as CSSProperties

  const plane = {
    left: `${((to.x - to.w / 2) / width) * 100}%`,
    top: `${((to.y - tall / 2) / height) * 100}%`,
    width: `${(to.w / width) * 100}%`,
    aspectRatio: `${w} / ${h}`,
    '--from-x': `${((from.x - to.x) / to.w) * 100}%`,
    '--from-y': `${((from.y - to.y) / tall) * 100}%`,
    '--from-scale': from.w / to.w,
    '--tilt': `${tilt}deg`,
  } as CSSProperties

  return (
    <div
      className={`scene top-view${active ? ' active' : ''}${holding ? ' holding' : ''}`}
      inert={!active}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onBack()
      }}
    >
      <h2 ref={heading} tabIndex={-1} className="sr-only">
        {title}
      </h2>
      <div className="fit" data-layout={width < height ? 'portrait' : 'landscape'} style={closer}>
        <svg className="top-floor" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
          <image href={floor} x={to.x - 1700 * scale} y={to.y - (floorHeight / 2) * scale} width={3400 * scale} height={floorHeight * scale} />
        </svg>
        <div className="top-plane" style={plane}>
          <svg viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}>{children}</svg>
        </div>
      </div>
      <button type="button" className="back-button top-back" onClick={onBack}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 12H5M11 5l-7 7 7 7" />
        </svg>
        {backTo}
      </button>
    </div>
  )
}
