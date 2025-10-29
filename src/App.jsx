import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'
import UserContextProvider from './Context/UserContextProvider'
import Login from './components/UserAuth/login'
import Profile from './components/UserAuth/Profile'
import './App.css'
import { ThemeProvider } from './Context/Theme'
import { useEffect } from 'react'
import Card from './components/ThemeCard/Card'
import Theme from './components/ThemeCard/Theme'


function App() {
  return(
<>
     <UserContextProvider>
      <Login/>
      <Profile/>
      
    </UserContextProvider> 

      {/* <Header/>
     <Outlet/>
     <Footer/>  */}
    </>
  )
}

export default App
