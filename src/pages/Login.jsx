import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext'

export default function Login(){
  const navigate = useNavigate()
  const { login, authLoading, authError } = useAuth()

  const [form, setForm] = React.useState({ email: '', password: '' })
  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      alert('Please enter email and password')
      return
    }
    try {
      await login({ email: form.email, password: form.password })
      navigate('/profile')
    } catch (err) {
      // authError already set; keep alert as fallback
      alert(err?.message || 'Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Welcome back</h2>
      <p className="text-sm text-gray-600 mb-4">Login to your account to complete purchases and view orders.</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="w-full p-3 border rounded-lg" />
        <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" className="w-full p-3 border rounded-lg" />
        {authError && <div className="text-sm text-red-600">{authError}</div>}
        <button disabled={authLoading} className="w-full py-3 bg-black text-white rounded-full disabled:opacity-60">{authLoading ? 'Logging in...' : 'Login'}</button>
      </form>
      <p className="mt-3 text-sm">New here? <Link to="/register" className="text-coffee-600 font-bold">Register Monsoon Brews Account</Link></p>
    </div>
  )
}
