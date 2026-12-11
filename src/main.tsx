import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// In production the page is prerendered at build time, so hydrate it; in dev, render normally.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
