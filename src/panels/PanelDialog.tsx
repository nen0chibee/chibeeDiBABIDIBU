import { useEffect, useRef, type ReactNode } from 'react'
import type { PanelName } from '../hooks/usePanel.ts'

type Props = { name: PanelName; title: string; closeOnBackdrop: boolean; onClose: () => void; children: ReactNode }

export function PanelDialog({ name, title, closeOnBackdrop, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const downOnBackdrop = useRef(false)

  useEffect(() => {
    const node = dialog.current!
    const opener = document.activeElement as HTMLElement | SVGElement | null
    node.showModal()
    return () => {
      node.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  // 메뉴판에서 편지로 바뀌면 누른 버튼이 사라지므로 초점을 닫기 버튼에 둡니다.
  useEffect(() => closeButton.current?.focus(), [name])

  return (
    <dialog
      ref={dialog}
      className={`panel panel-${name}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClose={() => {
        if (!dialog.current?.open) onClose()
      }}
      onPointerDown={(e) => (downOnBackdrop.current = e.target === e.currentTarget)}
      onClick={(e) => {
        if (closeOnBackdrop && downOnBackdrop.current && e.target === e.currentTarget) onClose()
      }}
    >
      <div className="panel-frame">
        <button ref={closeButton} type="button" className="panel-close" aria-label="닫기" onClick={onClose}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <div className="panel-scroll" key={name}>
          {children}
        </div>
      </div>
    </dialog>
  )
}
