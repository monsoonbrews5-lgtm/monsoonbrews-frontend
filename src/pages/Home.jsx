import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import FeaturedGrid from '../components/FeaturedGrid'
import bestImg from '../assets/best.png'

export default function Home(){
  return (
    <div className="space-y-0">
      <Hero />

      {/* Full-width banner above Best Sellers */}
      <section className="w-full bg-white">
        <img src={bestImg} alt="Brand trust badges" className="w-full h-auto object-contain block" />
      </section>

      {/* Featured Products */}
      <section className="bg-white pt-5 pb-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-5xl font-bold">BEST SELLERS</h2>
            <Link to="/shop" className="text-black font-semibold hover:text-yellow-600">
              View All Products →
            </Link>
          </div>
          <FeaturedGrid />
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-black text-white py-16 mt-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-teal-600 text-center mb-12">Our Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">1</span>
              </div>
              <h3 className="font-bold mb-2">Source</h3>
              <p className="text-gray-400">Carefully selected beans from premium Indian estates</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">2</span>
              </div>
              <h3 className="font-bold mb-2">Roast</h3>
              <p className="text-gray-400">Small-batch roasting for perfect flavor profiles</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-black">3</span>
              </div>
              <h3 className="font-bold mb-2">Deliver</h3>
              <p className="text-gray-400">Fresh roasted coffee delivered to your doorstep</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
