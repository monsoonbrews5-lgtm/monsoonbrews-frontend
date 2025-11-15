import React from 'react'

export default function DownHeader(){
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between py-3 text-sm md:text-base text-black font-semibold">
          <div className="flex items-center gap-2">
            {/* Truck icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 17H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h10v9"/>
              <path d="M14 8h4l4 4v3h-4"/>
              <circle cx="7.5" cy="17.5" r="1.5"/>
              <circle cx="17.5" cy="17.5" r="1.5"/>
            </svg>
            <span className="tracking-wide">FREE UK TRACKED DELIVERY £25+</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="font-bold">REVIEWS.io</span>
            <span>24k+</span>
            <div className="flex items-center text-yellow-500">
              <span className="text-sm">★★★★★</span>
            </div>
            <span>reviews</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Cursor icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3l7 18 2-7 7-2-16-9z"/>
            </svg>
            <span className="tracking-wide">SIGN UP FOR 15% OFF</span>
          </div>
        </div>
      </div>
    </div>
  )
}