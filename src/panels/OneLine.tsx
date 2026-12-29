import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

/**
 * 한 줄 제목. 넘치면 마우스를 올리거나 골랐을 때 오른쪽 끝까지 넘겨 보여 준 다음 돌아옵니다.
 * 언제 움직일지는 panels.css의 .one-line 규칙이 정합니다.
 */
export function OneLine({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const [extra, setExtra] = useState(0)

  useLayoutEffect(() => {
    const outer = box.current
    const inner = line.current
    if (!outer || !inner) return
    const measure = () => setExtra(Math.max(0, inner.offsetWidth - outer.clientWidth))
    const watch = new ResizeObserver(measure)
    watch.observe(outer)
    watch.observe(inner)
    return () => watch.disconnect()
  }, [])

  return (
    <span ref={box} className={`one-line${extra ? ' long' : ''}`} style={{ '--extra': `${-extra}px`, '--time': `${4 + extra / 25}s` } as CSSProperties}>
      <span ref={line}>{text}</span>
    </span>
  )
}
