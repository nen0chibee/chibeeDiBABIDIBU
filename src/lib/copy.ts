export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithTextarea(text)
  }
}

/** http 주소 등 clipboard API를 쓸 수 없는 곳을 위한 방법. 모달 바깥은 선택할 수 없어 dialog 안에 넣습니다. */
function copyWithTextarea(text: string): boolean {
  const previous = document.activeElement as HTMLElement | null
  const host = document.querySelector('dialog[open]') ?? document.body
  const area = document.createElement('textarea')
  area.value = text
  area.readOnly = true
  area.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
  host.append(area)
  area.select()
  area.setSelectionRange(0, text.length)
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  previous?.focus({ preventScroll: true })
  return ok
}
