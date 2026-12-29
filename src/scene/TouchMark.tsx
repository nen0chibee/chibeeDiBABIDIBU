type Props = { x: number; y: number; scale: number; label: string }

const turns = [0, 90, 180, 270]

/** 누를 수 있는 곳을 알려 주는 마크. 참고 10번의 별을 금속 장식처럼 면을 나눠 그리고, 라벨은 리본에 적습니다. */
export function TouchMark({ x, y, scale, label }: Props) {
  return (
    <g className="touch-mark" transform={`translate(${x} ${y})`} aria-hidden="true">
      <g className="float">
        <g transform={`scale(${scale})`}>
          <circle className="glow" r="120" />
          <g className="rays" transform="rotate(45)">
            {turns.map((t) => (
              <path key={t} d="M0 -84L13 -13H-13Z" transform={`rotate(${t})`} />
            ))}
          </g>
          <polygon className="rim" points="0,-147 26,-26 147,0 26,26 0,147 -26,26 -147,0 -26,-26" />
          {turns.map((t) => (
            <g key={t} transform={`rotate(${t})`}>
              <path className="light" d="M0 0V-147L-26 -26Z" />
              <path className="dark" d="M0 0V-147L26 -26Z" />
            </g>
          ))}
          <ellipse className="ring" rx={50} ry={46} />
          <circle className="gem" r={25} />
          <path className="shine" d="M-12 -6A14 14 0 0 1 2 -14" />
          <path className="spark" d="M96 -104l6 -20 6 20 20 6 -20 6 -6 20 -6 -20 -20 -6Z" />
          <path className="spark late" d="M-104 70l4 -14 4 14 14 4 -14 4 -4 14 -4 -14 -14 -4Z" />
        </g>
        <g className="ribbon" transform={`translate(0 ${-147 * scale - 21})`}>
          <path className="tail" d="M-48 -9H-76L-66 5L-76 19H-44ZM48 -9H76L66 5L76 19H44Z" />
          <path className="fold" d="M-56 13L-44 19V11ZM56 13L44 19V11Z" />
          <path className="band" d="M-56 -15Q0 -22 56 -15V13Q0 6 -56 13Z" />
          <path className="stitch" d="M-52 -11Q0 -18 52 -11M-52 9Q0 2 52 9" />
          <text y="4" textAnchor="middle">
            {label}
          </text>
        </g>
      </g>
    </g>
  )
}
