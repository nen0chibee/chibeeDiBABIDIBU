import type { Field } from '../../content-schema.ts'

export function fieldError(field: Field, value: string): string | null {
  const text = value.trim()
  if (!text) return field.required ? `${field.label}: 꼭 적어 주세요` : null
  if (field.type === 'number' && !/^[1-9]\d?$/.test(text)) return `${field.label}: 1부터 99까지의 숫자를 적어 주세요`
  return null
}
