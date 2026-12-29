import floor from '../assets/bar-floor.svg'
import mic from '../assets/bar-mic.svg'
import top from '../assets/bar-top.svg'
import { portfolio } from '../content.ts'
import { coverUrl } from '../lib/cover.ts'
import { cellars, counter, counterInCellar, type Layout } from './layout.ts'
import { TopView } from './TopView.tsx'

const spots = {
  landscape: { x: 580, y: 390, w: 1140 },
  portrait: { x: 360, y: 600, w: 820 },
}

/** DJ 플레이어의 조그휠. 가장자리의 홈과 가운데 화면까지 함께 돌아갑니다. */
const Jog = ({ x, color }: { x: number; color: string }) => (
  <g transform={`translate(${x} 62)`}>
    <g className="record">
      <circle r="128" className="vinyl" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} className="dimple" r="9" cy="-114" transform={`rotate(${i * 15})`} />
      ))}
      <circle r="99" className="platter" />
      <path className="groove" d="M0-84a84 84 0 0 1 0 168a84 84 0 0 1 0-168M0-66a66 66 0 0 1 0 132a66 66 0 0 1 0-132" />
      <path className="sheen" d="M0 0L-28-94A98 98 0 0 1 14-97ZM0 0L28 94A98 98 0 0 1-14 97Z" />
      <circle r="42" className="label" style={{ fill: color }} />
      <path className="label-note" d="M0-26a26 26 0 1 1 0 52a26 26 0 1 1 0-52M0-14V-38" />
      <circle r="4" className="pin" />
    </g>
  </g>
)

/** DJ 플레이어 두 대, 믹서가 놓인 상판. 지하방에서도 같은 그림을 눕혀서 보여 줍니다. */
const Gear = () => (
  <>
    <image href={top} x={-800} y={-400} width={1600} height={800} />
    <Jog x={-388} color="var(--orange)" />
    <Jog x={392} color="var(--yellow)" />
  </>
)

/** 지하방의 낮은 장 위에 누워 보이는 상판. 앞면의 두께만 덧그립니다. */
export const LaidGear = () => (
  <g transform={`translate(${counter.x} ${counter.y}) scale(${counter.w / 1600} ${counter.flat})`}>
    <Gear />
    {[-390, 0, 390].map((x, i) => (
      <rect key={x} className="gear-front" x={x - (i === 1 ? 185 : 180)} y={222} width={i === 1 ? 370 : 360} height={46} />
    ))}
  </g>
)

/** 벽 선반의 자리. 포트폴리오의 앞 열 장이 순서대로 걸립니다. */
export const WallCovers = () =>
  portfolio.works.slice(0, 10).map((work, i) => {
    const place = { x: 37 + (i % 5) * 54.5, y: i < 5 ? -346 : -283, width: 48.3, height: 48.3 }
    return (
      <g key={`${i}-${work.url}`}>
        <image href={coverUrl(work, 'mq')} {...place} preserveAspectRatio="xMidYMid slice" />
        <rect {...place} className="cover-edge" />
      </g>
    )
  })

/** LP바를 누르면 다가가는 DJ 책상 */
export function LpCounter({ layout, active, onBack }: { layout: Layout; active: boolean; onBack: () => void }) {
  return (
    <TopView
      title="LP바"
      view={cellars[layout].view}
      active={active}
      from={counterInCellar(layout)}
      to={spots[layout]}
      size={[1600, 800]}
      tilt={(Math.acos((counter.flat * 1600) / counter.w) * 180) / Math.PI}
      floor={floor}
      floorHeight={3400}
      backTo="지하로 돌아가기"
      onBack={onBack}
    >
      <Gear />
      {/* 옆에 세운 마이크. 눕혀 놓은 상판이 다 일어선 뒤에 나타납니다. */}
      <image className="stand-mic" href={mic} x={532} y={-280} width={360} height={520} />
    </TopView>
  )
}
