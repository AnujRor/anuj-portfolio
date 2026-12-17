import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { installHashLinks } from './router'
import './index.css'

installHashLinks()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Drop the crawlable pre-rendered text from the DOM once the app has taken over
document.getElementById('prerender')?.remove()