import { menu, shop } from '../content.ts'
import { toMan } from '../lib/order.ts'

export function MenuPanel({ onOrder }: { onOrder: () => void }) {
  return (
    <div className="menu-paper">
      <svg className="menu-ornament" viewBox="0 0 240 44" aria-hidden="true">
        <path d="M10 22h62M168 22h62M72 22q14-18 26-4t-12 10M168 22q-14-18-26-4t12 10M106 24q14 18 28 0" />
        <path className="cup" d="M104 12h30v6q0 12-15 12t-15-12Zm30 2q9 0 7 6t-10 5" />
      </svg>
      <div className="menu-body">
        <h2 className="menu-title">MENU</h2>
        <p className="menu-unit">단위: 만 원</p>
        {menu.sections.map((section) => (
          <section key={section.title} className="menu-section">
            <h3>{section.title}</h3>
            <ul>
              {section.items.map((item) => (
                <li key={item.id}>
                  <div className="menu-row">
                    <span>{item.name}</span>
                    <span className="leader" aria-hidden="true" />
                    <span className="price">{toMan(item.price)}</span>
                  </div>
                  <p className="menu-note">
                    {item.over ? `${item.over.upTo}${item.unit}까지` : `${item.unit}당`}{item.tracks && ` · 기본 ${item.tracks.base}트랙 포함`}
                    {item.note && ` · ${item.note}`}
                  </p>
                  {item.tracks && <p className="menu-note">+ 트랙 추가 {toMan(item.tracks.price)} / 트랙</p>}
                  {item.over && (
                    <p className="menu-note">
                      + {item.unit} 추가 {toMan(item.over.price)} / {item.unit}
                    </p>
                  )}
                  {item.double && <p className="menu-note">+ {item.double} 시 총액 ×2</p>}
                  {item.special && (
                    <p className="menu-note">
                      {item.special.name} {toMan(item.special.price)} / {item.special.unit}
                      {item.special.note && ` · ${item.special.note}`}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <ul className="notices">
          {shop.notices.map((notice) => (
            <li key={notice}>{notice}</li>
          ))}
        </ul>
      </div>
      <div className="panel-footer">
        <button type="button" className="button primary wide" onClick={onOrder}>
          편지로 주문하기
        </button>
      </div>
    </div>
  )
}
