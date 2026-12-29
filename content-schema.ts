// content/*.yaml 의 규칙. Vite 플러그인, 배포 전 검사, 테스트가 함께 사용합니다.
import { parse, YAMLParseError } from 'yaml'
import * as z from 'zod'
import { youtubeId } from './src/lib/youtube.ts'

z.config(z.locales.ko())

export const AUTO_TOKENS = ['신청 내역', '예상 금액']

const text = z.string().trim().min(1, { error: '비워 둘 수 없어요' })
const price = z
  .number({ error: '가격은 쉼표나 "원" 없이 숫자만 적어 주세요' })
  .int({ error: '가격은 원 단위 정수로 적어 주세요' })
  .min(0, { error: '가격은 0 이상이어야 해요' })

const menuItem = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/, { error: 'id는 영어 소문자, 숫자, - 만 쓸 수 있어요' }),
  name: text,
  unit: text,
  price,
  note: z.string().optional(),
  tracks: z.strictObject({ base: z.number().int().min(1).max(99), price }).optional(),
  double: text.optional(),
  over: z.strictObject({ upTo: z.number().int().min(1).max(99), price }).optional(),
  special: z.strictObject({ name: text, unit: text, price, note: z.string().optional() }).optional(),
})

const menuSchema = z
  .strictObject({
    sample: z.boolean(),
    sections: z.array(z.strictObject({ title: text, pick: z.literal('one').optional(), items: z.array(menuItem).min(1) })).min(1),
  })
  .superRefine((menu, ctx) => {
    const seen = new Set<string>()
    menu.sections.forEach((section, s) =>
      section.items.forEach((item, i) => {
        if (seen.has(item.id)) {
          ctx.addIssue({ code: 'custom', path: ['sections', s, 'items', i, 'id'], message: `id "${item.id}"가 겹쳐요` })
        }
        seen.add(item.id)
      }),
    )
  })

const work = z.strictObject({
  title: text,
  url: z.string().refine((url) => youtubeId(url) !== null, { error: '유튜브 영상 주소가 아니에요' }),
  roles: z.array(text),
  description: z.string().optional(),
  cover: z.string().regex(/^[^/\\]+\.(jpe?g|png|webp)$/i, { error: '표지는 jpg, png, webp 사진의 파일 이름만 적어 주세요' }).optional(),
})

const portfolioSchema = z.strictObject({
  sample: z.boolean(),
  intro: z.string(),
  more: z.url({ protocol: /^https$/, error: 'more에는 https:// 로 시작하는 주소를 적어 주세요' }).optional(),
  works: z.array(work).min(1),
})

const field = z.strictObject({
  label: z.string().trim().min(1).regex(/^[^{}]+$/, { error: 'label에는 { } 를 쓸 수 없어요' }),
  type: z.enum(['text', 'textarea', 'number', 'select']),
  required: z.boolean(),
  placeholder: z.string().optional(),
  options: z.array(text).min(1).optional(),
})

const shopSchema = z
  .strictObject({
    sample: z.boolean(),
    name: text,
    letterTo: text,
    tagline: text,
    discordId: z.string().regex(/^[a-z0-9._]{2,32}$/, { error: '디스코드 ID 형식이 아니에요' }),
    notices: z.array(text),
    fields: z.array(field).min(1),
    template: text,
  })
  .superRefine((shop, ctx) => {
    const labels = new Set<string>()
    shop.fields.forEach((f, i) => {
      const issue = (key: string, message: string) => ctx.addIssue({ code: 'custom', path: ['fields', i, key], message })
      if (labels.has(f.label)) issue('label', `"${f.label}" 칸이 두 개예요`)
      if (AUTO_TOKENS.includes(f.label)) issue('label', `"${f.label}"은 자동으로 채워지는 이름이라 쓸 수 없어요`)
      if (f.type === 'select' && !f.options) issue('options', 'select 칸에는 options가 필요해요')
      if (f.type !== 'select' && f.options) issue('options', 'options는 select 칸에만 쓸 수 있어요')
      labels.add(f.label)
    })
    const tokens = [...shop.template.matchAll(/\{\{\s*([^{}]+?)\s*\}\}/g)].map((m) => m[1])
    for (const token of tokens) {
      if (!labels.has(token) && !AUTO_TOKENS.includes(token)) {
        ctx.addIssue({ code: 'custom', path: ['template'], message: `{{${token}}} 에 해당하는 입력칸이 없어요` })
      }
    }
    if (!tokens.includes('신청 내역')) {
      ctx.addIssue({ code: 'custom', path: ['template'], message: '{{신청 내역}} 이 꼭 있어야 해요' })
    }
  })

const openSchema = z.strictObject({
  status: z.enum(['열림', '마감'], { error: '열림 또는 마감 이라고 적어 주세요' }),
  closedMessage: text,
})

export type Menu = z.infer<typeof menuSchema>
export type MenuItem = z.infer<typeof menuItem>
export type Portfolio = z.infer<typeof portfolioSchema>
export type Work = z.infer<typeof work>
export type Shop = z.infer<typeof shopSchema>
export type Field = z.infer<typeof field>
export type Open = z.infer<typeof openSchema>

const schemas = { 'menu.yaml': menuSchema, 'portfolio.yaml': portfolioSchema, 'shop.yaml': shopSchema, 'open.yaml': openSchema }
export type ContentFile = keyof typeof schemas
type Content<F extends ContentFile> = z.infer<(typeof schemas)[F]>

const where = (path: PropertyKey[]) =>
  path.reduce<string>((out, key) => (typeof key === 'number' ? `${out}[${key}]` : out ? `${out}.${String(key)}` : String(key)), '') || '(파일 전체)'

export function parseContent<F extends ContentFile>(fileName: F, source: string): Content<F> {
  const header = `content/${fileName}에 고칠 곳이 있어요`
  let data: unknown
  try {
    data = parse(source)
  } catch (error) {
    if (!(error instanceof YAMLParseError)) throw error
    throw new Error(`${header}: ${error.linePos?.[0].line ?? '?'}번째 줄 근처의 형식이 잘못됐어요\n${error.message}`)
  }
  const result = schemas[fileName].safeParse(data)
  if (!result.success) {
    const lines = result.error.issues.map((issue) => `  ${where(issue.path)}: ${issue.message}`)
    throw new Error(`${header}:\n${lines.join('\n')}`)
  }
  return result.data as Content<F>
}

/** 표지로 적은 사진이 content/covers 폴더에 실제로 있는지 확인합니다. */
export function checkCovers(portfolio: Portfolio, files: string[]) {
  const missing = portfolio.works.filter((w) => w.cover && !files.includes(w.cover)).map((w) => `  "${w.title}": content/covers/${w.cover}`)
  if (missing.length) {
    throw new Error(`content/portfolio.yaml에 적은 표지 사진이 없어요. 대문자와 소문자까지 같은지 확인해 주세요:\n${missing.join('\n')}`)
  }
}
