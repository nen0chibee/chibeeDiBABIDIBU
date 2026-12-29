import { closedMessage } from '../content.ts'

/** 마감일 때 편지 대신 보이는 안내. 문구는 content/open.yaml에서 고칩니다. */
export function ClosedNotice() {
  return (
    <div className="letter sent">
      <h2>지금은 마감이에요</h2>
      <p>{closedMessage}</p>
    </div>
  )
}
