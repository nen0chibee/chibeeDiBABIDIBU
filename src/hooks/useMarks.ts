import { useState } from 'react'

const KEY = 'hide-marks'

/** CLICK/TOUCH 표시를 보일지 여부. 이 기기에서 고른 값을 기억하고, 저장이 막힌 브라우저에서는 새로고침 전까지만 유지합니다. */
export function useMarks(): [boolean, () => void] {
  const [shown, setShown] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== '1'
    } catch {
      return true
    }
  })
  const toggle = () => {
    setShown(!shown)
    try {
      if (shown) localStorage.setItem(KEY, '1')
      else localStorage.removeItem(KEY)
    } catch {
      // 저장하지 못해도 화면에는 반영됩니다.
    }
  }
  return [shown, toggle]
}
