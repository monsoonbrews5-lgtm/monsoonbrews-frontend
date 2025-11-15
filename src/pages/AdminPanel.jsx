import React, {useEffect, useState} from 'react'
import productsData from '../data/products.json'

function readProducts(){
  try{
    const p = JSON.parse(localStorage.getItem('products')||'null')
    if(Array.isArray(p)) return p
  }catch(e){}
  return productsData
}

export default function AdminPanel(){
  const [products, setProducts] = useState(readProducts())
  const [form, setForm] = useState({title:'',price:'',inventory:1,image:'/src/assets/coffee1.svg'})

  useEffect(()=> {
    localStorage.setItem('products', JSON.stringify(products))
  }, [products])

  const add = (e)=>{
    e.preventDefault()
    const id = 'p' + Math.random().toString(36).slice(2,8)
    const newP = { id, title: form.title || 'New Coffee', price: parseFloat(form.price)||9.99, weight:'250g', rating:4.5, inventory: parseInt(form.inventory)||1, description:'', image: form.image }
    setProducts([newP, ...products])
    setForm({title:'',price:'',inventory:1,image:'/src/assets/coffee1.svg'})
  }

  const del = (id)=>{
    if(!confirm('Delete product?')) return
    setProducts(products.filter(p=> p.id !== id))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold mb-3">Add product</h3>
          <form onSubmit={add} className="space-y-3">
            <input placeholder="Title" value={form.title} onChange={e=> setForm({...form, title: e.target.value})} className="w-full p-2 border rounded" />
            <input placeholder="Price" value={form.price} onChange={e=> setForm({...form, price: e.target.value})} className="w-full p-2 border rounded" />
            <input placeholder="Inventory" value={form.inventory} onChange={e=> setForm({...form, inventory: e.target.value})} className="w-full p-2 border rounded" />
            <input placeholder="Image path" value={form.image} onChange={e=> setForm({...form, image: e.target.value})} className="w-full p-2 border rounded" />
            <div>
              <button className="px-4 py-2 bg-coffee-600 text-white rounded">Add</button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-semibold mb-3">Products ({products.length})</h3>
          <div className="space-y-3">
            {products.map(p=> (
              <div key={p.id} className="flex items-center gap-4 border-b pb-3">
                <img src={p.image} alt={p.title} className="w-16 h-16 object-contain" />
                <div className="flex-1">
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-gray-600">${p.price} • {p.inventory} left</div>
                </div>
                <div>
                  <button onClick={()=> del(p.id)} className="px-3 py-1 bg-rose-500 text-white rounded">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
