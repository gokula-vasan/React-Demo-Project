// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import{ App, About} from './App.jsx'
// import App1 from './App1.jsx'
import { Counter } from './Counter.jsx'
// import { App } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Counter />
  // <App/>
)
