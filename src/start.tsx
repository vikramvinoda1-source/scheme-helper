import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './fonts.css'
import { StoreProvider } from './store'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider><App /></StoreProvider>
  </StrictMode>,
)

// Stores all files for use without internet (see "installAndOffline" in vite.config.ts).
// The Windows and Android apps, built with the mode "app", already contain all files.
if (import.meta.env.PROD && import.meta.env.MODE !== 'app') void navigator.serviceWorker?.register('./sw.js', { scope: './' })
