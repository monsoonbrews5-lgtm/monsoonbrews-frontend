import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-black text-white ">
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="text-4xl font-bold text-teal-600 italic tracking-wide">MONSOON BREW.</div>
          <div className="text-sm text-gray-400 mt-4">Premium Indian coffee. Small-batch roasted and sustainably sourced.</div>

          <div className="mt-6">
            <div className="text-sm text-gray-300">Keep in touch</div>
            <div className="mt-3 flex">
              <input placeholder="Email address" className="w-full p-3 bg-transparent border border-gray-700 text-white" />
              <button className="bg-teal-600 text-black px-4">Sign Up</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h5 className="font-semibold mb-3">About</h5>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>1% For The Planet</li>
              <li>About</li>
              <li>Brew Guides</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-3">Help</h5>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>FAQ</li>
              <li>Contact</li>
              <li>Delivery & Returns</li>
              <li>Rewards & Referrals</li>
            </ul>
          </div>
        </div>

        <div>
          <h5 className="font-semibold mb-3">Visit</h5>
          <div className="text-sm text-gray-300">Wholesale enquiries, careers, and more information about our sourcing regions.</div>
          <div className="mt-6 flex gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-black">f</div>
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-black">ig</div>
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-black">yt</div>
          </div>
        </div>
      </div>
      <div className="bg-gray-900 text-gray-400 text-sm py-4">
        <div className="max-w-6xl mx-auto px-4 text-center">© {new Date().getFullYear()} Monsoon Brews @ All Rights Reserved </div>
      </div>
    </footer>
  )
}
