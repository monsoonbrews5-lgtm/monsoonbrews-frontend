import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin(){
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()
  
  const submit = (e)=>{
    e.preventDefault()
    // simple mock auth - in production this would check against a backend
    if(form.email === 'admin@crave4coffee.com' && form.password === 'admin'){
      localStorage.setItem('isAdmin','1')
      localStorage.setItem('adminEmail', form.email)
      navigate('/admin')
    } else {
      alert('Invalid credentials')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm text-gray-700">Email</label>
          <input 
            type="email" 
            value={form.email} 
            onChange={(e)=> setForm({...form, email: e.target.value})}
            className="w-full mt-2 p-3 border rounded" 
            required
          />
        </div>
        <div>
          <label className="text-sm text-gray-700">Password</label>
          <input 
            type="password" 
            value={form.password} 
            onChange={(e)=> setForm({...form, password: e.target.value})}
            className="w-full mt-2 p-3 border rounded" 
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button className="px-4 py-2 bg-coffee-600 text-white rounded">Login</button>
          <button 
            type="button" 
            className="text-sm text-gray-600" 
            onClick={()=> { 
              setForm({ 
                email: 'admin@crave4coffee.com', 
                password: 'admin' 
              })
              alert('Try: email: admin@crave4coffee.com, password: admin')
            }}
          >
            Need a hint?
          </button>
        </div>
      </form>
    </div>
  )
}
