import type { Work } from '../../content-schema.ts'
import { youtubeId } from './youtube.ts'

const files = import.meta.glob<string>('../../content/covers/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' })

/** 올린 표지 사진이 있으면 그 사진을, 없으면 유튜브 썸네일을 씁니다. 지하방의 벽 선반과 포트폴리오가 함께 씁니다. */
export const coverUrl = (work: Work, size: 'mq' | 'hq') =>
  (work.cover && files[`../../content/covers/${work.cover}`]) || `https://i.ytimg.com/vi/${youtubeId(work.url)}/${size}default.jpg`
