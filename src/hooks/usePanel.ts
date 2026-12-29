import { useEffect, useRef, useState } from 'react'

export type PanelName = 'menu' | 'portfolio' | 'order'
/** 지금 시선이 머무는 곳: 카페 안, 책상 위, 지하 LP방, LP바의 DJ 책상 */
export type Place = 'room' | 'desk' | 'cellar' | 'bar'

type View = { at: Place; panel: PanelName | null }

const start: View = { at: 'room', panel: null }
const TRAVEL = 1150

const letter: View = { at: 'desk', panel: 'order' }
/** 편지까지 걸어가는 길: 지금 있는 곳 다음에 들르는 곳과, 그곳에 닿을 때까지의 시간(ms) */
const wayToDesk: Partial<Record<Place, [Place, number]>> = { bar: ['cellar', 1000], cellar: ['room', 1000], room: ['desk', 1000] }
/** 책상에서 편지를 집어 드는 시간(ms) */
const GRAB = 700

/** 뒤로 가기를 누르면 사이트를 떠나지 않고 패널, 책상이나 지하 순서로 한 단계씩 돌아옵니다. URL은 바꾸지 않습니다. */
export function usePanel() {
  const [view, setView] = useState<View>(start)
  const [arrived, setArrived] = useState<Place>('room')
  const [walking, setWalking] = useState(false)
  const closing = useRef(false)
  const leavingPanel = useRef(false)
  const walk = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    history.replaceState(start, '')
    const onPop = (e: PopStateEvent) => {
      closing.current = false
      if (leavingPanel.current) {
        // 편지로 가는 중. 지하의 기록을 책상으로 바꾸므로, 편지를 닫으면 책상이 남고 그다음은 카페입니다.
        leavingPanel.current = false
        history.replaceState({ at: 'desk', panel: null }, '')
        history.pushState(letter, '')
        return
      }
      clearTimeout(walk.current)
      setWalking(false)
      setView({ at: e.state?.at ?? 'room', panel: e.state?.panel ?? null })
    }
    addEventListener('popstate', onPop)
    return () => {
      removeEventListener('popstate', onPop)
      clearTimeout(walk.current)
    }
  }, [])

  // 시선이 도착한 뒤에 패널을 띄웁니다.
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => setArrived(view.at), still ? 200 : TRAVEL)
    return () => clearTimeout(timer)
  }, [view.at])

  const busy = () => walking || closing.current || leavingPanel.current
  const push = (next: View) => {
    history.pushState(next, '')
    setView(next)
  }
  const open = (panel: PanelName) => {
    if (busy()) return
    if (panel === 'order') write()
    else push({ ...view, panel })
  }
  const go = (at: Place, panel: PanelName | null = null) => {
    if (!busy() && view.at === (at === 'bar' ? 'cellar' : 'room')) push({ at, panel })
  }
  /** 어디에 있든 책상의 편지까지 걸어가 집어 든 다음 편지를 펼칩니다. */
  const write = () => {
    if (view.at !== 'desk') {
      leavingPanel.current = true
      history.back()
    } else if (view.panel) history.replaceState(letter, '')
    else history.pushState(letter, '')

    setWalking(true)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = (at: Place) => {
      const next = wayToDesk[at]
      if (!next || still) {
        setView(letter)
        walk.current = setTimeout(() => setWalking(false), still ? 200 : GRAB)
        return
      }
      setView({ at: next[0], panel: null })
      walk.current = setTimeout(() => step(next[0]), next[1])
    }
    step(view.at)
  }
  const close = () => {
    if ((!view.panel && view.at === 'room') || busy()) return
    closing.current = true
    history.back()
  }
  return { at: view.at, panel: arrived === view.at && !walking ? view.panel : null, walking, holding: view.panel === 'order', open, go, close }
}
