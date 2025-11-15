import React, { useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Sustainability from './pages/Sustainability'
import AdminLogin from './pages/AdminLogin'
import AdminPanel from './pages/AdminPanel'
import Subscription from './pages/Subscription'
import SubHeader from './components/SubHeader'
import DownHeader from './components/DownHeader'
import Register from './pages/register'
import Profile from './pages/profile'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Sticky header stack: hides on scroll down, shows on scroll up. Sub/Down headers only at top */}
      <StickyHeader>
        {(atTop) => (
          <>
            <div className={`transition-all duration-50 ease-out overflow-hidden ${atTop ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
              <SubHeader />
            </div>
            <Header />
            <div className={`transition-all duration-50 ease-out overflow-hidden ${atTop ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
              <DownHeader />
            </div>
          </>
        )}
      </StickyHeader>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={
            <div className="container mx-auto px-4 py-8">
              <Shop />
            </div>
          } />
          <Route path="/product/:id" element={
            <div className="container mx-auto px-4 py-8">
              <ProductPage />
            </div>
          } />
          <Route path="/about" element={
            <div className="container mx-auto px-4 py-8">
              <About />
            </div>
          } />
          <Route path="/sustainability" element={
            <div className="container mx-auto px-4 py-8">
              <Sustainability />
            </div>
          } />
           <Route path="/Subscription" element={
            <div className="container mx-auto px-4 py-8">
              <Subscription />
            </div>
          } />
          <Route path="/admin/login" element={
            <div className="container mx-auto px-4 py-8">
              <AdminLogin />
            </div>
          } />
          <Route path="/admin" element={
            <div className="container mx-auto px-4 py-8">
              <AdminPanel />
            </div>
          } />
          <Route path="/cart" element={
            <div className="container mx-auto px-4 py-8">
              <Cart />
            </div>
          } />
          <Route path="/login" element={
            <div className="container mx-auto px-4 py-8">
              <Login />
            </div>
          } />
          <Route path="/register" element={
            <div className="container mx-auto px-4 py-8">
              <Register />
            </div>
          } />
          <Route path="/profile" element={
            <div className="container mx-auto px-4 py-8">
              <Profile />
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function StickyHeader({ children }){
  const [showHeader, setShowHeader] = useState(true)
  const [atTop, setAtTop] = useState(true)
  const lastY = useRef(0)
  const ticking = useRef(false)
  const showRef = useRef(true)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset
      if (!ticking.current) {
        ticking.current = true
        requestAnimationFrame(() => {
          const goingDown = y > lastY.current
          const atTopNow = y < 10
          setAtTop(atTopNow)

          let nextShow = showRef.current

          if (atTopNow) {
            nextShow = true
          } else if (goingDown && y > 80) {
            nextShow = true
          }

          if (nextShow !== showRef.current) {
            showRef.current = nextShow
            setShowHeader(nextShow)
          }

          lastY.current = y
          ticking.current = false
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`sticky top-0 z-50 transition-transform duration-300 ease-out bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 ${showHeader ? 'translate-y-0' : '-translate-y-full'}`}>
      {typeof children === 'function' ? children(atTop) : children}
    </div>
  )
}
