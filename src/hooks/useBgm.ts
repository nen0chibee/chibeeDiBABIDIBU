import { useEffect, useRef } from 'react'

/** 배경음악. wanted인 동안 반복 재생하고, 화면을 벗어나면 멈춥니다. */
export function useBgm(wanted: boolean) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const get = () => {
    if (!audio.current) {
      audio.current = new Audio(`${import.meta.env.BASE_URL}audio/bgm.mp3`)
      audio.current.loop = true
      audio.current.volume = 0.35
    }
    return audio.current
  }
  // 휴대폰은 누르는 순간에 시작해야 소리를 허락하므로, 문을 누를 때 직접 부를 수 있게 합니다.
  const start = () => void get().play().catch(() => {})

  useEffect(() => {
    const sync = () => {
      if (wanted && !document.hidden) start()
      else audio.current?.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [wanted]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => audio.current?.pause(), [])
  return start
}
