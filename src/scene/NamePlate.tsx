type Props = { x: number; y: number; text: string; size: number }

/** 무엇을 누르는지 알려 주는 이름표 */
export function NamePlate({ x, y, text, size }: Props) {
  const w = [...text].reduce((sum, c) => sum + (/[ ·]/.test(c) ? 0.45 : 1), 0) * size + size * 1.5
  const h = size * 1.75
  const c = size * 0.3
  const plate = (g: number) =>
    `M${-w / 2 + c + g} ${-h / 2 + g}H${w / 2 - c - g}a${c} ${c} 0 0 0 ${c} ${c}V${h / 2 - c - g}a${c} ${c} 0 0 0 ${-c} ${c}H${-w / 2 + c + g}a${c} ${c} 0 0 0 ${-c} ${-c}V${-h / 2 + c + g}a${c} ${c} 0 0 0 ${c} ${-c}Z`
  return (
    <g className="name-plate" transform={`translate(${x} ${y})`}>
      <path className="shadow" transform={`translate(${size * 0.14} ${size * 0.2})`} d={plate(0)} />
      <path className="edge" transform={`translate(0 ${size * 0.1})`} d={plate(0)} />
      <path className="face" d={plate(0)} />
      <path className="rule" d={plate(size * 0.13)} />
      <text y={size * 0.35} fontSize={size} textAnchor="middle">
        {text}
      </text>
    </g>
  )
}
