import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../services/AuthContext'

export default function Register(){
  const navigate = useNavigate()
  const { register, authLoading, authError } = useAuth()

  const [mode, setMode] = React.useState('individual')
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    password: '',
    business_name: '',
    vat_number: ''
  })

  const onChange = (e) => setForm(prev => ({...prev, [e.target.name]: e.target.value}))

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.password) {
      alert('Please fill Name, Email and Password')
      return
    }

    const payload = mode === 'individual'
      ? { name: form.name, email: form.email, password: form.password, customer_type: 'individual' }
      : { name: form.name, email: form.email, password: form.password, customer_type: 'business', business_name: form.business_name, vat_number: form.vat_number }

    if (mode === 'business' && (!form.business_name || !form.vat_number)) {
      alert('Please fill Business Name and VAT Number')
      return
    }

    try {
      await register(payload)
      alert('Registration successful. Please login.')
      navigate('/login')
    } catch (err) {
      // authError will be set; still show a fallback alert
      alert(err?.message || 'Registration failed')
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow border border-amber-100">
        <h2 className="text-3xl font-extrabold tracking-tight">Create your account</h2>
        <p className="text-sm text-gray-600 mt-2">Choose account type and complete the form.</p>

        <div className="mt-6 inline-flex rounded-full border p-1 bg-amber-200 border-amber-200">
          <button type="button" onClick={()=> setMode('individual')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${mode==='individual' ? 'bg-white shadow text-black' : 'text-gray-600'}`}>Individual</button>
          <button type="button" onClick={()=> setMode('business')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${mode==='business' ? 'bg-white shadow text-black' : 'text-gray-600'}`}>Business</button>
        </div>

        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4">
          <input name="name" value={form.name} onChange={onChange} placeholder="Full Name" className="w-full p-3 border rounded-lg" />
          <input name="email" value={form.email} onChange={onChange} placeholder="Email" type="email" className="w-full p-3 border rounded-lg" />
          <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" className="w-full p-3 border rounded-lg" />

          {mode === 'business' && (
            <>
              <input name="business_name" value={form.business_name} onChange={onChange} placeholder="Business Name" className="w-full p-3 border rounded-lg" />
              <input name="vat_number" value={form.vat_number} onChange={onChange} placeholder="VAT Number" className="w-full p-3 border rounded-lg" />
            </>
          )}

          {authError && (
            <div className="text-sm text-red-600">{authError}</div>
          )}

          <button disabled={authLoading} className="w-full py-3 bg-black text-white rounded-full mt-2 disabled:opacity-60">
            {authLoading ? 'Creating account...' : 'Create account'}
          </button>
          <div className="text-xs text-gray-500 text-center">By creating an account, you agree to our Terms and Privacy Policy.</div>
        </form>

        <div className="mt-6 text-center text-sm">
          Already have an account? <Link to="/login" className="text-coffee-600 font-bold">Login</Link>
        </div>
      </div>
    </div>
  )
}
