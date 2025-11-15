import React, {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { useAuth } from '../services/AuthContext'

export default function Header(){
  const [cartCount, setCartCount] = useState(0)
  const navigate = useNavigate()
  const [isAdmin, setIsAdmin] = useState(false)
  const { isAuthenticated } = useAuth()
  useEffect(()=> {
    const c = JSON.parse(localStorage.getItem('cart')||'[]')
    setCartCount(c.reduce((s,i)=> s + (i.qty||1),0))
    setIsAdmin(!!localStorage.getItem('isAdmin'))
  }, [])
  return (
    <header className="bg-teal-600" style={{ '--header-height': '100px' }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between" style={{ height: 'var(--header-height)' }}>
            <Link to="/" className="flex items-center gap-4 -ml-20">
            <div className="text-4xl md:text-5xl font-extrabold tracking-wide text-black italic pl-1">MONSOON BREW.</div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 uppercase tracking-wider font-semibold text-black">
            <Link to="/shop">Coffee</Link>
            <Link to="/Subscription">Subscriptions</Link>
            <Link to="/about">About</Link>
            <Link to="/sustainability">Sustainability</Link>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={()=> alert('search')} className="p-2 rounded-full text-black">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
            </button>

            {isAuthenticated
              ? <Link to="/profile" className="hidden md:inline-block text-black">My Profile</Link>
              : <Link to="/login" className="hidden md:inline-block text-black">Account</Link>}

            <button onClick={()=> navigate('/cart')} className="relative text-black hover:text-gray-800 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartCount>0 && <span className="absolute -top-2 -right-3 bg-black text-yellow-400 rounded-full text-xs font-bold px-2 py-0.5 min-w-[20px] text-center">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
