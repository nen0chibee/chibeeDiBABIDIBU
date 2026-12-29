import { useEffect, useRef, useState } from 'react'
import { useBgm } from './hooks/useBgm.ts'
import { useSound } from './hooks/useSound.ts'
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
  const [soundOn, toggleSound, sfx] = useSound()

  // 안에 있는 동안 배경음악을 틀고, 대표작을 듣는 곳(LP바, 포트폴리오)에서는 멈춥니다.
  const startBgm = useBgm(soundOn && ['near', 'open', 'inside'].includes(phase) && panel !== 'portfolio' && at !== 'bar')

  const from = useRef(at)
  // 장면이 바뀔 때 그 자리에 어울리는 효과음을 냅니다.
  useEffect(() => {
    if (phase === 'near') sfx('steps') // 문 앞까지 걸어가기
    if (phase === 'open') sfx('door')
    if (phase === 'out') sfx('leave')
  }, [phase, sfx])
  useEffect(() => {
    if (phase !== 'inside') return
    if (at === 'desk') sfx('wood')
    // 계단을 내려갈 때와 다시 올라올 때
    if ((at === 'cellar' && from.current === 'room') || (at === 'room' && from.current === 'cellar')) sfx('steps')
    from.current = at
    if (at === 'bar') sfx('vinyl')
  }, [at]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (panel === 'menu' || panel === 'order') sfx('paper')
  }, [panel, sfx])
  useEffect(() => {
    if (letter.sealed) sfx('stamp')
  }, [letter.sealed, sfx])

  return (
    <main
      className={`stage${walking ? ' walking' : ''}${marks ? '' : ' no-marks'}`}
      onClickCapture={(e) => {
        if (soundOn && (e.target as Element).closest('.doorway')) startBgm()
        // 패널 안의 버튼을 누를 때 나는 작은 소리
        if ((e.target as Element).closest('dialog button, dialog input[type="checkbox"]')) sfx((e.target as Element).closest('.lp') ? 'vinyl' : 'tick')
      }}
    >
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
      <button type="button" className="sound-toggle" aria-pressed={soundOn} onClick={toggleSound}>
        소리 {soundOn ? '끄기' : '켜기'}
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
