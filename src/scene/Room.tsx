import { useEffect, useRef, useState } from 'react'
import avatar from '../assets/avatar.png'
import chairs from '../assets/room-chairs.svg'
import front from '../assets/room-front.svg'
import art from '../assets/room.svg'
import stairsTall from '../assets/stairs-tall.svg'
import stairsWide from '../assets/stairs-wide.svg'
import { isSample, shop } from '../content.ts'
import type { Place } from '../hooks/usePanel.ts'
import { DeskTop, LaidLetter, LaidMenu } from './DeskItems.tsx'
import { Hotspot } from './Hotspot.tsx'
import { rooms, table, tableInRoom, type Layout } from './layout.ts'
import { NamePlate } from './NamePlate.tsx'
import { TouchMark } from './TouchMark.tsx'

type Props = { layout: Layout; markLabel: string; inside: boolean; at: Place; onDesk: () => void; onDown: () => void; onLeave: () => void }

export function Room({ layout, markLabel, inside, at, onDesk, onDown, onLeave }: Props) {
  const { view, art: photo, stairs, plates, marks } = rooms[layout]
  const [width, height] = view
  const center = tableInRoom(layout)
  const title = useRef<HTMLHeadingElement>(null)
  const cameFrom = useRef<Place>('room')
  const away = at !== 'room'
  const steps = stairs.image
  // 책상은 상판과 그 옆면만 누르는 자리입니다.
  const [rx, ry] = [center.w / 2, table.ry * photo.scale]
  const edge = 14 * photo.scale
  const deskArea = `M${center.x - rx} ${center.y}A${rx} ${ry} 0 0 1 ${center.x + rx} ${center.y}v${edge}A${rx} ${ry} 0 0 1 ${center.x - rx} ${center.y + edge}Z`

  // 돌아올 때도 다가갔던 곳을 기준으로 멀어지도록 기억합니다.
  const [target, setTarget] = useState<'desk' | 'stairs'>('desk')
  const next = at === 'desk' ? 'desk' : 'stairs'
  if (away && next !== target) setTarget(next)
  const [focusX, focusY] = target === 'stairs' ? stairs.focus : [center.x, center.y]

  useEffect(() => {
    if (inside) title.current?.focus({ preventScroll: true })
  }, [inside])

  // 돌아오면 키보드 초점을 누르던 곳으로 되돌립니다.
  useEffect(() => {
    if (cameFrom.current !== 'room' && at === 'room') document.getElementById(cameFrom.current === 'desk' ? 'desk-spot' : 'stairs-spot')?.focus({ preventScroll: true })
    cameFrom.current = at
  }, [at])

  const layer = (href: string) => <image href={href} x="-250" y="-95" width="1211" height="690" />
  const placed = `translate(${photo.x} ${photo.y}) scale(${photo.scale})`

  return (
    <div className={`scene room${away ? ' leaning' : ''}${target === 'stairs' ? ' downstairs' : ''}`} inert={!inside || away}>
      <h1 ref={title} tabIndex={-1} className="sr-only">
        {shop.name} 카페 안
      </h1>
      {inside && isSample && <p className="sample-badge">테스트용 내용</p>}
      <div className="fit" data-layout={layout} style={{ transformOrigin: `${(focusX / width) * 100}% ${(focusY / height) * 100}%` }}>
        <svg viewBox={`0 0 ${width} ${height}`}>
          <g transform={placed}>
            {layer(art)}
            {/* 7번 사진의 기둥 액자 자리에 프로필 그림 */}
            <rect x="465" y="136" width="36" height="42" className="picture-frame" />
            <image href={avatar} x="468.500" y="142.500" width="29" height="29" />
          </g>
          <Hotspot
            id="stairs-spot"
            label="계단으로 지하 LP방에 내려가기 (포트폴리오)"
            box={stairs.box}
            area={stairs.area}
            onOpen={onDown}
            mark={<TouchMark x={marks.stairs[0]} y={marks.stairs[1]} scale={marks.scale} label={markLabel} />}
          >
            <image href={layout === 'landscape' ? stairsWide : stairsTall} x={steps.x} y={steps.y} width={steps.w} height={steps.h} />
            <text transform={`translate(${stairs.sign[0]} ${stairs.sign[1]}) scale(${stairs.sign[2]})`} textAnchor="middle" className="bar-sign">
              LP BAR
            </text>
            <NamePlate {...plates.stairs} text="포트폴리오" />
          </Hotspot>
          <Hotspot
            id="desk-spot"
            label="책상 가까이 보기 (메뉴판, 주문하기)"
            box={{ x: center.x - rx - 6, y: center.y - ry - 6, w: center.w + 12, h: 2 * ry + edge + 12 }}
            area={deskArea}
            onOpen={onDesk}
            mark={<TouchMark x={marks.desk[0]} y={marks.desk[1]} scale={marks.scale} label={markLabel} />}
          >
            <g transform={placed}>
              {layout === 'landscape' && layer(chairs)}
              {layer(front)}
              <g transform={`translate(${table.x} ${table.y}) scale(${table.rx / 500} ${table.ry / 500})`}>
                <DeskTop />
                <LaidMenu />
                <LaidLetter />
              </g>
            </g>
            <NamePlate {...plates.desk} text="메뉴판 · 주문하기" />
          </Hotspot>
        </svg>
      </div>
      {inside && (
        <button type="button" className="back-button leave" onClick={onLeave}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12H5M11 5l-7 7 7 7" />
          </svg>
          밖으로 나가기
        </button>
      )}
    </div>
  )
}
