import React from 'react'
import productsData from '../data/products.json'
import ProductCard from './ProductCard'

export default function FeaturedGrid(){
  const featured = productsData.slice(0, 6)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {featured.map(p => (
        <div key={p.id} className="animate-fade-up">
          <ProductCard p={p} />
        </div>
      ))}
    </div>
  )
}
