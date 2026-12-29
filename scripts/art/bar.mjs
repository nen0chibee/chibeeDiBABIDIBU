// 카페 지하의 LP방. 음반 가게 벽, LP장, 지하 술집, 지하 계단, DJ 장비, 마이크 사진에서 잰 구도를 옮긴 것.
import { C, p, poly, box, line, oval, rod, g, times, svg, rnd, reseed, pendant } from './pen.mjs'
const VINYL = '#4b2a17'
const TINTS = [C.orange, C.yellow, C.cream, '#ffb65c', C.leaf, '#ffe08a', C.rust, '#b9dbe6', '#f7d9a8', C.leaf3]
/** 포트폴리오가 열 장보다 적을 때 빈 자리를 채우는 앨범 재킷 열 가지. 음반 가게 사진의 구도(원, 악보, 줄무늬, 인물 자리)만 옮긴 그림 */
const covers = [
  (s) => box(0, 0, s, s, C.orange) + oval(s / 2, s / 2, s * 0.34, s * 0.34, C.cream) + oval(s / 2, s / 2, s * 0.13, s * 0.13, C.yellow),
  (s) => box(0, 0, s, s, C.cream) + times(5, (i) => line([[8, 40 + i * 14], [s - 8, 40 + i * 14]], 1.6)) + oval(46, 92, 11, 8, VINYL) + rod('M56 90V42L98 34V80', 3, VINYL, 0) + oval(88, 82, 11, 8, VINYL),
  (s) => box(0, 0, s, s, C.yellow) + times(8, (i) => p(`M${s / 2} ${s}L${i * 20 - 6} 0h10Z`, i % 2 ? C.orange : C.cream, 0)) + p(`M${s / 2 - 34} ${s}a34 34 0 0 1 68 0Z`, C.rust),
  (s) => box(0, 0, s, s, '#b9dbe6') + p(`M0 ${s}V96Q34 70 70 92T${s} 84V${s}Z`, C.leaf) + oval(98, 38, 17, 17, C.yellow),
  (s) => box(0, 0, s, s, C.rust) + times(3, (i) => oval(s / 2, s / 2, 54 - i * 17, 54 - i * 17, [C.yellow, C.orange, C.cream][i])),
  (s) => times(5, (i) => box(0, i * (s / 5), s, s / 5, [C.cream, C.orange][i % 2], 1.2)) + box(0, 0, s, s, 'none') + box(32, 44, 74, 50, C.yellow),
  (s) => box(0, 0, s, s, C.leaf3) + times(6, (k) => oval(s / 2 + Math.cos(k * 1.047) * 28, s / 2 + Math.sin(k * 1.047) * 28, 19, 19, C.cream, 1.4)) + oval(s / 2, s / 2, 17, 17, C.yellow),
  (s) => box(0, 0, s, s, C.cream) + times(9, (i) => (i % 2 ? '' : box((i % 3) * (s / 3), Math.floor(i / 3) * (s / 3), s / 3, s / 3, C.yellow, 1))) + box(0, 0, s, s),
  (s) => box(0, 0, s, s, '#ffb65c') + p('M52 104V60a17 17 0 0 1 34 0V84a17 17 0 0 1-34 0M40 80a29 29 0 0 0 58 0M69 110V124M50 124H88', C.cream, 3),
  (s) => box(0, 0, s, s, C.yellow) + p('M69 16L82 54L122 56L90 80L102 118L69 96L36 118L48 80L16 56L56 54Z', C.orange, 2),
]
const spines = (x, y, w, h) => {
  let s = box(x, y, w, h, C.woodDark, 0), at = x + 1
  while (at < x + w - 4) {
    const t = rnd(2.4, 4.4), top = rnd(1.5, 6), lean = rnd(-0.8, 0.8)
    s += poly([[at + lean, y + top], [at + t + lean, y + top], [at + t, y + h], [at, y + h]], TINTS[Math.floor(rnd(0, TINTS.length))], 0.5)
    at += t
  }
  return s
}
/** 벽 선반 한 줄. 재킷 한 장은 약 31cm */
const ledge = (y, from) =>
  times(5, (i) => g(box(3, 4, 140, 140, '#6a391333', 0) + covers[from + i](140), `transform="translate(${37 + i * 54.500} ${y}) scale(.345)"`)) +
  p(`M34 ${y + 50}H306V${y + 60}H34Z`, '#6a39132e', 0) + [66, 170, 274].map((x) => p(`M${x - 3} ${y + 52}h6v12q-6 0-6-4Z`, C.woodDark, 0.8)).join('') + box(30, y + 47, 280, 6, C.wood, 1.2) + line([[31, y + 49], [309, y + 49]], 0.9, '#ffc27a')
