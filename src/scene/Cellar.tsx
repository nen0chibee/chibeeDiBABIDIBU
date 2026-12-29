import { useEffect, useRef } from 'react'
import art from '../assets/cellar.svg'
import type { Place } from '../hooks/usePanel.ts'
import { LaidGear, WallCovers } from './LpBar.tsx'
import { Hotspot } from './Hotspot.tsx'
import { cellars, counterInCellar, type Layout } from './layout.ts'
import { NamePlate } from './NamePlate.tsx'
import { TouchMark } from './TouchMark.tsx'

type Props = { layout: Layout; markLabel: string; at: Place; onBar: () => void; onUp: () => void }

/** 카페 계단을 내려오면 나오는 지하 LP방. 왼쪽 계단으로 다시 올라갑니다. */
export function Cellar({ layout, markLabel, at, onBar, onUp }: Props) {
  const { view, x, y, scale } = cellars[layout]
  const [width, height] = view
  const focus = counterInCellar(layout)
  const title = useRef<HTMLHeadingElement>(null)
  const cameFrom = useRef<Place>('room')
  const active = at === 'cellar'

  useEffect(() => {
    if (at === 'cellar') {
      if (cameFrom.current === 'bar') document.getElementById('bar-spot')?.focus({ preventScroll: true })
      else title.current?.focus({ preventScroll: true })
    }
    cameFrom.current = at
  }, [at])

  return (
    <div
      className={`scene cellar${active ? ' active' : at === 'bar' ? ' leaning' : ''}`}
      inert={!active}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onUp()
      }}
    >
      <h2 ref={title} tabIndex={-1} className="sr-only">
        지하 LP방
      </h2>
      <div className="fit" data-layout={layout} style={{ transformOrigin: `${(focus.x / width) * 100}% ${(focus.y / height) * 100}%` }}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <image href={art} x="-1500" y="-1100" width="3200" height="1900" />
            <WallCovers />
            <LaidGear />
            <text x="170" y="-378" textAnchor="middle" className="bar-sign">
              LP BAR
            </text>
            <Hotspot
              id="up-spot"
              label="계단으로 카페에 올라가기"
              box={{ x: -300, y: -372, w: 244, h: 390 }}
              onOpen={onUp}
              mark={<TouchMark x={-178} y={-96} scale={0.25} label={markLabel} />}
            >
              <NamePlate x={-178} y={58} text="카페로 올라가기" size={25} />
            </Hotspot>
            <Hotspot
              id="bar-spot"
              label="LP바에서 포트폴리오 듣기"
              box={{ x: 14, y: -416, w: 312, h: 436 }}
              onOpen={onBar}
              mark={<TouchMark x={170} y={-26} scale={0.25} label={markLabel} />}
            >
              <NamePlate x={170} y={86} text="포트폴리오" size={28} />
            </Hotspot>
          </g>
        </svg>
      </div>
    </div>
  )
}
