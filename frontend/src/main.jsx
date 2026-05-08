import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { counterContextObj } from './context/contextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <counterContextObj>
      <App />
    </counterContextObj>
    
  </StrictMode>,
)
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                