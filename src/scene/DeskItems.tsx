import top from '../assets/desk-top.svg'
import { ClosedEnvelope } from './Envelope.tsx'
import type { Box } from './Hotspot.tsx'
import { MenuBoard } from './MenuBoard.tsx'

/** 상판 중심이 (0, 0), 반지름이 500인 좌표 */
export const menuBox: Box = { x: -316, y: -300, w: 284, h: 400 }
export const letterBox: Box = { x: 34, y: -296, w: 292, h: 396 }

export const DeskTop = () => <image href={top} x="-500" y="-500" width="1000" height="1000" />

export const LaidMenu = () => <MenuBoard {...menuBox} />

/** 편지지와 봉한 봉투, 펜 */
export const LaidLetter = () => (
  <g className="laid-letter" transform={`translate(${letterBox.x} ${letterBox.y})`}>
    <path className="shadow" d="M22 10H268V354H22Z" />
    <path className="sheet" d="M14 0H260V344H14Z" />
    <path className="sheet-edge" d="M24 10H250V334H24Z" />
    <path className="sheet-lines" d="M40 42H132M40 68H234M40 94H234M40 120H234M40 146H234M40 172H190M40 198H234" />
    <g transform="translate(6 214) rotate(-4 136 90) scale(.415)">
      <path className="shadow" transform="translate(16 20)" d="M0 0H656V438H0Z" />
      <ClosedEnvelope />
    </g>
    <g className="pen" transform="translate(246 132) rotate(20)">
      <path className="shadow" d="M0 -106H20V84H0Z" />
      <path d="M-8 -118Q0 -126 8 -118V50H-8Z" />
      <path className="grip" d="M-8 50H8L6 74H-6Z" />
      <path className="nib" d="M-6 74H6Q6 90 0 106Q-6 90 -6 74Z" />
      <path className="clip" d="M-8 -34H8M4 -112V-64" />
    </g>
  </g>
)
