import { useEffect, useRef, useState } from 'react'
import { play, wakeAudio, type Sound } from '../lib/sound.ts'

const KEY = 'mute'

/** 소리를 켤지 여부(이 기기에 기억)와, 켜져 있을 때만 효과음을 내는 함수 */
export function useSound(): [boolean, () => void, (name: Sound) => void] {
  const [on, setOn] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== '1'
    } catch {
      return true
    }
  })
  const current = useRef(on)
  current.current = on

  useEffect(() => {
    addEventListener('pointerdown', wakeAudio, true)
    addEventListener('keydown', wakeAudio, true)
    return () => {
      removeEventListener('pointerdown', wakeAudio, true)
      removeEventListener('keydown', wakeAudio, true)
    }
  }, [])

  const toggle = () => {
    setOn(!on)
    try {
      if (on) localStorage.setItem(KEY, '1')
      else localStorage.removeItem(KEY)
    } catch {
      // 저장하지 못해도 화면에는 반영됩니다.
    }
  }
  const [sfx] = useState(() => (name: Sound) => current.current && play(name))
  return [on, toggle, sfx]
}
