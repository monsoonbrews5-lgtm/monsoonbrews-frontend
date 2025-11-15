import React from 'react'
import passion from '../assets/passion.jpeg'

export default function Sustainability(){
  return (
    <section className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-8 md:p-12 shadow-md border border-amber-100">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl font-extrabold text-black tracking-tight">Sustainability</h1>
          <p className="mt-3 text-gray-700">We're committed to lowering our environmental footprint while supporting coffee-growing communities.</p>

          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 text-amber-900 rounded-full flex items-center justify-center shadow-sm">🌱</div>
              <div>
                <h4 className="font-semibold">Regenerative Agriculture</h4>
                <div className="text-sm text-gray-600">We fund and prioritize farms that use soil-regenerating practices.</div>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 text-amber-900 rounded-full flex items-center justify-center shadow-sm">🤝</div>
              <div>
                <h4 className="font-semibold">Fair Pricing</h4>
                <div className="text-sm text-gray-600">Direct trade and premium payments for quality that supports families.</div>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-amber-100 text-amber-900 rounded-full flex items-center justify-center shadow-sm">♻️</div>
              <div>
                <h4 className="font-semibold">Packaging & Recycling</h4>
                <div className="text-sm text-gray-600">We use recyclable packaging and encourage recycling through take-back programs.</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="relative">
          <img
            src={passion}
            alt="Sustainable coffee farms"
            className="w-full h-80 md:h-[28rem] object-cover rounded-2xl shadow-lg ring-1 ring-amber-200/50"
          />
          <div className="absolute -bottom-4 -left-10 bg-black backdrop-blur px-4 py-2 rounded-xl shadow border border-amber-100 text-sm font-medium text-white">
            OUR BELOVED FRANCHISEE
          </div>
        </div>
      </div>
    </section>
  )
}
