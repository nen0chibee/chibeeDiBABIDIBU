import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fillTemplate, orderLines, orderTotal, pickOnly, toMan } from './order.ts'
import { fieldError } from './form.ts'

const items = [
  { id: 'guide', name: '커버곡 카피', unit: '곡', price: 30000, tracks: { base: 2, price: 5000 }, special: { name: 'Alice in Musicland', unit: '인', price: 30000, note: '멤버별 트랙' } },
  { id: 'song', name: '오리지널곡', unit: '곡', price: 100000, tracks: { base: 2, price: 10000 }, double: '저작권 양도' },
  { id: 'mix', name: '믹스마스터링', unit: '인', price: 50000 },
]

test('toMan', () => {
  assert.equal(toMan(30000), '3.0')
  assert.equal(toMan(5000), '0.5')
  assert.equal(toMan(12500), '1.25')
  assert.equal(toMan(0), '0.0')
})

test('orderTotal / orderLines', () => {
  const guide = { guide: { quantity: 2, tracks: 3 } }
  const mix = { mix: { quantity: 3 } }
  assert.equal(orderTotal(items, guide), 70000)
  assert.equal(orderTotal(items, mix), 150000)
  assert.equal(orderTotal(items, { ...guide, ...mix }), 220000)
  assert.equal(orderLines(items, guide), '- 커버곡 카피 2곡, 곡당 3트랙 (트랙 추가 2): 70,000원')
  assert.equal(orderLines(items, {}), '')
})

test('기본 트랙 이하와 저작권 양도', () => {
  assert.equal(orderTotal(items, { guide: { quantity: 1 } }), 30000)
  assert.equal(orderTotal(items, { guide: { quantity: 1, tracks: 1 } }), 30000)
  const song = { song: { quantity: 1, tracks: 4, double: true } }
  assert.equal(orderTotal(items, song), 240000)
  assert.equal(orderLines(items, song), '- 오리지널곡 1곡, 곡당 4트랙 (트랙 추가 2), 저작권 양도: 240,000원')
  assert.equal(orderTotal(items, { guide: { quantity: 1, double: true } }), 30000)
})

test('특정 곡은 인원수로 계산하고, 하나만 고르는 묶음은 바꿔 끼운다', () => {
  const alice = { guide: { quantity: 4, tracks: 9, special: true } }
  assert.equal(orderTotal(items, alice), 120000)
  assert.equal(orderLines(items, alice), '- 커버곡 카피 (Alice in Musicland) 4인, 멤버별 트랙: 120,000원')
  const next = pickOnly({ ...alice, mix: { quantity: 1 } }, ['guide', 'song'], 'song', { quantity: 1 })
  assert.deepEqual(Object.keys(next).sort(), ['mix', 'song'])
})

test('over: 정해진 인원까지는 기본 가격, 넘으면 1명당 추가', () => {
  const mix = [{ id: 'm', name: '믹스마스터링', unit: '인', price: 50000, over: { upTo: 2, price: 20000 } }]
  for (const [quantity, won] of [[1, 50000], [2, 50000], [3, 70000], [5, 110000]]) assert.equal(orderTotal(mix, { m: { quantity } }), won)
  assert.equal(orderTotal(mix, { m: { quantity: 0 } }), 0)
  assert.equal(orderLines(mix, { m: { quantity: 3 } }), '- 믹스마스터링 3인 (추가 1인): 70,000원')
})

test('fillTemplate', () => {
  assert.equal(fillTemplate('a: {{ 연락처 }} / {{링크}}', { 연락처: '', 링크: 'x' }), 'a: - / x')
  assert.equal(fillTemplate('{{a}} {{연락처}}', { a: '{{연락처}} $&', 연락처: 'y' }), '{{연락처}} $& y')
  assert.equal(fillTemplate('{{constructor}}', {}), '-')
})

test('fieldError', () => {
  const field = { label: '참여 인원', type: 'number' as const, required: true }
  assert.equal(fieldError(field, '  '), '참여 인원: 꼭 적어 주세요')
  assert.equal(fieldError(field, '4'), null)
  for (const bad of ['0', '100', '1.5', '-1', '세명']) assert.ok(fieldError(field, bad), bad)
})
