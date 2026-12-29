// 식탁을 바로 위에서 내려다본 그림. 상판 반지름 500.
import { C, p, box, line, oval, rod, g, times, leaves, clump, svg, rnd, reseed } from './pen.mjs'
export function deskTop() {
  reseed(31)
  let s = oval(0, 0, 499, 499, C.woodDark, 3) + oval(0, 0, 488, 488, '#e08a35', 2.5) + `<clipPath id="t"><circle r="470"/></clipPath>`
  s += g(times(9, (i) => box(-480 + i * 108, -480, 108, 960, ['#eb9a48', '#e8923d', '#f0a352'][i % 3], 1.6, '#b9611f')) + times(46, () => { const x = rnd(-470, 470), y = rnd(-470, 380), h = rnd(60, 190); return p(`M${x.toFixed(0)} ${y.toFixed(0)}q${rnd(-7, 7).toFixed(1)} ${(h / 2).toFixed(0)} 0 ${h.toFixed(0)}`, 'none', 1.5, '#c9702a') }), 'clip-path="url(#t)"')
  s += oval(0, 0, 470, 470, 'none', 2.5) + oval(0, 0, 479, 479, 'none', 5, '#ffc27a')
  const shade = (x, y, r) => oval(x + 7, y + 9, r, r, '#6a391333', 0)
  // 꽃바구니
  s += shade(0, -398, 60) + oval(0, -398, 58, 58, '#ffb65c', 2.5) + times(9, (i) => clump(Math.cos(i * 0.7) * 34, -398 + Math.sin(i * 0.7) * 34, 24, [C.leaf, C.leaf3, '#9cbd5b'][i % 3], 1.6)) + leaves(0, -398, 62, 56, 60, 15, [C.leaf, C.leaf2, C.leaf3, '#cbd873'])
  for (const [x, y, c] of [[-28, -414, C.yellow], [18, -426, C.orange], [34, -384, C.yellow], [-10, -376, '#fffbe0'], [-42, -380, C.orange]]) s += times(6, (k) => oval(x + Math.cos(k * 1.047) * 9, y + Math.sin(k * 1.047) * 9, 7, 7, c, 1.4)) + oval(x, y, 5, 5, C.deep, 1.2)
  // 홍차 잔
  s += shade(0, 372, 64) + oval(0, 372, 64, 64, C.cream, 2.5) + oval(0, 372, 54, 54, 'none', 3, C.yellow) + rod('M34 352q34-14 32 10t-32 8', 6, C.cream, 1.6) + oval(0, 372, 38, 38, '#fffdf4', 2.5) + oval(0, 372, 31, 31, '#d9772b', 2) + p('M-20 362q10-14 26-14', 'none', 4, '#ffb972') + rod('M-52 398L-14 422', 5, '#ffe58e', 1.4) + oval(-56, 394, 9, 6, '#ffe58e', 2)
  // 비스킷 접시
  s += shade(-222, 322, 62) + oval(-222, 322, 62, 62, C.cream, 2.5) + oval(-222, 322, 46, 46, 'none', 2, C.orange)
  for (const [x, y, t] of [[-240, 306, 12], [-204, 316, -20], [-226, 342, 40]]) s += g(p('M-22-15H22V15H-22Z', '#f5b95c', 2.2) + times(6, (i) => oval(-14 + (i % 3) * 14, i < 3 ? -6 : 6, 1.6, 1.6, C.deep, 0)), `transform="translate(${x} ${y}) rotate(${t})"`)
  // 잉크병
  s += shade(224, 330, 44) + g(p('M-34-40H34L42-32V32L34 40H-34L-42 32V-32Z', '#ffe08a', 2.6) + oval(0, 0, 28, 28, C.orange, 2.4) + oval(0, 0, 18, 18, C.woodDark, 2) + p('M-9-5q6-8 14-6', 'none', 2.4, C.cream), 'transform="translate(224 330)"')
  return svg([-500, -500, 1000, 1000], s)
}
export function deskFloor() {
  // 식탁 아래 둥근 깔개와 타일, 윈저 의자. 상판과 같은 배율
  let s = box(-1700, -1200, 3400, 2400, '#fff6dc', 0) + p(times(18, (i) => `M${-1700 + i * 200}-1200V1200`) + times(13, (i) => `M-1700 ${-1200 + i * 200}H1700`), 'none', 3, '#ecd29a')
  for (const [r, c] of [[860, C.orange], [815, '#ffe08a'], [770, '#ffb04a'], [720, C.cream]]) s += oval(0, 0, r, r, c, 3)
  s += times(40, (i) => { const a = (i * 6.283) / 40; return g(p('M0-16L13 0L0 16L-13 0Z', i % 2 ? C.orange : C.yellow, 2), `transform="translate(${(Math.cos(a) * 838).toFixed(1)} ${(Math.sin(a) * 838).toFixed(1)}) rotate(${(i * 9).toFixed(0)})"`) })
  const chair = g(p('M-120-60Q-128 70-70 104Q0 124 70 104Q128 70 120-60Q0-92-120-60Z', '#6a391322', 0) + p('M-112-70Q-120 60-64 90Q0 108 64 90Q120 60 112-70Q0-100-112-70Z', '#d97b2c', 3) + p('M-70-30Q0-60 70-30M-60 40Q0 70 60 40', 'none', 2.4, '#ffb972') + times(7, (i) => rod(`M${-66 + i * 22} ${84 - Math.abs(i - 3) * 5}L${-84 + i * 28} ${150 - Math.abs(i - 3) * 9}`, 6, C.wood, 1.4)) + rod('M-112 92Q-90 150 0 156Q90 150 112 92', 14, C.wood, 2))
  s += [0, 90, 180, 270].map((t) => `<g transform="rotate(${t + 8}) translate(0 545)">${chair}</g>`).join('')
  return svg([-1700, -1200, 3400, 2400], s + oval(14, 22, 500, 500, '#6a391344', 0))
}
