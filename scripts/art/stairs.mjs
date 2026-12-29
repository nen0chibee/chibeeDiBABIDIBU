// 카페 바닥에서 지하로 내려가는 계단. 테트낭 성의 지하 계단 사진(벽돌 디딤판, 손잡이, 난간 기둥)을 본뜨고
// 카페의 눈높이(1.62m)와 소실점에 맞춰 놓습니다. 왼쪽이 입구이고 오른쪽 아래로 내려갑니다.
import { C, p, poly, box, line, oval, rod, g, times, svg } from './pen.mjs'
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
const EYE = 1.62

/** vx, hy: 소실점과 눈높이, f: 초점 거리, x0~x1: 구멍의 좌우(m), far~near: 구멍의 앞뒤가 화면에서 놓이는 y, run, rise: 디딤판 깊이와 한 단의 높이(m) */
export function stairwell({ vb, vx, hy, f, x0, x1, far, near, run, rise }) {
  const zf = (f * EYE) / (far - hy), zn = (f * EYE) / (near - hy)
  // 바닥에서 d만큼 아래(음수면 위)
  const at = (x, d, z) => [vx + (f * x) / z, hy + (f * (EYE + d)) / z]
  const px = (z) => f / z
  const mouth = [at(x0, 0, zf), at(x1, 0, zf), at(x1, 0, zn), at(x0, 0, zn)]
  const b = 0.09
  let s = poly([at(x0 - b, 0, zf + b * 2), at(x1 + b, 0, zf + b * 2), at(x1 + b, 0, zn - b), at(x0 - b, 0, zn - b)], C.wood, 2)
  // 구멍 안
  let pit = poly(mouth, '#4a2610', 0)
  const wall = (pts, fill) => (pit += poly(pts, fill, 1.6))
  // 뒤쪽 벽돌 벽과 오른쪽 끝 벽
  wall([at(x0, 0, zf), at(x1, 0, zf), at(x1, 3, zf), at(x0, 3, zf)], '#d08336')
  pit += times(12, (r) => line([at(x0, r * 0.1, zf), at(x1, r * 0.1, zf)], 1.1, '#eab06a') + times(9, (c) => { const x = x0 + (c + (r % 2) / 2) * 0.22; return x > x1 ? '' : line([at(x, r * 0.1, zf), at(x, r * 0.1 + 0.1, zf)], 1.1, '#eab06a') }))
  // 오른쪽 끝: 카페 바닥판 밑으로 이어지는 지하 통로
  wall([at(x1, 0, zf), at(x1, 0, zn), at(x1, 3, zn), at(x1, 3, zf)], '#5a2c10')
  pit += poly([at(x1, 0.3, zf - 0.25), at(x1, 0.3, zn), at(x1, 3, zn), at(x1, 3, zf - 0.25)], '#8a4a1c', 0) + poly([at(x1, 0, zf), at(x1, 0, zn), at(x1, 0.26, zn), at(x1, 0.26, zf)], '#c9782f', 1.4) + line([at(x1, 0.2, zf), at(x1, 0.2, zn)], 1.2, '#f0b46c')
  // 낮은 단부터 높은 단으로 덮어 그려 앞단이 뒷단을 가리게 한다
  const steps = Math.ceil((x1 - x0) / run)
  for (let i = steps - 1; i >= 0; i--) {
    const a = x0 + i * run, e = Math.min(a + run, x1), d = rise * (i + 1), dark = Math.min(0.66, i * 0.13)
    if (e < 0) pit += poly([at(e, d, zf), at(e, d, zn), at(e, d + rise, zn), at(e, d + rise, zf)], mix('#e8953c', '#5a2c10', dark), 1.4)
    pit += poly([at(a, d, zf), at(e, d, zf), at(e, d, zn), at(a, d, zn)], mix('#ffdf9e', '#7d421a', dark), 1.6)
    // 디딤판 끝의 밝은 테와 벽돌 줄눈
    pit += poly([at(e - 0.05, d, zf), at(e, d, zf), at(e, d, zn), at(e - 0.05, d, zn)], mix('#fffbe8', '#b8712f', dark), 1.2)
    pit += times(7, (k) => { const z = zf + ((zn - zf) * (k + 1)) / 8; return line([at(a, d, z), at(e - 0.05, d, z)], 1, mix('#e9a552', '#5f3113', dark)) })
  }
  // 입구 쪽 첫 단이 바닥에서 꺾여 내려가는 면
  if (x0 < 0) pit += poly([at(x0, 0, zf), at(x0, 0, zn), at(x0, rise, zn), at(x0, rise, zf)], '#e8953c', 1.4)
  const d = (pts) => 'M' + pts.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')
  // 뒤쪽 벽을 따라 오른쪽 아래로 내려가는 손잡이
  const along = (q) => at(x0 + q, -0.75 + (rise / run) * q, zf - 0.05)
  const grip = (from, to) => rod(d([along(from), along(to)]), 6, C.gold, 1.4)
  const end = x1 - x0 - 0.18
  // 벽에 박은 받침과 끝의 둥근 마감
  const hold = (q) => { const [x, y] = along(q); return p(`M${x.toFixed(1)} ${y.toFixed(1)}v12h7`, 'none', 3, C.woodDark) }
  const sink = (0.75 * run) / rise
  s += `<clipPath id="m"><path d="${d(mouth)}Z"/></clipPath>` + g(pit + (sink < end ? hold(sink + 0.12) + hold(end - 0.1) + grip(sink, end) + oval(...along(end), 6, 6, C.gold, 1.4) : ''), 'clip-path="url(#m)"') + poly(mouth, 'none', 2)
  s += line([mouth[3], mouth[2]], 3, '#ffc27a')
  const post = (x, z, h) => {
    const w = px(z) * 0.05, a = at(x, 0, z), t = at(x, -h, z)
    return box(a[0] - w * 1.4, a[1] - w * 1.6, w * 2.8, w * 2, C.woodDark, 1.4) + box(t[0] - w, t[1], w * 2, a[1] - t[1] - w, C.wood, 1.6) + line([[t[0] - w * 0.4, t[1] + 6], [t[0] - w * 0.4, a[1] - w * 2]], 1.6, '#eb9a4c') + box(t[0] - w * 1.4, t[1] - w * 0.5, w * 2.8, w * 0.9, C.woodDark, 1.4) + oval(t[0], t[1] - w * 1.4, w * 1.05, w * 1.05, C.yellow, 1.6)
  }
  // 두 점 사이의 난간
  const rail = ([xa, za], [xb, zb], k) => {
    const on = (t, h) => at(xa + (xb - xa) * t, -h, za + (zb - za) * t)
    return times(k - 1, (i) => { const t = (i + 1) / k; return rod(d([on(t, 0.06), on(t, 0.84)]), px(za + (zb - za) * t) * 0.018, C.wood, 0.9) }) + rod(d([on(0, 0.08), on(1, 0.08)]), 3, C.wood, 1) + rod(d([on(0, 0.86), on(1, 0.86)]), 7, C.wood, 1.2) + line([on(0, 0.875), on(1, 0.875)], 1.6, '#ffb972')
  }
  const H = 2.05
  // 간판을 건 문틀: 구멍의 뒤쪽 두 모서리
  const u = px(zf), L = at(x0, -H, zf), R = at(x1, -H, zf), top = L[1]
  s += post(x0, zf, H) + post(x1, zf, H)
  s += rod(`M${L[0] - 0.2 * u} ${top + 0.1 * u}H${R[0] + 0.2 * u}`, 0.07 * u, C.woodDark, 1.4)
  s += [L[0] + 0.2 * u, R[0] - 0.2 * u].map((x) => line([[x, top + 0.12 * u], [x, top + 0.26 * u]], 3, C.woodDark)).join('')
  s += box(L[0] + 0.1 * u, top + 0.25 * u, R[0] - L[0] - 0.2 * u, 0.29 * u, C.orange, 2) + box(L[0] + 0.13 * u, top + 0.28 * u, R[0] - L[0] - 0.26 * u, 0.23 * u, 'none', 1.2, '#ffe08a')
  // 내려가는 계단과 화살표를 새긴 작은 판
  const cx = (L[0] + R[0]) / 2, cy = top + 0.7 * u, q = u * 0.1
  s += line([[cx, top + 0.54 * u], [cx, cy - q]], 2, C.woodDark) + box(cx - 2.6 * q, cy - q, 5.2 * q, 2.1 * q, C.cream, 1.8) + p(`M${cx - 2 * q} ${cy - 0.5 * q}h${0.7 * q}v${0.4 * q}h${0.7 * q}v${0.4 * q}h${0.7 * q}v${0.4 * q}h${0.6 * q}`, 'none', 2.6, C.rust) + p(`M${cx + 1.6 * q} ${cy - 0.6 * q}v${1.2 * q}m${-0.45 * q} ${-0.45 * q}l${0.45 * q} ${0.45 * q}l${0.45 * q} ${-0.45 * q}`, 'none', 2.6, C.rust)
  for (const x of [L[0] - 0.13 * u, R[0] + 0.13 * u]) s += line([[x, top + 0.12 * u], [x, top + 0.34 * u]], 2, C.woodDark) + p(`M${x - 0.055 * u} ${top + 0.4 * u}h${0.11 * u}l${0.03 * u} ${0.2 * u}h${-0.17 * u}Z`, '#ffe79a', 1.6) + p(`M${x - 0.08 * u} ${top + 0.4 * u}h${0.16 * u}l${-0.08 * u} ${-0.08 * u}Z`, C.woodDark, 1.2)
  s += rail([x0, zf], [x1, zf], 11) + grip(0, Math.min(sink, end)) + oval(...along(0), 6, 6, C.gold, 1.4) + (sink < end ? '' : oval(...along(end), 6, 6, C.gold, 1.4)) + rail([x1, zf], [x1, zn], 8)
  // 앞쪽은 계단이 가리지 않게 비워 두고 오른쪽 모서리에만 기둥을 세운다
  s += post(x1, zn, 0.92)
  return svg(vb, s)
}
// src/scene/layout.ts의 stairs와 짝을 이룹니다.
export const stairsWide = () => stairwell({ vb: [600, 180, 640, 580], vx: 599, hy: 346, f: 1100, x0: 0.6, x1: 2.4, far: 590, near: 728, run: 0.3, rise: 0.15 })
export const stairsTall = () => stairwell({ vb: [400, 420, 400, 600], vx: 630, hy: 546, f: 1737, x0: -0.7, x1: 0.42, far: 760, near: 930, run: 0.225, rise: 0.19 })
