import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

// Polyfill for Node.js 'util' module in browser environments
// This might be necessary if a dependency is trying to use Node.js 'util.promisify'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}>
     <App />
  </Provider>
  </BrowserRouter>
    
  
)
