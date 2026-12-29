import frame from '../assets/gilt-frame.svg'
import type { Box } from './Hotspot.tsx'

/**
 * 참고 8번의 금장 거울을 본뜬 틀. 270×380 기준.
 * 메뉴는 바뀔 수 있어 여기서는 줄로만 나타내고, 실제 메뉴와 가격은 눌러서 여는 메뉴판에 나옵니다.
 */
export function MenuBoard({ x, y, w, h }: Box) {
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 270} ${h / 380})`}>
      <path className="shadow" d="M20 24H262V376H20Z" />
      <image href={frame} width="270" height="380" />
      <path d="M70 84h130M70 88h130" className="board-rule" />
      {[122, 162, 202, 242, 282].map((top, i) => (
        <g key={top} className="board-lines">
          <path d={`M66 ${top}h${[74, 92, 66, 84, 70][i]}M182 ${top}h22`} />
          <path className="faint" d={`M66 ${top + 14}h${[46, 38, 52, 42, 50][i]}`} />
        </g>
      ))}
    </g>
  )
}
