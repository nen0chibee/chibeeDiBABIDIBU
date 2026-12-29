import { useEffect, useRef } from 'react'

const VIDEO = 'Xca6VnSrDJo'

/** 배경음악. 유튜브 규칙에 따라 플레이어를 화면에 보이게 둡니다. paused이면 잠시 멈춥니다. */
export function Bgm({ paused }: { paused: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const send = (func: string, args: unknown[] = []) => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), 'https://www.youtube-nocookie.com')
  const sync = () => {
    send('setVolume', [35])
    send(paused ? 'pauseVideo' : 'playVideo')
  }
  useEffect(() => void send(paused ? 'pauseVideo' : 'playVideo'), [paused])
  return (
    <iframe
      ref={frame}
      className="bgm"
      title="배경음악"
      src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&loop=1&playlist=${VIDEO}&playsinline=1&enablejsapi=1`}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => setTimeout(sync, 800)}
    />
  )
}
