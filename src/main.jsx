import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { bootTheme } from './theme/theme.js'
import App from './App.jsx'

bootTheme() // applies the theme before the first paint (reads ?theme=, ?brand=, ?accent= from the URL)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
