import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import productsData from '../data/products.json'

export default function ProductPage(){
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [size, setSize] = useState('small')
  const [qty, setQty] = useState(1)
  useEffect(()=> {
    const found = productsData.find(x=> x.id === id)
    setP(found)
  }, [id])
  if(!p) return <div>Product not found</div>
  const priceForSize = (sz)=> {
    if(sz === 'small') return p.price
    if(sz === 'large') return Math.round(p.price * 3)
    return p.price
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="md:flex gap-12">
        <div className="md:w-1/2">
          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center">
            <img src={p.image} alt={p.title} className="max-h-[450px] object-contain transform hover:scale-105 transition-transform duration-300"/>
          </div>
        </div>
        <div className="md:w-1/2 space-y-8">
          <div>
            <h1 className="text-4xl font-extrabold text-black mb-4">{p.title}</h1>
            <p className="text-lg text-gray-700 leading-relaxed">{p.description}</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-lg">Tastes Like:</div>
                <div className="text-gray-600 flex gap-2">
                  {p.tags?.map(tag => (
                    <span key={tag} className="bg-white px-3 py-1 rounded-full text-sm border border-gray-200">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="font-semibold text-lg">Size:</div>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={()=> setSize('small')} 
                    className={`p-2 rounded-lg border-2 transition-all duration-200 ${
                      size==='small' 
                        ? 'bg-yellow-400 border-black text-black border-4 ' 
                        : 'bg-white border-gray-200 text-gray-700 hover:border-black'
                    }`}
                  >
                    <div className="font-semibold">Small</div>
                    <div className="text-sm">250g</div>
                    <div className="mt-1 font-bold">₹{priceForSize('small')}</div>
                  </button>
                  <button 
                    onClick={()=> setSize('large')} 
                    className={`p-2 rounded-lg border-2 transition-all duration-200 ${
                      size==='large' 
                        ? 'bg-yellow-400 border-black text-black border-4 ' 
                        : 'bg-white border-gray-200 text-gray-700 hover:border-black'
                    }`}
                  >
                    <div className="font-semibold">Large</div>
                    <div className="text-sm">1kg</div>
                    <div className="mt-1 font-bold">₹{priceForSize('large')}</div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="text-3xl font-bold">₹{priceForSize(size) * qty}</div>
            <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-1">
              <button 
                onClick={()=> setQty(q=> Math.max(1, q-1))} 
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <div className="w-12 text-center font-semibold">{qty}</div>
              <button 
                onClick={()=> setQty(q=> q+1)} 
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={()=>{
            const cart = JSON.parse(localStorage.getItem('cart')||'[]')
            const found = cart.find(x=> x.id===p.id && x.size===size)
            if(found) found.qty = found.qty + qty
            else cart.push({ id: p.id, title: p.title, price: priceForSize(size), qty: qty, size })
            localStorage.setItem('cart', JSON.stringify(cart))
            const el = document.createElement('div')
            el.innerText = 'Added to cart'
            el.className = 'fixed bottom-6 right-6 bg-teal-600 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105'
            document.body.appendChild(el)
            setTimeout(()=> el.remove(), 1800)
          }} className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold border-4 border-black shadow-lg hover:bg-yellow-500 transition-colors">
            Add to bag
          </button>
          <button className="px-6 py-4 border-2 border-gray-200 hover:border-teal-600 rounded-xl font-semibold transition-colors duration-200">
            Save for later
          </button>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 space-y-4">
          <h4 className="text-xl font-semibold">Product Details</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="text-gray-500">Weight</div>
              <div className="font-medium">{p.weight}</div>
            </div>
            <div className="space-y-1">
              <div className="text-gray-500">Rating</div>
              <div className="font-medium flex items-center gap-1">
                {p.rating} <span className="text-yellow-400">★</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-gray-500">Stock</div>
              <div className="font-medium text-green-600">{p.inventory} left</div>
            </div>
          </div>
        </div>
      </div>
    </div>
      </div>
  )
}
