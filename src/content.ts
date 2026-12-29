import type { Menu, Open, Portfolio, Shop } from '../content-schema.ts'
import menuData from '../content/menu.yaml'
import openData from '../content/open.yaml'
import portfolioData from '../content/portfolio.yaml'
import shopData from '../content/shop.yaml'

export const menu = menuData as Menu
export const portfolio = portfolioData as Portfolio
export const shop = shopData as Shop
export const { status, closedMessage } = openData as Open
export const isOpen = status === '열림'
export const menuItems = menu.sections.flatMap((section) => section.items)
export const isSample = menu.sample || portfolio.sample || shop.sample
