import { useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './components/Register/Register'
import Login from './components/Login/Login'
import { Toaster } from 'react-hot-toast'
import AuthProvider from './AuthProvider'

function App() {

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position='top-right' />
          <Header />
          <Routes>
            <Route path='/' element={<Main />} />
            <Route path='/register' element={<Register />} />
            <Route path='/login' element={<Login />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
