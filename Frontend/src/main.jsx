import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserStore from './store/userStore.js'
import { Context } from './store/context.js'
import productStore from './store/productStore.js'


const user = new UserStore();
const products = new productStore();

createRoot(document.getElementById('root')).render(
  <Context.Provider value={{
    user,
    products
  }}>
      <App />
  </Context.Provider>
)

