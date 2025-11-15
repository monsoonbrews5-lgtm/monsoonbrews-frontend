import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Cart(){
  const navigate = useNavigate()
  const [cart, setCart] = useState([])
  useEffect(()=> setCart(JSON.parse(localStorage.getItem('cart')||'[]')), [])
  const updateQty = (id, delta) => {
    const c = cart.map(i=> i.id===id ? {...i, qty: Math.max(1, i.qty + delta)} : i)
    setCart(c)
    localStorage.setItem('cart', JSON.stringify(c))
  }
  const removeItem = (id) => {
    const c = cart.filter(i=> i.id!==id)
    setCart(c)
    localStorage.setItem('cart', JSON.stringify(c))
  }
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0).toFixed(2)
  return (
    <div className="md:flex gap-8">
      <div className="md:w-2/3">
        <h2 className="text-2xl font-bold mb-4">Your cart</h2>
        {cart.length===0 && <div className="p-6 bg-white rounded shadow">Your cart is empty — add some coffee!</div>}
        <div className="space-y-4">
          {cart.map(i=> (
            <div key={i.id} className="p-4 bg-white rounded-lg shadow flex items-center justify-between">
              <div>
                <div className="font-semibold">{i.title}</div>
                <div className="text-sm text-gray-600">Qty: {i.qty}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="font-bold">${(i.price * i.qty).toFixed(2)}</div>
                <div className="flex items-center gap-1">
                  <button onClick={()=> updateQty(i.id, -1)} className="px-2 py-1 border rounded">-</button>
                  <button onClick={()=> updateQty(i.id, 1)} className="px-2 py-1 border rounded">+</button>
                </div>
                <button onClick={()=> removeItem(i.id)} className="px-3 py-1 text-sm text-rose-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="md:w-1/3 bg-white p-6 rounded-2xl shadow">
        <div className="font-semibold">Order summary</div>
        <div className="mt-4 flex justify-between"><div>Items</div><div>{cart.length}</div></div>
        <div className="mt-2 flex justify-between"><div>Subtotal</div><div>${total}</div></div>
        <div className="mt-6">
          <button onClick={()=> navigate('/login')} className="w-full px-4 py-3 bg-black text-white rounded-full">Login to Checkout</button>
        </div>
      </aside>
    </div>
  )
}
