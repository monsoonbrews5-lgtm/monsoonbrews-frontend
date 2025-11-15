import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="relative">
      {/* Main hero section */}
      <div className="relative min-h-[80vh] bg-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black"></div>
        </div>

        <div className="relative max-w-[1400px] mx-auto px-8 h-full">
          <div className="grid md:grid-cols-2 gap-16 h-full">
            {/* Text Content */}
            <div className="flex items-center py-20">
              <div className="text-white">
                <h1 className="text-7xl md:text-6xl xl:text-8xl font-bold mb-8 tracking-tight leading-none">
                  CRAVE
                  <br />
                  PASSION.
                </h1>
                <p className="text-xl xl:text-2xl mb-12 text-gray-300 max-w-xl">
                  Premium coffee crafted for perfection. Experience the richness of carefully selected Indian coffee beans.
                </p>
                <div className="flex gap-6">
                  <Link 
                    to="/shop" 
                    className="px-10 py-4 bg-teal-600 text-black font-bold hover:bg-yellow-500 transition-colors text-lg"
                  >
                    SHOP NOW
                  </Link>
                  <Link 
                    to="/about" 
                    className="px-10 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-colors text-lg"
                  >
                    LEARN MORE
                  </Link>
                </div>
              </div>
            </div>

            {/* Logo Grid */}
            <div className="hidden md:flex items-center justify-center relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2">
                <img 
                  src="/src/assets/monsoon.jpeg" 
                  alt="Crave Coffee" 
                  className="w-[1000px] h-[400px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product showcase section */}
      <div className="bg-[#1a1a1a] text-white py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl xl:text-6xl font-bold mb-8 tracking-tight">SAVOUR THE TASTE.</h2>
              <p className="text-gray-400 mb-12 text-xl xl:text-2xl leading-relaxed">
                Our coffee is roasted in small batches to ensure the perfect flavor profile. 
                Each bean is carefully selected from premium Indian estates.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-black p-8 rounded-lg">
                  <div className="text-teal-600 font-bold text-2xl mb-2">Free Shipping</div>
                  <div className="text-gray-400 text-lg">On orders over ₹2000</div>
                </div>
                <div className="bg-black p-8 rounded-lg">
                  <div className="text-teal-600 font-bold text-2xl mb-2">Fresh Roasted</div>
                  <div className="text-gray-400 text-lg">Weekly small batches</div>
                </div>
                <div className="bg-black p-8 rounded-lg">
                  <div className="text-teal-600 font-bold text-2xl mb-2">Source</div>
                  <div className="text-gray-400 text-lg">Premium Indian estates</div>
                </div>
                <div className="bg-black p-8 rounded-lg">
                  <div className="text-teal-600 font-bold text-2xl mb-2">Subscriptions</div>
                  <div className="text-gray-400 text-lg">Flexible plans to suit your taste</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg">
                <img 
                  src="/src/assets/brew.jpeg" 
                  alt="Coffee Packaging" 
                  className="w-full h-auto max-h-[620px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
