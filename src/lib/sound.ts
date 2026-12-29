/** 효과음은 음원 파일 없이 그 자리에서 만들어 냅니다. */
let ctx: AudioContext | undefined

// 음원 파일은 첫 누름에 바로 낼 수 있도록 페이지가 열리면 받아 둡니다.
const clips: Partial<Record<'door' | 'steps', AudioBuffer>> = {}
for (const name of ['door', 'steps'] as const) {
  void fetch(`${import.meta.env.BASE_URL}audio/${name}.mp3`)
    .then((res) => res.arrayBuffer())
    .then((data) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(data))
    .then((buffer) => (clips[name] = buffer))
    .catch(() => {})
}

/** 음원마다의 크기. 1이 파일 그대로입니다. */
const volume = { door: 0.25, steps: 0.6 }

/** 받아 둔 음원이 있으면 틀고 true */
function clip(name: 'door' | 'steps') {
  const buffer = clips[name]
  if (!buffer) return false
  const source = ctx!.createBufferSource()
  source.buffer = buffer
  const gain = ctx!.createGain()
  gain.gain.value = volume[name]
  gain.connect(ctx!.destination)
  source.connect(gain)
  source.start()
  return true
}

/** 브라우저는 누르기 전에는 소리를 막으므로, 첫 누름에서 불러 줍니다. */
export function wakeAudio() {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
}

function fade(at: number, peak: number, length: number) {
  const gain = ctx!.createGain()
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  gain.connect(ctx!.destination)
  return gain
}

function tone(freq: number, delay: number, length: number, peak: number, type: OscillatorType = 'sine') {
  const at = ctx!.currentTime + delay
  const osc = ctx!.createOscillator()
  osc.type = type
  osc.frequency.value = freq
  osc.connect(fade(at, peak, length))
  osc.start(at)
  osc.stop(at + length)
}

function noise(delay: number, length: number, peak: number, freq: number) {
  const at = ctx!.currentTime + delay
  const buffer = ctx!.createBuffer(1, Math.ceil(ctx!.sampleRate * length), ctx!.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const source = ctx!.createBufferSource()
  source.buffer = buffer
  const filter = ctx!.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  source.connect(filter)
  filter.connect(fade(at, peak, length))
  source.start(at)
}

/** 문에 달린 종: 배음을 섞은 두 번의 울림 */
const ring = (freq: number, delay: number) => {
  tone(freq, delay, 0.9, 0.12)
  tone(freq * 2.76, delay, 0.35, 0.04)
}

const sounds = {
  door: () => {
    if (!clip('door')) [1568, 2093, 1760, 2349].forEach((f, i) => ring(f, i * 0.11))
  },
  leave: () => [2093, 1568].forEach((f, i) => ring(f, i * 0.14)),
  steps: () => {
    if (!clip('steps')) [0, 0.26, 0.52, 0.78].forEach((d) => noise(d, 0.12, 0.5, 180))
  },
  wood: () => tone(220, 0, 0.14, 0.2, 'triangle'),
  paper: () => [0, 0.09].forEach((d) => noise(d, 0.16, 0.18, 3200)),
  vinyl: () => {
    tone(90, 0, 0.25, 0.25, 'triangle')
    for (let i = 0; i < 9; i++) noise(0.08 + Math.random() * 0.6, 0.015, 0.25, 4500)
  },
  stamp: () => {
    tone(70, 0, 0.3, 0.45, 'triangle')
    noise(0, 0.08, 0.3, 500)
  },
  tick: () => tone(880, 0, 0.07, 0.08, 'triangle'),
}

export type Sound = keyof typeof sounds

export function play(name: Sound) {
  if (ctx?.state === 'running') sounds[name]()
}
