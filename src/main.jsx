import './styles/common.css'
import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import i18n from './i18n.js'
import { langFromPath } from './routes.js'

const root = document.getElementById('root')
const lang = langFromPath(window.location.pathname)

i18n.changeLanguage(lang).then(() => {
  document.documentElement.lang = lang
  document.documentElement.dir = i18n.dir(lang)
  const app = (
    <React.StrictMode>
      <BrowserRouter><App /></BrowserRouter>
    </React.StrictMode>
  )
  // Derlenmiş sayfalarda içerik HTML'de hazırdır. 404 sayfası her adreste açılabildiği için yeniden çizilir.
  if (root.firstElementChild && !('notFound' in root.dataset)) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
