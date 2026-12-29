// 참고 5번(발코니), 6번(아치문), 4번(차양)과 런던 상점, K6 전화박스 사진에서 잰 좌표입니다.
import { C, p, poly, box, line, oval, rod, g, times, leaves, clump, bricks, svg, rnd, reseed, pendant } from './pen.mjs'
const Y = C.yellow
const S = (x) => (x - 612) * 0.83 + 890, T = (y) => y * 0.83 - 28
const R = (x0, y0, x1, y1, fill, w = 1.2, st) => box(S(x0), T(y0), (x1 - x0) * 0.83, (y1 - y0) * 0.83, fill, w, st)
function balcony() {
  // 5번 사진 596×252 를 1.5배로
  let s = box(0, 0, 596, 252, C.stone, 0) + p('M0 88L300 100L596 128M0 118L300 128L596 152', 'none', 1, '#dcbf83') + p(times(7, (i) => `M0 ${8 + i * 12}L596 ${20 + i * 15}`), 'none', 0.4, '#e6cf9c')
  const win = [[72, 14, 45, 70], [160, 22, 43, 70], [249, 28, 41, 74], [334, 40, 36, 66], [414, 54, 32, 60], [481, 66, 30, 56], [560, 80, 26, 50]]
  for (const [x, y, w, h] of win) {
    s += box(x - 5, y - 5, w + 10, h + 8, C.cream, 0.8) + box(x, y, w, h, '#fff', 0.9) + box(x + 3, y + 4, w / 2 - 5, h - 5, C.glass, 0.7) + box(x + w / 2 + 2, y + 4, w / 2 - 5, h - 5, C.glass, 0.7) + p(`M${x + 3} ${y + h * 0.36}h${w - 6}M${x + 3} ${y + h * 0.68}h${w - 6}`, 'none', 0.9) + box(x - 7, y - 9, w + 14, 5, C.honey, 0.8)
    const ry = y + h - 16, rw = w + 16; s += leaves(x + w / 2, ry + 1, w / 2, 4, 14, 4, [C.leaf, C.leaf2, C.orange, Y]) + p(`M${x - 8} ${ry}h${rw}M${x - 8} ${ry + 20}h${rw}` + times(9, (i) => `M${x - 8 + (i * rw) / 8} ${ry}v20`), 'none', 1) + p(times(4, (i) => `M${x - 6 + (i * rw) / 4} ${ry + 10}a4 5 0 1 0 8 0a4 5 0 1 0-8 0`), 'none', 0.7)
  }
  for (const [x, y, w] of [[40, 160, 66], [130, 164, 66], [236, 168, 70], [330, 172, 60], [420, 178, 64], [500, 186, 60]]) s += box(x, y, w, 60, '#ffd98a', 0.9) + p(`M${x + w / 2} ${y}v60`, 'none', 0.9)
  for (const [x, y, r] of [[86, 148, 47], [176, 152, 42], [288, 162, 42], [372, 168, 40], [465, 176, 37], [538, 184, 36]]) {
    s += line([[x, y - 12], [x, 238]], 2) + p(`M${x - r} ${y + 4}Q${x - r * 0.6} ${y - 16} ${x} ${y - 19}Q${x + r * 0.6} ${y - 16} ${x + r} ${y + 4}Q${x + r * 0.75} ${y + 8} ${x + r * 0.5} ${y + 6}Q${x + r * 0.25} ${y + 11} ${x} ${y + 8}Q${x - r * 0.25} ${y + 11} ${x - r * 0.5} ${y + 6}Q${x - r * 0.75} ${y + 8} ${x - r} ${y + 4}Z`, C.orange, 1.1)
    s += p(`M${x - r * 0.5} ${y + 6}Q${x - r * 0.45} ${y - 10} ${x} ${y - 19}Q${x + r * 0.45} ${y - 10} ${x + r * 0.5} ${y + 6}Q${x + r * 0.25} ${y + 11} ${x} ${y + 8}Q${x - r * 0.25} ${y + 11} ${x - r * 0.5} ${y + 6}Z`, Y, 0.9) + line([[x, y - 19], [x, y + 8]], 0.8) + oval(x - 11, y + 14, 4.5, 4.5, '#fffbe0', 0.8) + oval(x + 11, y + 14, 4.5, 4.5, '#fffbe0', 0.8)
  }
  s += times(26, (i) => leaves(12 + i * 23, 200 - (i % 2) * 5, 6, 15, 9, 6, [C.leaf, C.leaf3, C.leaf2]))
  s += rod('M0 191H596', 2, C.woodDark, 0.3) + rod('M0 235H596', 2, C.woodDark, 0.3) + p(times(75, (i) => `M${i * 8} 191V235`), 'none', 0.8) + p(times(30, (i) => `M${4 + i * 20} 213q5-14 10 0t-10 0q5 14 10 0`), 'none', 1.1)
  for (const [x, y] of [[36, 128], [232, 142], [417, 158], [580, 176]]) s += rod(`M${x} ${y + 24}V238`, 2, C.woodDark, 0.4) + p(`M${x - 6} ${y}h12l-3 22h-6Z`, '#ffe06a', 1) + p(`M${x - 8} ${y}l8-9l8 9Z`, C.woodDark, 0.8)
  return s + box(0, 238, 596, 14, C.honey, 1) + p(times(40, (i) => `M${2 + i * 15} 244h9v5h-9Z`), C.cream, 0.6)
}
function shopHalf() {
  const panesTop = [[633, 697], [707, 773], [782, 846], [881, 949], [958, 1022], [1031, 1096]], panesLow = [[634, 693], [704, 764], [798, 862], [871, 934], [969, 1027], [1037, 1096]]
  let s = R(612, 136, 1206, 870, Y, 0) + R(500, 138, 1208, 152, '#ffdc6e') + R(500, 152, 1204, 160, C.gold) + R(500, 160, 1130, 282, '#ffd353', 0) + R(560, 282, 1130, 290, C.gold, 1)
  s += R(1130, 160, 1204, 870, '#ffd353') + R(1126, 280, 1208, 296, '#ffdc6e') + R(1143, 306, 1192, 822, 'none', 0.9, C.deep) + R(1124, 832, 1210, 876, '#ffdc6e') + p(`M${S(1144)} ${T(168)}q20 26 0 56h34q20-28 0-56Z`, C.gold)
  s += R(612, 300, 1122, 474, C.gold, 1) + R(612, 474, 1130, 492, '#ffdc6e') + R(612, 492, 1122, 688, C.gold, 1)
  s += `<clipPath id="pn"><path d="${[...panesTop.map((q) => [...q, 318, 458]), ...panesLow.map((q) => [...q, 502, 674])].map(([a, b, y0, y1]) => `M${S(a)} ${T(y0)}H${S(b)}V${T(y1)}H${S(a)}Z`).join('')}"/></clipPath>`
  let inn = box(880, 220, 440, 330, '#fff1bf', 0) + box(880, 440, 440, 110, '#ffdf96', 0) + pendant(S(738), 225, 0.62, 60) + pendant(S(915), 225, 0.62, 60) + pendant(S(1063), 225, 0.62, 60)
  // 9번 사진의 빵 진열대
  inn += box(884, 486, 430, 60, C.cream) + times(3, (r) => box(884, 408 + r * 27, 430, 4, C.wood) + times(16, (i) => p(`M${894 + i * 27} ${408 + r * 27}q0-${11 + (i % 3) * 3} 10-${12 + (i % 3) * 3}t10 ${12 + (i % 3) * 3}Z`, ['#f7a944', '#ffc56a', '#e58a2c'][(i + r) % 3], 0.9) + p(`M${900 + i * 27} ${401 + r * 27}l5 4`, 'none', 0.8)))
  s += g(inn, 'clip-path="url(#pn)"')
  for (const [ps, y0, y1] of [[panesTop, 318, 458], [panesLow, 502, 674]]) for (const [a, b] of ps) s += p(`M${S(a) + 6} ${T(y1) - 8}L${S(b) - 14} ${T(y0) + 5}h9L${S(a) + 15} ${T(y1) - 8}Z`, '#ffffff99', 0) + R(a, y0, b, y1, 'none', 1.4)
  s += R(612, 688, 1130, 702, '#ffdc6e') + R(620, 706, 1122, 858, C.gold)
  for (const [a, b] of [[631, 772], [787, 944], [959, 1117]]) { const n = 6, w = (b - a) / n; s += R(a, 712, b, 853, '#ffe9a0', 1) + p(times(n - 1, (i) => `M${S(a + w * (i + 1))} ${T(712)}V${T(853)}`) + times(5, (i) => `M${S(a)} ${T(712 + 23.500 * (i + 1))}H${S(b)}`), 'none', 5, C.ink) + p(times(n - 1, (i) => `M${S(a + w * (i + 1))} ${T(712)}V${T(853)}`) + times(5, (i) => `M${S(a)} ${T(712 + 23.500 * (i + 1))}H${S(b)}`), 'none', 3, Y) }
  s += R(608, 868, 1132, 911, C.woodDark)
  // 4번 사진의 넓은 차양
  const X = (x) => 908 + (x * 518) / 1222, V = (y) => 196 + ((y - 815) * 130) / 250
  s += p(`M${X(470)} ${V(815)}H${X(785)}L${X(1222)} ${V(1000)}H${X(0)}Z`, '#ffe17c', 1.5) + p(`M${X(470)} ${V(815)}H${X(785)}L${X(815)} ${V(1000)}H${X(408)}Z`, C.cream, 1.2)
  s += p(`M${X(150)} ${V(938)}L${X(120)} ${V(1000)}H${X(264)}L${X(330)} ${V(870)}ZM${X(930)} ${V(876)}L${X(970)} ${V(1000)}H${X(1100)}L${X(1060)} ${V(932)}Z`, C.cream, 0.8)
  const k = 26, w = (X(1222) - X(0)) / k
  s += p(`M${X(0)} ${V(1000)}H${X(1222)}V${V(1044)}` + times(k, () => `a${w / 2} 7 0 0 1 ${-w} 0`) + 'Z', C.orange, 1.5) + line([[X(0), V(1034)], [X(1222), V(1034)]], 1.4, '#ffe08a')
  // 어닝 위 갓등
  for (const x of [716, 1040]) s += rod(`M${S(x)} ${T(118)}V${T(140)}`, 3, C.woodDark, 0.4) + p(`M${S(x) - 28} ${T(166)}q4-18 28-20q24 2 28 20Z`, C.woodDark) + p(`M${S(x) - 28} ${T(166)}q28 9 56 0q-28-7-56 0Z`, '#ffe06a', 1)
  return s
}
function arch() {
  const s0 = 0.59, U = (o, v) => [600 + o * s0, 100 + (v - 84) * s0]
  const out = [[0, 84], [100, 88], [200, 114], [300, 160], [383, 228], [440, 305], [480, 385], [503, 470], [512, 560], [512, 1150]].map((q) => U(...q))
  const mir = (a) => a.map(([x, y]) => [1200 - x, y]), ring = [...mir(out).reverse(), ...out]
  let s = g(p('M' + ring.join('L'), 'none', 62) + p('M' + ring.join('L'), 'none', 59, C.stone), 'stroke-linecap="butt"')
  let acc = 0
  for (let i = 0; i < out.length - 1; i++) { const [a, b] = [out[i], out[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 14 - acc; t < L; t += 36) { const q = [a[0] + ((b[0] - a[0]) * t) / L, a[1] + ((b[1] - a[1]) * t) / L], nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L; for (const m of [1, -1]) s += line([[m > 0 ? q[0] : 1200 - q[0], q[1]], [m > 0 ? q[0] + nx * 29 : 1200 - q[0] - nx * 29, q[1] + ny * 29]], 1, C.deep) } acc = (L + acc) % 36 }
  s += poly(ring, '#fff3cd', 1.6)
  const half = () => {
    let h = ''
    const rail = (x0, x1, y, lift) => rod(`M${x0} ${y}Q${x0 + (x1 - x0) * 0.25} ${y} ${x0 + (x1 - x0) * 0.32} ${y - lift * 0.6}Q${(x0 + x1) / 2} ${y - lift * 1.5} ${x1 - (x1 - x0) * 0.32} ${y - lift * 0.6}Q${x1 - (x1 - x0) * 0.25} ${y} ${x1} ${y}`, 6, Y, 1)
    // 옆문과 마름모 채광창
    h += `<clipPath id="ar"><path d="M${ring.join('L')}Z"/></clipPath>` + g(box(738, 242, 170, 116, C.glass) + p(times(18, (i) => `M${700 + i * 17} 242l116 116M${700 + i * 17} 358l116-116`), 'none', 3.4) + p(times(18, (i) => `M${700 + i * 17} 242l116 116M${700 + i * 17} 358l116-116`), 'none', 1.8, Y) + box(738, 364, 170, 30, '#ffe08a') + rail(738, 902, 362, 14), 'clip-path="url(#ar)"')
    h += box(738, 392, 164, 336, C.gold) + rail(738, 902, 398, 13)
    for (const x of [744, 822]) h += box(x, 402, 74, 322, Y) + box(x + 10, 414, 54, 190, C.glass) + times(3, (r) => box(x + 10, 480 + r * 42, 54, 3, C.wood, 0.7) + times(3, (i) => p(`M${x + 15 + i * 17} ${480 + r * 42}v-10h9v10Z`, [C.orange, C.cream, '#ffe06a'][(i + r) % 3], 0.8) + p(`M${x + 24 + i * 17} ${472 + r * 42}q5 1 0 5`, 'none', 0.8))) + p(`M${x + 37} 414V444M${x + 10} 444h54`, 'none', 1.6) + box(x + 10, 616, 54, 94, '#ffd353') + box(x + 17, 624, 40, 78, 'none', 0.9)
    h += oval(816, 570, 2.5, 6, C.cream) + oval(825, 570, 2.5, 6, C.cream)
    // 가운데 문 위 채광창
    h += `<clipPath id="tr"><path d="M600 242H692V356H600Z"/></clipPath>` + g(box(600, 242, 92, 120, C.glass, 0) + p(times(16, (i) => `M${560 + i * 17} 242l116 116M${540 + i * 17} 358l116-116`), 'none', 3.4) + p(times(16, (i) => `M${560 + i * 17} 242l116 116M${540 + i * 17} 358l116-116`), 'none', 1.8, Y), 'clip-path="url(#tr)"')
    // 네모 기둥과 놋쇠 손잡이
    h += box(692, 236, 46, 492, Y, 1.5) + box(700, 262, 30, 330, '#ffdc6e', 0.9) + box(688, 226, 54, 12, '#ffdc6e') + box(684, 218, 62, 9, C.gold) + box(688, 600, 54, 10, '#ffdc6e') + box(700, 620, 30, 98, '#ffdc6e', 0.9) + rod('M715 520V660', 5, '#fff0a8', 1) + p('M715 520q0-14 10-12q7 3 2 9', 'none', 3)
    // 띠 간판 끝과 소용돌이 조각
    h += p('M600 178Q660 172 706 188Q760 198 790 226Q770 224 756 232Q740 220 722 228Q704 218 690 230Q664 222 648 236Q626 228 600 240Z', C.cream, 1.2)
    for (const [x, y, r] of [[660, 200, 13], [696, 204, 11], [730, 212, 9], [760, 220, 6]]) h += p(`M${x - r} ${y + r * 0.8}q-3-${r * 1.900} ${r}-${r * 1.900}q${r * 1.200} 0 ${r} ${r}q-2 ${r * 0.7}-${r * 0.8} ${r * 0.5}q-${r * 0.5}-${r * 0.5} 0-${r * 0.7}`, 'none', 1.6, C.deep) + p(`M${x + r} ${y + 2}q6-9 13-3q-6 1-7 6Z`, C.gold, 0.7)
    return h
  }
  s += g(half(), 'id="ah"') + '<use href="#ah" transform="matrix(-1 0 0 1 1200 0)"/>'
  s += rod('M508 356Q552 356 566 344Q600 324 634 344Q648 356 692 356', 6, Y, 1)
  const B = [[0, 90], [100, 95], [200, 121], [300, 168], [352, 208], [338, 272], [296, 240], [200, 193], [100, 163], [0, 156]].map((q) => U(...q)), b = (i) => B[i].join(' ')
  const m = mir(B), c = (i) => m[i].join(' ')
  s += p(`M${b(0)}Q${b(1)} ${b(2)}T${b(4)}L${b(5)}Q${b(7)} ${b(8)}Q600 ${B[9][1] - 2} ${c(8)}Q${c(7)} ${c(5)}L${c(4)}Q${c(3)} ${c(2)}Q${c(1)} ${c(0)}Z`, C.cream, 1.6)
  for (const q of [B[4], m[4]]) s += oval(q[0] + (q[0] > 600 ? -5 : 5), q[1] + 18, 6, 6, C.orange)
  s += oval(600, 196, 42, 48, C.gold, 1.6) + oval(600, 196, 35, 41, '#fff3b8', 1.2)
  return s
}
function postBox() {
  // 325×790 비율로 잰 영국 기둥형 우체통
  return g(poly([[54, 345], [93, 345], [80, 785], [42, 785]], C.woodDark, 2.4) + p('M18 24Q19 9 32 7L148 17Q163 19 163 32L152 338Q151 351 140 351L22 346Q11 345 11 334Z', C.orange, 3) + p('M20 30Q22 18 34 16L146 26Q154 27 154 34', 'none', 2.4, '#ffc27a') + poly([[32, 68], [150, 76], [149, 94], [32, 86]], C.ink, 2) + p('M28 62L154 70', 'none', 5, '#ffb04a') + p('M14 146L156 154', 'none', 2.6) + poly([[40, 176], [138, 180], [132, 304], [38, 300]], '#ffa440', 2.4) + poly([[60, 188], [118, 191], [114, 294], [58, 291]], C.cream, 2) + p(times(7, (i) => `M68 ${208 + i * 12}h40`), 'none', 2.4, C.deep) + oval(90, 118, 12, 14, Y, 2), 'transform="translate(1330 424) scale(.43)"')
}
export function facade() {
  reseed(21)
  const f = 1.5, w = 596 * f, top = -30 - 252 * f
  let s = `<defs><g id="bal">${balcony()}</g><g id="sh">${shopHalf()}</g><mask id="hole"><path d="M-900-900H3000V2000H-900Z" fill="#fff"/><path d="M509 364H691V728H509Z" fill="#000"/></mask></defs>`
  let b = box(-720, -660, 2640, 640, C.sky, 0)
  for (const [x, y, r] of [[-420, -520, 1.3], [250, -560, 1], [830, -500, 1.5], [1500, -540, 1.1]]) b += g(p('M-70 20Q-84-4-54-8Q-46-38-14-28Q8-54 34-26Q70-30 66 0Q88 14 66 20Z', '#fffdf4', 1.2, '#a8cbd8'), `transform="translate(${x} ${y}) scale(${r})"`)
  b += box(-720, top - 26, 2640, 26, C.honey, 1.4) + box(-720, top - 34, 2640, 9, C.cream, 1.2) + p(times(132, (i) => `M${-716 + i * 20} ${top - 20}h11v14h-11Z`), C.cream, 0.9)
  for (let i = -2; i < 3; i++) b += `<use href="#bal" transform="matrix(${i % 2 ? -f : f} 0 0 ${f} ${600 - w / 2 + i * w + (i % 2 ? w : 0)} ${top})"/>`
  // 양옆 벽돌집과 화단
  b += bricks(-720, -30, 2640, 760, 15, 42, C.brick, '#fff0c0')
  reseed(3)
  b += times(150, () => { const r = Math.floor(rnd(0, 50)), c = Math.floor(rnd(0, 62)); return box(-720 + c * 42 + (r % 2) * 21, -30 + r * 15, 42, 15, ['#eda244', '#ffd078', '#f7c069'][c % 3], 0) })
  for (const x0 of [-640, -460, 1500, 1680]) b += box(x0 - 8, 122, 136, 226, C.cream, 1.4) + box(x0, 130, 120, 210, '#fff', 1.2) + p(`M${x0 + 6} 136h50v96h-50ZM${x0 + 64} 136h50v96h-50ZM${x0 + 6} 240h50v94h-50ZM${x0 + 64} 240h50v94h-50Z`, C.glass, 1.2) + box(x0 - 16, 346, 152, 12, C.honey, 1.3) + box(x0 - 6, 330, 132, 18, C.orange, 1.2) + leaves(x0 + 60, 322, 64, 16, 70, 10, [C.leaf, C.leaf2, C.leaf3, Y])
  b += box(-720, 690, 2640, 40, C.honey, 1.4)
  b += box(300, 85, 600, 330, '#ffd353', 0) + box(300, 85, 600, 13, '#ffdc6e', 1.2)
  b += '<use href="#sh"/><use href="#sh" transform="matrix(-1 0 0 1 1200 0)"/>' + box(-256, 52, 1712, 34, C.woodDark, 1.4)
  b += times(60, (i) => clump(-246 + i * 28.700, 42 + (i % 3) * 7, 27, [C.leaf, C.leaf3, '#9cbd5b'][i % 3], 0.9)) + leaves(600, 40, 850, 26, 620, 11, [C.leaf, C.leaf2, C.leaf3, '#cbd873'])
  b += times(120, () => { const x = rnd(-240, 1440), y = rnd(14, 78), c = [Y, C.orange, '#fffbe0'][Math.floor(rnd(0, 3))], r = rnd(4, 6.500); return times(5, (k) => oval(x + Math.cos(k * 1.257) * r * 0.75, y + Math.sin(k * 1.257) * r * 0.75, r * 0.6, r * 0.6, c, 0.6)) + oval(x, y, r * 0.38, r * 0.38, C.deep, 0) })
  // 판석 길
  const rows = [728, 750, 780, 822, 880, 952, 1050, 1180, 1340]
  b += box(-720, 728, 2640, 620, '#f8dfa6', 1.6)
  rows.slice(0, -1).forEach((y, r) => { const z = (q) => 1 + (q - 728) / 190; b += line([[-720, y], [1920, y]], 1.2, '#c99a50') + p(times(35, (i) => { const x = (i - 17 + (r % 2) * 0.5) * 120; return `M${600 + x * z(y)} ${y}L${600 + x * z(rows[r + 1])} ${rows[r + 1]}` }), 'none', 1.2, '#c99a50') })
  b += arch() + box(496, 724, 208, 8, C.honey)
  return svg([-720, -660, 2640, 1960], s + g(b, 'mask="url(#hole)"') + p('M509 728V364H691V728', 'none', 2) + postBox())
}
export function leaf() {
  // 런던 상점 문: 유리 8칸과 아래 판
  const holes = [53, 181].flatMap((x) => [47, 150, 253, 355].map((y) => `M${x} ${y}h111v90h-111Z`)).join('')
  return svg([0, 0, 338, 845], p('M2 2H336V843H2Z' + holes, C.orange, 4) + p(holes, '#ffffff66', 3.4) + p([47, 150, 253, 355].map((y) => `M66 ${y + 76}l56-62M194 ${y + 76}l56-62`).join(''), 'none', 9, '#ffffffaa') + p('M14 14H324V831H14Z', 'none', 2, '#ffb65c') + box(52, 480, 240, 42, C.gold, 3) + box(78, 494, 188, 12, C.ink, 1) + box(52, 548, 240, 216, '#f79a35', 3) + box(72, 568, 200, 176, C.orange, 2.4) + p('M56 552H288M56 552V760', 'none', 4, '#ffc27a') + oval(314, 300, 10, 12, '#ffe06a', 3) + rod('M314 470V560', 9, '#ffe06a', 2)).replace('<svg ', '<svg preserveAspectRatio="none" ')
}
export function giltFrame() {
  // 8번 사진의 금장 거울 틀. 67×94 비율
  reseed(9)
  let s = p('M20 34Q8 20 26 16Q40 0 66 14Q98-2 134 14Q168-2 202 14Q230 0 244 16Q262 20 250 34Q264 66 252 100Q266 150 252 190Q266 236 252 280Q264 312 250 346Q262 360 244 364Q230 380 202 366Q168 382 134 366Q98 382 66 366Q40 380 26 364Q8 360 20 346Q6 312 18 280Q4 236 18 190Q4 150 18 100Q6 66 20 34Z', C.gold, 2.4)
  const curl = (x, y, r, t) => g(p(`M${-r} ${r * 0.5}Q${-r * 1.1} ${-r} 0 ${-r}Q${r} ${-r * 0.8} ${r * 0.7} 0Q${r * 0.2} ${r * 0.6} ${-r * 0.2} ${r * 0.1}Q${-r * 0.2} ${-r * 0.4} ${r * 0.2} ${-r * 0.3}`, 'none', 2.2) + p(`M${r * 0.6} ${r * 0.3}q${r} ${-r * 0.3} ${r * 1.2} ${r * 0.6}q${-r * 0.8} ${r * 0.3} ${-r * 1.2} ${-r * 0.6}Z`, '#ffe58e', 1.3), `transform="translate(${x} ${y}) rotate(${t})"`)
  for (let i = 0; i < 7; i++) s += curl(42 + i * 31, 24, 9, 0) + curl(42 + i * 31, 356, 9, 180)
  for (let i = 0; i < 10; i++) s += curl(27, 50 + i * 31, 9, -90) + curl(243, 50 + i * 31, 9, 90)
  for (const [x, y] of [[27, 25], [243, 25], [27, 355], [243, 355]]) s += oval(x, y, 13, 13, '#ffdc6e', 2) + times(6, (i) => p(`M${x} ${y}L${x + Math.cos(i * 1.047) * 11} ${y + Math.sin(i * 1.047) * 11}`, 'none', 1.4)) + oval(x, y, 4, 4, C.orange, 1.4)
  return svg([0, 0, 270, 380], s + box(42, 42, 186, 296, '#ffe58e', 2) + box(49, 49, 172, 282, C.deep, 1.4) + box(52, 52, 166, 276, C.cream, 1.4))
}
