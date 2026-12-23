import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'
import Clock from './components/Clock'
import Header from './components/Header'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Clock />
  </StrictMode>,
)
