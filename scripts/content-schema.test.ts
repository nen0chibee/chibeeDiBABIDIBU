import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { checkCovers, parseContent, type ContentFile } from '../content-schema.ts'

const read = (name: ContentFile) => readFileSync(new URL(`../content/${name}`, import.meta.url), 'utf8')
const broken = (name: ContentFile, from: string | RegExp, to: string) => {
  const source = read(name)
  const changed = source.replace(from, to)
  assert.notEqual(changed, source)
  return () => parseContent(name, changed)
}

test('실제 내용 파일이 통과한다', () => {
  for (const name of ['menu.yaml', 'portfolio.yaml', 'shop.yaml', 'open.yaml'] as const) assert.ok(parseContent(name, read(name)))
})

test('잘못된 내용은 파일명과 위치를 알려 준다', () => {
  assert.throws(broken('menu.yaml', 'price: 30000', 'price: 30,000'), /menu\.yaml[\s\S]*sections\[0\]\.items\[0\]\.price/)
  assert.throws(broken('menu.yaml', 'price: 30000', 'price: 3만원'), /숫자만/)
  assert.throws(broken('menu.yaml', 'id: editing-only', 'id: mix-master'), /sections\[1\]\.items\[1\]\.id/)
  assert.throws(broken('shop.yaml', '{{연락처}}', '{{닉네임}}'), /shop\.yaml[\s\S]*template/)
  assert.throws(broken('shop.yaml', 'discordId:', 'discordID:'), /shop\.yaml/)
  assert.throws(broken('portfolio.yaml', /url: \S+/, 'url: https://example.com'), /works\[0\]\.url/)
  assert.throws(broken('menu.yaml', 'sections:', 'sections: ['), /번째 줄/)
  assert.throws(broken('open.yaml', /^status: .*$/m, 'status: 쉬는 중'), /open\.yaml[\s\S]*열림 또는 마감/)
  assert.doesNotThrow(broken('open.yaml', /^status: .*$/m, 'status:  마감'))
})

test('LP 표지 사진은 파일 이름만 받고, 없는 사진이면 알려 준다', () => {
  const withCover = (cover: string) => broken('portfolio.yaml', /    roles: \[에디팅\]\r?\n/, `    roles: [에디팅]\n    cover: ${cover}\n`)
  assert.throws(withCover('../a.jpg'), /cover/)
  assert.throws(withCover('a.gif'), /cover/)
  const portfolio = withCover('a.jpg')()
  assert.throws(() => checkCovers(portfolio as never, []), /covers\/a\.jpg/)
  assert.doesNotThrow(() => checkCovers(portfolio as never, ['a.jpg']))
})