const speaker = (x) =>
  box(x + 4, -219, 34, 56, '#6a39132e', 0) + box(x, -224, 34, 56, C.wood, 1.4) + box(x + 3, -221, 28, 50, C.cream, 0.9) + oval(x + 17, -210, 6, 6, C.orange, 1) + oval(x + 17, -210, 2, 2, C.ink, 0) + oval(x + 17, -188, 11.500, 11.500, C.yellow, 1.2) + oval(x + 17, -188, 7, 7, C.woodDark, 0.9) + oval(x + 17, -188, 2.4, 2.4, C.orange, 0)
/** 사진(843×633)에서 잰 스튜디오 마이크. 그릴 가운데가 (0, 0) */
const mic = () =>
  p('M-34 172L-36 250H36L34 172Z', C.honey, 3) + p('M-88 128H88V168Q0 186-88 168Z', '#ffe9b0', 3) +
  p('M-88-108Q-84-152 0-154Q84-152 88-108V112H-88Z', '#6b4526', 3) + p(times(9, (i) => `M${-80 + i * 20}-120V108`) + times(13, (i) => `M-86 ${-130 + i * 19}H86`), 'none', 1.6, '#c99a5e') +
  p('M-94-112Q0-92 94-112V-74Q0-54-94-74Z', '#ffe9b0', 3) + p('M-13-66H15V112H-13Z', '#ffe9b0', 2.6) + p('M-94 92H94V130H-94Z', '#ffe9b0', 3) +
  // 충격을 막는 고무줄 걸이
  p('M-134 108L-96 146H96L134 108', 'none', 5) + rod('M-140 150Q0 184 140 150', 15, C.orange, 3) + rod('M-128 100Q0 130 128 100', 11, C.orange, 3) + [-134, 134].map((x) => box(x - 11, 86, 22, 78, C.woodDark, 2.6)).join('') + p('M-128 160L-84 104M-60 172L-36 112M128 160L84 104M60 172L36 112', 'none', 5, C.yellow)
