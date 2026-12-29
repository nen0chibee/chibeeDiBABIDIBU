// 참고 사진 위에서 잰 좌표를 따라 선과 색면을 긋는 도구. 사진 픽셀은 쓰지 않습니다.
export const C = {
  ink: '#6a3913', cream: '#fff8e4', paper: '#fff0c4', honey: '#fbe0a0', yellow: '#ffcb3d', gold: '#f3ac1f', deep: '#d98712',
  orange: '#f58a1f', rust: '#cf6414', wood: '#c46a22', woodDark: '#8f4514', brick: '#f2b659', leaf: '#86ad52', leaf2: '#b0c968', leaf3: '#5f8c43', sky: '#cbeaf6', glass: '#dff2f3', stone: '#fbeac2',
}
let seed = 7
export const rnd = (a = 0, b = 1) => ((seed = (seed * 16807) % 2147483647), a + (b - a) * (seed / 2147483647))
export const reseed = (n) => (seed = n)
const n = (v) => Math.round(v * 10) / 10
export const p = (d, fill = 'none', w = 1, stroke = C.ink) => `<path d="${d}" fill="${fill}"${w ? ` stroke="${stroke}" stroke-width="${w}"` : ''}/>`
export const poly = (pts, fill, w = 1, stroke) => p('M' + pts.map((q) => q.map(n).join(' ')).join('L') + 'Z', fill, w, stroke)
export const box = (x, y, w, h, fill, s = 1, stroke) => p(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, fill, s, stroke)
export const line = (pts, w = 1, stroke = C.ink) => p('M' + pts.map((q) => q.map(n).join(' ')).join('L'), 'none', w, stroke)
export const oval = (x, y, rx, ry, fill = 'none', w = 1, stroke = C.ink) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${w ? ` stroke="${stroke}" stroke-width="${w}"` : ''}/>`
/** 굵은 나무 막대: 잉크 선 위에 나무색을 얹는다 */
export const rod = (d, w, color, ink = 1) => p(d, 'none', w + ink * 2) + p(d, 'none', w, color)
export const g = (body, attr = '') => `<g ${attr}>${body}</g>`
export const times = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('')
export const leaves = (x, y, rx, ry, k, size, colors) =>
  times(k, () => {
    const a = rnd(0, 6.283), r = Math.sqrt(rnd()), px = x + Math.cos(a) * r * rx, py = y + Math.sin(a) * r * ry, t = rnd(0, 180), s = size * rnd(0.7, 1.3)
    return `<path transform="translate(${n(px)} ${n(py)}) rotate(${Math.round(t)})" d="M${n(-s)} 0Q0 ${n(-s * 0.7)} ${n(s)} 0Q0 ${n(s * 0.7)} ${n(-s)} 0Z" fill="${colors[Math.floor(rnd(0, colors.length))]}" stroke="${C.ink}" stroke-width=".35"/>`
  })
/** 나뭇잎 덩어리. 가장자리가 몽실한 색면 */
export const clump = (x, y, r, fill, w = 0.6) => {
  const k = Math.max(7, Math.round(r / 2.6)), pts = Array.from({ length: k }, (_, i) => { const a = (i / k) * 6.283, q = r * rnd(0.86, 1.08); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.86] })
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`
  for (let i = 1; i <= k; i++) { const [a, b] = pts[i % k], rr = n((r * 3.6) / k); d += `A${rr} ${rr} 0 0 1 ${n(a)} ${n(b)}` }
  return p(d + 'Z', fill, w)
}
export const bricks = (x, y, w, h, bh, bw, fill, joint) =>
  box(x, y, w, h, fill, 0) + p(times(Math.floor(h / bh), (r) => `M${n(x)} ${n(y + r * bh)}h${n(w)}` + times(Math.ceil(w / bw) + 1, (c) => { const q = x + c * bw + (r % 2) * bw * 0.5; return q > x && q < x + w ? `M${n(q)} ${n(y + r * bh)}v${n(bh)}` : '' })), 'none', bh * 0.13, joint)
export const svg = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd">${body}</svg>\n`
/** 9번 사진의 펜던트 조명 */
export const pendant = (x, y, s, up) =>
  line([[x, y - up], [x, y]], 1.2) + g(rod('M-6 0L-8 44M6 0L8 44M0 0V44', 1, C.woodDark, 0.3) + box(-7.5, -4, 15, 5, C.woodDark) + box(-9, 43, 18, 6, C.woodDark) + p('M-9 49Q-9 70-24 88Q-22 95 0 95.500Q22 95 24 88Q9 70 9 49Z', '#ffd75e', 1.3) + p('M-24 88Q0 95 24 88', 'none', 1) + p('M-4 52Q-5 72-12 86', 'none', 2.4, '#fff3b8'), `transform="translate(${x} ${y}) scale(${s})"`)
