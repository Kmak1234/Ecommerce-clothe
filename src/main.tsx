import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import { StoreProvider } from './store/StoreProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* with transitions on, checkout flashes the empty bag before the thank you page */}
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
