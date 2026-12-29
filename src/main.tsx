import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/song-myung/400.css'
import '@fontsource/im-fell-english/400.css'
import '@fontsource/gowun-batang/400.css'
import '@fontsource/gowun-batang/700.css'
import './styles/base.css'
import './styles/scene.css'
import './styles/panels.css'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
