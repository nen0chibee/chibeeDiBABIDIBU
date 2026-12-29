// 배포 전에 테스트용 내용이 남아 있는지 확인합니다.
import { readdirSync, readFileSync } from 'node:fs'
import { checkCovers, parseContent, type Portfolio } from '../content-schema.ts'

const problems: string[] = []
for (const name of ['menu.yaml', 'portfolio.yaml', 'shop.yaml', 'open.yaml'] as const) {
  try {
    const data = parseContent(name, readFileSync(new URL(`../content/${name}`, import.meta.url), 'utf8'))
    if (name === 'portfolio.yaml') checkCovers(data as Portfolio, readdirSync(new URL('../content/covers/', import.meta.url)))
    if ('sample' in data && data.sample) problems.push(`content/${name}: 테스트용 내용이에요. 확정한 뒤 sample: false 로 고쳐 주세요.`)
  } catch (error) {
    problems.push((error as Error).message)
  }
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('배포할 수 있어요.')
