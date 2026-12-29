import { useEffect, type ReactNode } from 'react'
import floor from '../assets/desk-floor.svg'
import type { PanelName } from '../hooks/usePanel.ts'
import { DeskTop, LaidLetter, LaidMenu, letterBox, menuBox } from './DeskItems.tsx'
import { Hotspot } from './Hotspot.tsx'
import { NamePlate } from './NamePlate.tsx'
import { rooms, tableInRoom, type Layout } from './layout.ts'
import { TopView } from './TopView.tsx'
import { TouchMark } from './TouchMark.tsx'

const spots = {
  landscape: { x: 600, y: 430, w: 1200 },
  portrait: { x: 360, y: 620, w: 1050 },
}

type Props = { layout: Layout; markLabel: string; active: boolean; /** 편지를 집어 든 상태 */ holding: boolean; onOpen: (panel: PanelName) => void; onBack: () => void }

export function Desk({ layout, markLabel, active, holding, onOpen, onBack }: Props) {
  // 편지를 닫으면 초점이 편지로 돌아오도록, 집어 들 때 먼저 옮겨 둡니다.
  useEffect(() => {
    if (holding) document.getElementById('letter-spot')?.focus({ preventScroll: true })
  }, [holding])

  const item = (box: typeof menuBox, label: string, tag: string, panel: PanelName, art: ReactNode) => {
    const middle = box.x + box.w / 2
    return (
      <Hotspot
        id={panel === 'order' ? 'letter-spot' : undefined}
        label={label}
        box={{ x: box.x - 8, y: box.y - 8, w: box.w + 16, h: 562 }}
        onOpen={() => onOpen(panel)}
        mark={<TouchMark x={middle} y={box.y + box.h + 30} scale={0.25} label={markLabel} />}
      >
        {art}
        <NamePlate x={middle} y={214} text={tag} size={38} />
      </Hotspot>
    )
  }

  return (
    <TopView
      title="책상 위"
      view={rooms[layout].view}
      active={active}
      from={tableInRoom(layout)}
      to={spots[layout]}
      size={[1000, 1000]}
      tilt={66.4}
      floor={floor}
      near={{ x: letterBox.x + letterBox.w / 2, y: letterBox.y + letterBox.h / 2 }}
      holding={holding}
      onBack={onBack}
    >
      <DeskTop />
      {item(menuBox, '메뉴판 보기', '메뉴판', 'menu', <LaidMenu />)}
      {item(letterBox, '편지로 주문하기', '주문하기', 'order', <LaidLetter />)}
    </TopView>
  )
}
