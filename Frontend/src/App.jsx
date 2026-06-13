import React, { useState } from 'react'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoute from './components/AppRoute'
import NavBar from './components/Navbar'


const App = () => {
  return(
    <BrowserRouter>
      <NavBar/>
      <AppRoute />
    </BrowserRouter>
  )

}
export default App
