import React from 'react'
import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import  {Home, About, Projects, Contact} from './pages'

const Layout = () => {
  const { pathname } = useLocation()
  // The home page is a full-screen 3D scene and the contact page fills the viewport.
  const showFooter = pathname === '/about' || pathname === '/projects'
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
      {showFooter && <Footer />}
    </>
  )
}

const App = () => {
  return (
    <main className='bg-slate-300/20 h-full'>
      <Router>
        <Layout />
      </Router>
    </main>
  )
}

export default App
