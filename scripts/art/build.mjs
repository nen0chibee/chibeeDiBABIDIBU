import { writeFileSync } from 'node:fs'
import { room, chairs, front } from './room.mjs'
import { deskTop, deskFloor } from './desk.mjs'
import { cellar, barTop, barMic, barFloor } from './bar.mjs'
import { stairsWide, stairsTall } from './stairs.mjs'
import * as f from './facade.mjs'
const out = new URL('../../src/assets/', import.meta.url)
for (const [name, body] of Object.entries({ room: room(), 'room-chairs': chairs(), 'room-front': front(), 'desk-top': deskTop(), 'desk-floor': deskFloor(), facade: f.facade(), 'door-leaf': f.leaf(), 'stairs-wide': stairsWide(), 'stairs-tall': stairsTall(), cellar: cellar(), 'bar-top': barTop(), 'bar-mic': barMic(), 'bar-floor': barFloor(), 'gilt-frame': f.giltFrame() })) {
  writeFileSync(new URL(name + '.svg', out), body)
  console.log(name, Math.round(body.length / 1024) + 'KB')
}
