const HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com']
const ID = /^[\w-]{11}$/

export function youtubeId(url: string): string | null {
  let parsed: URL
  try {
    parsed = new URL(url.trim())
  } catch {
    return null
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null

  const [first, second] = parsed.pathname.split('/').filter(Boolean)
  let id: string | null | undefined = null
  if (parsed.hostname === 'youtu.be') id = first
  else if (HOSTS.includes(parsed.hostname)) {
    if (first === 'watch') id = parsed.searchParams.get('v')
    else if (first === 'shorts' || first === 'embed' || first === 'live') id = second
  }
  return id && ID.test(id) ? id : null
}
