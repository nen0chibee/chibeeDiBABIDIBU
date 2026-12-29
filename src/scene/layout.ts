export type Layout = 'landscape' | 'portrait'

/** 중심과 너비 */
export type Spot = { x: number; y: number; w: number }

type Plate = { x: number; y: number; size: number }

type RoomPlan = {
  view: [number, number]
  /** 그림(참고 7번 사진 좌표 711×505)을 화면에 놓는 배율과 위치 */
  art: { scale: number; x: number; y: number }
  /**
   * 지하로 내려가는 계단. 그림은 scripts/art/stairs.mjs가 눈높이와 소실점을 계산해 그리므로
   * 자리를 옮기려면 그쪽의 값도 함께 바꿔야 합니다. focus는 내려갈 때 다가가는 점입니다.
   */
  stairs: { image: { x: number; y: number; w: number; h: number }; sign: [number, number, number]; box: { x: number; y: number; w: number; h: number }; area: string; focus: [number, number] }
  plates: { desk: Plate; stairs: Plate }
  marks: { desk: [number, number]; stairs: [number, number]; scale: number }
}

export const rooms: Record<Layout, RoomPlan> = {
  landscape: {
    view: [1200, 760],
    art: { scale: 1.505, x: 65, y: 0 },
    stairs: { image: { x: 600, y: 180, w: 640, h: 580 }, sign: [825, 350, 1.2], box: { x: 652, y: 262, w: 540, h: 476 }, area: 'M655 288H996V310H974V455L1148 512V482H1182V738H722L676 590V310H655Z', focus: [900, 650] },
    plates: { desk: { x: 366, y: 618, size: 28 }, stairs: { x: 953, y: 727, size: 28 } },
    marks: { desk: [366, 446], stairs: [825, 500], scale: 0.27 },
  },
  portrait: {
    view: [720, 1200],
    art: { scale: 2.376, x: -213, y: 0 },
    stairs: { image: { x: 400, y: 420, w: 400, h: 600 }, sign: [611, 550, 0.92], box: { x: 494, y: 472, w: 224, h: 462 }, area: 'M526 490H718V512H700V934H494L530 740V512H526Z', focus: [610, 850] },
    plates: { desk: { x: 262, y: 966, size: 36 }, stairs: { x: 606, y: 968, size: 32 } },
    marks: { desk: [262, 690], stairs: [611, 694], scale: 0.3 },
  },
}

/** 지하방. (x, y)는 LP바 왼쪽 끝이 벽 아래 선에 닿는 곳 */
export const cellars: Record<Layout, { view: [number, number]; x: number; y: number; scale: number }> = {
  landscape: { view: [1200, 760], x: 540, y: 590, scale: 1.1 },
  portrait: { view: [720, 1200], x: 310, y: 770, scale: 1.05 },
}

/** 사진 좌표에서 식탁 상판: 중심 (200, 345), 반지름 110×44 */
export const table = { x: 200, y: 345, rx: 110, ry: 44 }

export function tableInRoom(layout: Layout): Spot {
  const { scale, x, y } = rooms[layout].art
  return { x: x + table.x * scale, y: y + table.y * scale, w: table.rx * 2 * scale }
}

/** 지하방 낮은 장의 윗면: 중심, 1600×800 그림의 너비(상판 1240이 290에 맞음), 눕힌 세로 배율 */
export const counter = { x: 170, y: -138, w: 374, flat: 0.08 }

export function counterInCellar(layout: Layout): Spot {
  const { x, y, scale } = cellars[layout]
  return { x: x + counter.x * scale, y: y + counter.y * scale, w: counter.w * scale }
}
