import React, {useEffect, useState} from 'react'
import ProductCard from '../components/ProductCard'
import productsData from '../data/products.json'

export default function Shop(){
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  useEffect(()=> setProducts(productsData), [])
  const filtered = products.filter(p=> p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.join(' ').includes(query.toLowerCase()))
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Our Coffees</h2>
        <div className="flex items-center gap-3">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search coffees..." className="p-2 border rounded-lg"/>
          <select className="p-2 border rounded-lg">
            <option>All</option>
            <option>Single-origin</option>
            <option>Blend</option>
            <option>Decaf</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(p=> <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  )
}
