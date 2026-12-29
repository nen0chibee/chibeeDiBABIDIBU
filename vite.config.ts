import { readdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { checkCovers, parseContent, type Portfolio } from './content-schema.ts'

const readShop = () => parseContent('shop.yaml', readFileSync(new URL('./content/shop.yaml', import.meta.url), 'utf8'))
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

function contentYaml(): Plugin {
  return {
    name: 'content-yaml',
    enforce: 'pre',
    transform(code, id) {
      const path = id.split('?')[0].replaceAll('\\', '/')
      const file = path.match(/\/content\/(menu|open|portfolio|shop)\.yaml$/)
      if (!file) return
      const data = parseContent(`${file[1] as 'menu' | 'open' | 'portfolio' | 'shop'}.yaml`, code)
      if (file[1] === 'portfolio') checkCovers(data as Portfolio, readdirSync(new URL('./content/covers/', import.meta.url)))
      return { code: `export default ${JSON.stringify(data)}`, map: null }
    },
    transformIndexHtml(html) {
      const shop = readShop()
      return html.replaceAll('%SHOP_NAME%', () => escapeHtml(shop.name)).replaceAll('%SHOP_TAGLINE%', () => escapeHtml(shop.tagline))
    },
  }
}

const shop = readShop()
// GitHub Pages는 /저장소이름/ 아래에서 열리므로 Actions가 BASE_PATH를 넘긴다
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [
    contentYaml(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      includeAssets: ['favicon.ico', 'icon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: shop.name,
        short_name: shop.name,
        description: shop.tagline,
        lang: 'ko',
        start_url: base,
        display: 'standalone',
        background_color: '#FFF9EC',
        theme_color: '#FFC93C',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,svg,png,ico}'],
        navigateFallback: null,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: { cacheName: 'pages', networkTimeoutSeconds: 3 },
          },
          {
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 150 } },
          },
        ],
      },
    }),
  ],
})
