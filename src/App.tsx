import { useState } from 'react'
import { useMarks } from './hooks/useMarks.ts'
import { usePanel } from './hooks/usePanel.ts'
import { useMediaQuery } from './hooks/useMediaQuery.ts'
import { isOpen } from './content.ts'
import { ClosedNotice } from './panels/ClosedNotice.tsx'
import { blankLetter, LetterPanel } from './panels/LetterPanel.tsx'
import { MenuPanel } from './panels/MenuPanel.tsx'
import { PanelDialog } from './panels/PanelDialog.tsx'
import { PortfolioPanel } from './panels/PortfolioPanel.tsx'
import { Cellar } from './scene/Cellar.tsx'
import { Desk } from './scene/Desk.tsx'
import { Entrance, type Phase } from './scene/Entrance.tsx'
import { LpCounter } from './scene/LpBar.tsx'
import { Room } from './scene/Room.tsx'

const titles = { menu: '메뉴판', portfolio: '포트폴리오', order: '편지로 주문하기' }

export function App() {
  const portrait = useMediaQuery('(orientation: portrait)')
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const [phase, setPhase] = useState<Phase>('closed')
  const [marks, toggleMarks] = useMarks()
  const [letter, setLetter] = useState(blankLetter)
  const { at, panel, walking, holding, open, go, close } = usePanel()
  const layout = portrait ? 'portrait' : 'landscape'
  const markLabel = finePointer ? 'CLICK' : 'TOUCH'

  return (
    <main className={`stage${walking ? ' walking' : ''}${marks ? '' : ' no-marks'}`}>
      <Room layout={layout} markLabel={markLabel} inside={phase === 'inside'} at={at} onDesk={() => go('desk')} onDown={() => go('cellar')} onLeave={() => !walking && setPhase('out')} />
      {phase === 'inside' && (
        <>
          <Cellar layout={layout} markLabel={markLabel} at={at} onBar={() => go('bar', 'portfolio')} onUp={close} />
          <Desk layout={layout} markLabel={markLabel} active={at === 'desk'} holding={holding} onOpen={open} onBack={close} />
          <LpCounter layout={layout} active={at === 'bar'} onBack={close} />
        </>
      )}
      <Entrance layout={layout} markLabel={markLabel} phase={phase} onPhase={setPhase} />
      <button type="button" className="marks-toggle" onClick={toggleMarks}>
        <svg viewBox="-16 -16 32 32" aria-hidden="true">
          <path d="M0-14L3-3L14 0L3 3L0 14L-3 3L-14 0L-3-3Z" />
          {marks && <path className="slash" d="M-12 12L12-12" />}
        </svg>
        {markLabel} 표시 {marks ? '끄기' : '켜기'}
      </button>
      {phase === 'inside' && panel && (
        <PanelDialog name={panel} title={titles[panel]} closeOnBackdrop={panel !== 'order'} onClose={close}>
          {panel === 'menu' && <MenuPanel onOrder={() => open('order')} />}
          {panel === 'portfolio' && <PortfolioPanel onOrder={() => open('order')} />}
          {panel === 'order' && (isOpen ? <LetterPanel state={letter} onChange={setLetter} /> : <ClosedNotice />)}
        </PanelDialog>
      )}
    </main>
  )
}