/** 마이크 앞에 대는 둥근 팝 필터 */
const pop = (r) => oval(0, 0, r, r, C.woodDark, 3) + oval(0, 0, r * 0.88, r * 0.88, '#8a5a38', 2) + p(times(9, (i) => { const a = -0.8 * r + i * 0.2 * r, h = Math.sqrt(0.72 * r * r - a * a); return `M${a.toFixed(1)} ${(-h).toFixed(1)}V${h.toFixed(1)}M${(-h).toFixed(1)} ${a.toFixed(1)}H${h.toFixed(1)}` }), 'none', 1.2, '#c99a5e')
/** 벽에 붙은 LP바. 벽이 바닥에 닿는 선이 y = 0, 1m = 약 158 */
function lpBar() {
  let s = box(76, -404, 196, 42, '#6a39132e', 0) + rod('M100-412V-404M240-412V-404', 3, C.woodDark, 0.6) + box(72, -408, 196, 42, C.orange, 1.8) + box(77, -403, 186, 32, 'none', 1.1, '#ffe08a')
  for (const x of [44, 296]) s += oval(x, -366, 44, 36, '#fff6c966', 0) + p(`M${x} -372q-1 14 0 20`, 'none', 2.4, C.deep) + p(`M${x - 8}-394h16l6 22h-28Z`, '#ffe79a', 1.2) + oval(x, -350, 5, 6, C.gold, 1)
  s += ledge(-346, 0) + ledge(-283, 5)
  // 벽에 단 스피커와 전선, 고리에 건 헤드폰
  s += p('M55-168V-140M285-168V-140', 'none', 1.4, C.woodDark) + speaker(38) + speaker(268)
  s += box(160, -222, 20, 5, C.woodDark, 0.8) + rod('M154-186Q150-216 170-217Q190-216 186-186', 3.6, C.cream, 1) + [153, 187].map((x) => box(x - 6, -192, 12, 20, C.yellow, 1.2) + box(x + (x < 170 ? 3 : -7), -190, 4, 16, C.woodDark, 0.7)).join('')
  // 낮은 장: 벽에 등을 대고 바닥에 놓임
  s += p('M34-146H320V-8H34Z', '#6a391326', 0) + p('M14 24H330L342 34Q170 42 6 34Z', '#6a39133d', 0)
  // 상판과 장비는 다가갔을 때와 같은 그림(bar-top.svg)을 화면에서 눕혀 놓습니다. 여기는 상판의 앞면만 그립니다.
  s += box(24, -116, 292, 12, C.wood, 1.4) + line([[26, -112], [314, -112]], 1, '#ffb972')
  s += box(27, -104, 286, 118, C.wood, 1.6) + box(33, -99, 274, 108, C.woodDark, 1.2) + [40, 292].map((x) => box(x, 14, 9, 11, C.woodDark, 1)).join('')
  s += spines(35, -96, 82, 49) + spines(35, -41, 82, 49) + spines(223, -96, 82, 49) + spines(223, -41, 82, 49) + spines(126, -41, 88, 49)
  s += box(33, -47, 274, 6, C.wood, 1) + box(118, -99, 7, 108, C.wood, 1) + box(215, -99, 7, 108, C.wood, 1)
  s += box(129, -72, 82, 24, C.cream, 1.2) + box(133, -68, 28, 11, C.orange, 0.8) + oval(174, -60, 7.500, 7.500, C.yellow, 1) + line([[174, -60], [177, -66]], 1.2) + times(3, (i) => oval(188 + i * 8, -60, 2.4, 2.4, C.deep, 0.6))
  s += box(131, -95, 78, 22, C.yellow, 1.2) + times(8, (i) => box(137 + i * 8.500, -91, 5, 14 - (i % 3) * 3.500, C.cream, 0.7))
  // 바닥에 놓인 LP 상자
  return s + p('M242 50H316L324 56H236Z', '#6a391333', 0) + times(9, (i) => poly([[250 + i * 6.500, -2 - (i % 3) * 2], [256 + i * 6.500, -2 - (i % 3) * 2], [256 + i * 6.500, 20], [250 + i * 6.500, 20]], TINTS[(i * 3) % 10], 0.7)) + box(242, 10, 72, 42, '#f0a04a', 1.5) + p('M242 24H314M242 38H314', 'none', 0.9) + p('M266 16h24v5h-24Z', C.woodDark, 0.8) + box(242, 10, 6, 42, C.wood, 1) + box(308, 10, 6, 42, C.wood, 1)
}
/** 지하에서 카페로 올라가는 계단. 부다페스트 지하 계단 사진에서 잰 디딤판의 자리(가로 184~658, 세로 30~632) */
function upStairs() {
  const X = (x) => -285 + (x - 184) * 0.482, Y = (y) => (y - 632) * 0.482, q = (...a) => a.map(([x, y]) => [X(x), Y(y)])
  const arch = 'M-296 0V-292Q-290-352-178-354Q-66-352-60-292V0Z'
  let s = `<clipPath id="u"><path d="${arch}"/></clipPath>`
  let i = box(-300, -360, 250, 362, '#f6c878', 0)
  // 위층에서 내려오는 빛
  i += poly(q([330, 340], [330, 20], [530, 20], [530, 340]), '#fff0b0', 1.4) + oval(X(425), Y(120), 40, 58, '#fffbe2', 0) + p(`M${X(340)} ${Y(155)}L${X(475)} ${Y(225)}V${Y(255)}H${X(335)}Z`, '#f7c469', 1.3)
  // 양쪽 벽
  i += poly(q([150, 640], [150, -160], [330, 20], [330, 250], [292, 310], [184, 545]), '#f2b765', 1.4) + poly(q([690, 640], [690, -160], [524, 20], [516, 250], [535, 310], [622, 545]), '#e6a04c', 1.4)
  i += times(9, (k) => line([[X(184), Y(560 - k * 76)], [X(330), Y(270 - k * 31)]], 1, '#ffdc9e') + line([[X(658), Y(560 - k * 76)], [X(524), Y(270 - k * 31)]], 1, '#f7c987'))
  const st = [[235, 251, 335, 488], [255, 276, 333, 500], [280, 308, 328, 516], [311, 341, 292, 533], [347, 383, 283, 555], [395, 432, 253, 574], [455, 505, 222, 592], [545, 632, 187, 618]]
  st.forEach(([t, b, l, r], k) => {
    const n = st[k + 1]
    i += poly(q([l, t], [r, t], [r, b], [l, b]), ['#f0a24c', '#e8953c'][k % 2], 1.3) + times(6, (m) => line(q([l + ((m + 0.5) * (r - l)) / 6, t + 6], [l + ((m + 0.5) * (r - l)) / 6, b]), 0.8, '#ffd694')) + poly(q([l, t], [r, t], [r, t + (b - t) * 0.24], [l, t + (b - t) * 0.24]), C.cream, 1)
    if (n) i += poly(q([l, b], [r, b], [n[3], n[0]], [n[2], n[0]]), '#ffdf9e', 1.2)
  })
  // 사진의 주황색 관 자리를 따라 올라가는 난간
  i += rod(`M${X(205)} ${Y(420)}L${X(330)} ${Y(140)}`, 5, C.orange, 1.2) + times(6, (k) => { const t = (k + 1) / 7, x = 205 + 125 * t; return rod(`M${X(x)} ${Y(420 - 280 * t)}V${Y(556 - 296 * t)}`, 1.8, C.wood, 0.7) }) + box(X(205) - 4, Y(415), 8, Y(590) - Y(415), C.wood, 1.3) + oval(X(205), Y(405), 5.500, 5.500, C.yellow, 1.3)
  s += g(i, 'clip-path="url(#u)"')
  // 벽돌 아치 테두리
  s += rod('M-303 0V-292Q-296-360-178-362Q-60-360-53-292V0', 13, C.rust, 1.4) + p('M-303 0V-292Q-296-360-178-362Q-60-360-53-292V0', 'none', 13, '#ffc27a').replace('/>', ' stroke-dasharray="1.500 15" style="stroke-linecap:butt"/>')
  s += p('M-296 0H-60L-48 12H-308Z', C.wood, 1.5)
  return s
}
/** 방의 크기: 막다른 벽의 왼쪽, 오른쪽 끝과 아치 천장. 소실점은 눈높이의 (70, -256) */
const outline = [[-420, 0], [-420, -330], ...Array.from({ length: 15 }, (_, i) => { const a = Math.PI - ((i + 1) * Math.PI) / 16; return [70 + Math.cos(a) * 490, -330 - Math.sin(a) * 175] }), [560, -330], [560, 0]]
const near = ([x, y], k) => [70 + (x - 70) * k, -256 + (y + 256) * k]
/** 카페 지하의 LP방. 벽돌 아치 천장과 타일 바닥은 밤발리네 지하 술집 사진에서 가져왔습니다 */
export function cellar() {
  reseed(23)
  const K = [1, 1.09, 1.2, 1.33, 1.5, 1.72, 2, 2.4, 3, 4, 7]
  let s = `<defs><pattern id="k" width="34" height="26" patternUnits="userSpaceOnUse">${box(0, 0, 34, 26, '#f3bd6c', 0)}${box(0, 0, 17, 13, '#f7c97f', 0)}${p('M0 0H34M0 13H34M0 0V13M17 13V26', 'none', 1.4, '#ffe3ac')}</pattern></defs>` + box(-1500, -1100, 3200, 1900, '#e29a45', 0)
  // 아치 천장과 옆벽: 앞으로 올수록 커지는 벽돌 줄
  for (let i = K.length - 1; i > 0; i--) s += poly(outline.map((q) => near(q, K[i])), ['#eba950', '#e59f45'][i % 2], 1.2, '#f8cd8a')
  outline.slice(1, -1).forEach((q, j, all) => { const nx = all[j + 1]; s += line([near(q, 1), near(q, 7)], 1.2, '#f8cd8a'); if (nx) for (let i = 0; i < 9; i++) if ((i * 5 + j * 3) % 7 < 2) s += poly([near(q, K[i]), near(nx, K[i]), near(nx, K[i + 1]), near(q, K[i + 1])], (i + j) % 2 ? '#f6c06a' : '#d98b38', 0.8, '#f8cd8a') })
  for (const x of [-420, 560]) s += times(5, (i) => line([near([x, -55 - i * 55], 1), near([x, -55 - i * 55], 7)], 1.2, '#f8cd8a'))
  // 타일 바닥
  const depth = (j) => 1 / (1 - j * 0.0615), tile = ['#ffd894', '#f7b765', '#fff0c4', '#e99a4a', '#dbd18c']
  for (let j = 0; j < 14; j++) for (let c = 0; c < 14; c++) { const a = -420 + c * 70, k = depth(j), m = depth(j + 1); s += poly([near([a, 0], k), near([a + 70, 0], k), near([a + 70, 0], m), near([a, 0], m)], tile[Math.floor(rnd(0, 5))], 1, '#c98a45') }
  // 막다른 벽
  s += poly(outline, 'url(#k)', 2) + times(40, () => { const x = Math.floor(rnd(-11, 15)) * 34, y = -26 * Math.floor(rnd(1, 17)); return box(x, y, 34, 13, ['#e9a852', '#ffdc98'][Math.floor(rnd(0, 2))], 0) }) + box(-420, -13, 980, 13, C.honey, 1.2)
  s += oval(170, -300, 210, 150, '#fff6c933', 0)
  s += line([near([-420, 0], 1), near([-420, 0], 7)], 2) + line([near([560, 0], 1), near([560, 0], 7)], 2)
  s += upStairs()
  // 앞 바닥의 둥근 러그
  s += oval(170, 128, 262, 44, C.orange, 1.6) + oval(170, 128, 244, 39, '#ffe08a', 1.1) + oval(170, 128, 226, 34, C.cream, 1.1)
  s += lpBar()
  // 천장에 매단 조명
  s += [[-20, -424], [360, -424]].map(([x, y]) => oval(x, y + 88, 60, 40, '#fff6c955', 0) + pendant(x, y, 0.75, 90)).join('')
  // 녹음 자리: 책상 옆 바닥에 삼각 스탠드로 세운 마이크와 팝 필터
  s += p('M306 66Q342 54 384 66Q344 76 306 66Z', '#6a391340', 0) + p('M347-166Q372-90 366 0Q362 60 326 58', 'none', 2, C.woodDark) + rod('M345 38L312 62M345 38L380 62M345 38V67', 4, C.woodDark, 0.8) + rod('M345 44V-168', 4.5, C.woodDark, 1) + rod('M345-92V-168', 3, C.gold, 0.8) + box(340, -96, 10, 8, C.woodDark, 0.8)
  s += g(mic(), 'transform="translate(347 -214) scale(.18)"') + rod('M345-148Q316-146 320-186', 2.4, C.woodDark, 0.8) + g(pop(26), 'transform="translate(319 -212) scale(.42 1)"')
  // 넓은 화면의 오른쪽: 앰프
  s += p('M430 26H540L552 36H420Z', '#6a391333', 0) + box(434, -78, 100, 106, C.rust, 1.8) + box(441, -52, 86, 72, '#ffe08a', 1.3) + p(times(11, (i) => `M${445 + i * 7.800}-50V18`) + times(8, (i) => `M443 ${-44 + i * 8.400}H525`), 'none', 0.8, C.deep) + box(441, -72, 86, 15, C.cream, 1.1) + times(6, (i) => oval(450 + i * 11, -64.500, 3.400, 3.400, C.orange, 0.9)) + p('M466-78q0-8 18-8t18 8', 'none', 3.4, C.woodDark)
  return svg([-1500, -1100, 3200, 1900], s)
}
const knob = (x, y, r, c, a = -0.6) => oval(x, y, r + 3, r + 3, '#33190b', 1.4) + oval(x, y, r, r, c, 1.6) + line([[x, y], [x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9]], 2.4)
const plate = (w, h) => box(-w / 2 + 9, -h / 2 + 12, w, h, '#6a391340', 0) + p(`M${-w / 2 + 12} ${-h / 2}H${w / 2 - 12}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 12}V${h / 2 - 12}Q${w / 2} ${h / 2} ${w / 2 - 12} ${h / 2}H${-w / 2 + 12}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 12}V${-h / 2 + 12}Q${-w / 2} ${-h / 2} ${-w / 2 + 12} ${-h / 2}Z`, '#54301a', 3) + p(`M${-w / 2 + 8} ${h / 2 - 14}H${w / 2 - 8}`, 'none', 2.4, C.orange)
/** 위에서 본 DJ 플레이어 360×450. CDJ-2000 사진의 화면, 조그휠, 버튼, 템포 슬라이더 자리를 평면으로 편 것 */
const cdj = () => {
  let s = plate(360, 450) + box(-122, -218, 248, 118, '#3d200f', 2.4) + box(-84, -206, 158, 94, '#dff2f3', 2.2) + box(-84, -206, 158, 16, C.orange, 1.4)
  s += p(times(37, (i) => `M${-78 + i * 4} ${-162 - 4 - ((i * 7) % 11) * 1.500}V${-162 + 4 + ((i * 5) % 9) * 1.700}`), 'none', 2.2, C.rust) + line([[-4, -188], [-4, -138]], 2.2) + box(-78, -132, 60, 13, C.yellow, 1.2) + box(-10, -132, 34, 13, C.cream, 1.2) + box(32, -132, 36, 13, C.cream, 1.2)
  s += times(4, (i) => box(-114, -204 + i * 24, 20, 13, [C.orange, C.cream, C.cream, C.yellow][i], 1.4)) + knob(102, -178, 14, C.cream) + oval(102, -134, 8, 8, C.leaf2, 1.6)
  // 왼쪽 버튼 줄: 재생과 큐
  s += times(2, (i) => box(-112 + i * 34, -90, 26, 13, C.yellow, 1.6)) + times(3, (i) => box(-168, -60 + i * 30, 24, 14, C.honey, 1.4))
  s += oval(-152, 132, 22, 22, C.yellow, 2) + oval(-152, 132, 15, 15, '#ffe9b0', 1.6) + oval(-152, 186, 22, 22, C.leaf, 2) + oval(-152, 186, 15, 15, '#e4efbf', 1.6) + p('M-157 179V193L-146 186Z', C.leaf3, 1.4)
  // 조그휠의 받침
  s += oval(2, 62, 136, 136, '#33190b', 2.4)
  // 오른쪽: 노브, 동기 버튼, 템포 슬라이더
  s += knob(118, -76, 11, C.cream, 0.5) + oval(156, -92, 9, 9, C.sky, 1.6) + oval(156, -62, 9, 9, C.orange, 1.6)
  return s + box(146, 38, 22, 156, '#33190b', 1.6) + times(9, (i) => line([[139, 48 + i * 17], [144, 48 + i * 17]], 1.6, '#ffd98a')) + line([[157, 46], [157, 186]], 3, '#8a5a38') + box(144, 96, 26, 18, C.cream, 2) + line([[146, 105], [168, 105]], 2, C.orange)
}
/** 4채널 믹서 370×450. DJM-900과 DJM-350 사진에서 노브, 큐 버튼, 페이더의 자리를 잰 것 */
const djm = () => {
  let s = plate(370, 450) + line([[-126, -214], [-126, 204]], 1.6, '#ffd98a') + line([[92, -214], [92, 204]], 1.6, '#ffd98a')
  for (let c = 0; c < 4; c++) {
    const x = -100 + c * 55
    s += times(4, (r) => knob(x, -188 + r * 42, 12, [C.cream, C.cream, C.cream, [C.orange, C.yellow, C.leaf2, '#ffb65c'][c]][r], ((c * 3 + r * 5) % 7) * 0.3 - 0.9)) + box(x - 17, -36, 34, 15, c === 2 ? C.yellow : C.honey, 1.6)
    s += times(8, (i) => line([[x - 15, 0 + i * 14], [x + 15, 0 + i * 14]], 1.3, '#a9743f')) + line([[x, -6], [x, 104]], 5, '#241006') + box(x - 15, 14 + ((c * 37) % 62), 30, 19, C.cream, 2) + line([[x - 13, 23.500 + ((c * 37) % 62)], [x + 13, 23.500 + ((c * 37) % 62)]], 2.2, C.orange)
    if (c < 3) s += times(9, (i) => box(x + 24, -194 + i * 14, 7, 9, i < 2 ? C.orange : i < 4 ? C.yellow : C.leaf2, 0.8))
  }
  // 크로스페이더
  s += times(9, (i) => line([[-66 + i * 12, 142], [-66 + i * 12, 178]], 1.3, '#a9743f')) + line([[-72, 160], [36, 160]], 5, '#241006') + box(-30, 144, 17, 32, C.cream, 2) + line([[-21.500, 146], [-21.500, 174]], 2.2, C.orange)
  s += [-190, -146].map((y) => knob(-155, y, 11, C.cream)).join('') + times(4, (i) => box(-173 + (i % 2) * 20, -112 + Math.floor(i / 2) * 20, 16, 13, C.sky, 1.4)) + knob(-155, -46, 13, C.orange, 0.7) + box(-172, -12, 34, 15, C.honey, 1.6) + knob(-155, 42, 12, C.cream) + knob(-155, 92, 12, C.cream, 0.8) + oval(-155, 158, 13, 13, '#241006', 2) + oval(-155, 158, 6, 6, C.gold, 1.4)
  s += box(104, -206, 68, 44, '#dff2f3', 2) + p('M112-190H150M112-178H164', 'none', 3, C.rust) + times(6, (i) => box(104 + (i % 3) * 24, -148 + Math.floor(i / 3) * 22, 18, 14, C.cream, 1.4)) + oval(116, -84, 9, 9, C.leaf2, 1.6) + times(3, (i) => box(104 + i * 24, -60, 18, 14, C.sky, 1.4)) + knob(138, -14, 15, C.cream, 0.4) + knob(138, 38, 15, C.yellow, -0.4) + knob(138, 88, 13, C.cream, 0.9)
  return s + oval(138, 156, 22, 22, C.orange, 2.4) + oval(138, 156, 14, 14, '#ffd98a', 1.6)
}
/** 1600×800 화면 가운데의 상판(너비 1240). 오른쪽 바닥은 마이크 스탠드 자리로 비워 둡니다 */
export function barTop() {
  reseed(41)
  let s = p('M-600-300H600Q620-300 620-280V270Q620 290 600 290H-600Q-620 290-620 270V-280Q-620-300-600-300Z', C.woodDark, 4)
  s += p('M-592-290H592Q608-290 608-272V256Q608 274 592 274H-592Q-608 274-608 256V-272Q-608-290-592-290Z', '#e08a35', 3)
  s += times(4, (i) => line([[-606, -190 + i * 96], [606, -190 + i * 96]], 1.8, '#b9611f')) + times(32, () => { const x = rnd(-590, 460), y = rnd(-280, 250), w = rnd(60, 130); return p(`M${x.toFixed(0)} ${y.toFixed(0)}q${(w / 2).toFixed(0)}-5 ${w.toFixed(0)} 0`, 'none', 1.3, '#c9701f') })
  // 장비를 잇는 선. 맨 오른쪽 선은 바닥의 마이크로 이어진다
  const wires = 'M-300-215Q-200-300-90-215M90-215Q200-300 300-215M130-215Q330-318 604-262'
  s += p(wires, 'none', 7) + p(wires, 'none', 4, C.yellow)
  s += g(cdj(), 'transform="translate(-390 0)"') + g(djm()) + g(cdj(), 'transform="translate(390 0)"')
  return svg([-800, -400, 1600, 800], s)
}
/** 책상 오른쪽 바닥에 세운 녹음 마이크를 바로 위에서 본 모습: 삼각 다리, 충격 방지 걸이, 그릴, 앞의 팝 필터 */
export function barMic() {
  let s = oval(16, 18, 92, 88, '#6a391333', 0)
  s += [[0, -128], [-111, 64], [111, 64]].map(([x, y]) => rod(`M0 0L${x} ${y}`, 11, C.woodDark, 2) + oval(x, y, 11, 11, '#33190b', 2)).join('')
  s += p('M-6-60Q-60-150-20-210T-108-322', 'none', 7) + p('M-6-60Q-60-150-20-210T-108-322', 'none', 4, C.yellow)
  // 팝 필터는 노래하는 사람 쪽(앞)에 세워져 위에서는 얇게 보인다
  s += rod('M46 26Q84 62 52 104', 6, C.woodDark, 1.6) + p('M-74 102Q0 122 74 102L76 116Q0 138-76 116Z', C.woodDark, 2.6) + p('M-66 109Q0 127 66 109', 'none', 2, '#c99a5e')
  s += oval(0, 0, 68, 68, 'none', 17) + oval(0, 0, 68, 68, 'none', 12, C.orange) + times(8, (i) => { const a = i * 0.785 + 0.39, b = a + 0.35; return line([[Math.cos(a) * 66, Math.sin(a) * 66], [Math.cos(b) * 46, Math.sin(b) * 46]], 5, C.yellow) })
  s += oval(0, 0, 49, 49, '#ffe9b0', 3) + oval(0, 0, 39, 39, '#6b4526', 2.6) + p(times(7, (i) => { const a = -33 + i * 11, h = Math.sqrt(37 * 37 - a * a); return `M${a} ${(-h).toFixed(1)}V${h.toFixed(1)}M${(-h).toFixed(1)} ${a}H${h.toFixed(1)}` }), 'none', 1.5, '#c99a5e') + p('M-24-22Q-12-33 4-34', 'none', 3.4, '#ffe9b0')
  return svg([-180, -340, 360, 520], s)
}
export function barFloor() {
  reseed(9)
  const tile = ['#ffd894', '#f7b765', '#fff0c4', '#e99a4a', '#dbd18c']
  const s = times(17, (r) => times(17, (c) => box(-1700 + c * 200, -1700 + r * 200, 200, 200, tile[Math.floor(rnd(0, 5))], 3, '#c98a45')))
  return svg([-1700, -1700, 3400, 3400], s + p('M-610-270H650V270Q650 322 590 322H-590Q-635 322-635 270Z', '#6a391340', 0))
}
