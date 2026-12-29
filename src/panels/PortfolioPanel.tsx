import { useState } from 'react'
import type { Work } from '../../content-schema.ts'
import { portfolio } from '../content.ts'
import { coverUrl } from '../lib/cover.ts'
import { youtubeId } from '../lib/youtube.ts'
import { OneLine } from './OneLine.tsx'

function Picture({ work, size }: { work: Work; size: 'mq' | 'hq' }) {
  const [broken, setBroken] = useState(false)
  if (!broken) return <img src={coverUrl(work, size)} alt="" onError={() => setBroken(true)} />
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="160" height="90" fill="var(--butter)" />
      <path d="M70 62V28l30-6v34" fill="none" stroke="var(--orange-ink)" strokeWidth="5" />
      <circle cx="63" cy="62" r="9" fill="var(--orange-ink)" />
      <circle cx="93" cy="56" r="9" fill="var(--orange-ink)" />
    </svg>
  )
}

/** 왼쪽: 고른 LP의 미리보기와 설명 */
function NowPlaying({ work }: { work: Work }) {
  const [playing, setPlaying] = useState(false)
  return (
    <>
      <div className="work-media">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId(work.url)}?autoplay=1&playsinline=1`}
            title={work.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="thumb" onClick={() => setPlaying(true)} aria-label={`${work.title} 재생`}>
            <Picture work={work} size="hq" />
            <svg className="play" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" />
              <path d="M25 19v26l22-13z" />
            </svg>
          </button>
        )}
      </div>
      <h3 aria-live="polite">
        <OneLine text={work.title} />
      </h3>
      <ul className="tags">
        {work.roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
      {work.description && <p className="liner-notes">{work.description}</p>}
      <a href={work.url} target="_blank" rel="noopener noreferrer">
        유튜브에서 보기
      </a>
    </>
  )
}

export function PortfolioPanel({ onOrder }: { onOrder: () => void }) {
  // 맨 위에 적은 작업이 대표작이에요. 나머지는 more 주소의 재생목록에서 듣습니다.
  const work = portfolio.works[0]
  return (
    <div className="lp-desk">
      <section className="lp-now" aria-label="미리보기">
        <h2>Now Playing</h2>
        <NowPlaying work={work} />
        <button type="button" className="button primary" onClick={onOrder}>
          편지로 주문하기
        </button>
      </section>
      <section className="lp-wall" aria-label="대표 LP">
        <p className="lp-intro">{portfolio.intro}</p>
        <ul className="lp-rack featured">
          <li>
            <div className="lp">
              <span className="lp-art">
                <span className="lp-disc" />
                <span className="lp-sleeve">
                  <Picture work={work} size="hq" />
                </span>
              </span>
              <span className="lp-title">
                <OneLine text={work.title} />
              </span>
            </div>
          </li>
        </ul>
        {portfolio.more && (
          <a className="button lp-more" href={portfolio.more} target="_blank" rel="noopener noreferrer">
            더 많은 음원 보기
          </a>
        )}
      </section>
    </div>
  )
}
