import React from 'react'

export default function About(){
  return (
    <div className="bg-white rounded-2xl p-8 shadow-md">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-black">About Monsoon Brew</h1>
          <p className="mt-4 text-gray-700">Founded in the heart of India's coffee country, Monsoon Brew celebrates the rich heritage of Indian coffee. From the misty estates of Coorg to the historic plantations of Chickmagalur, we bring you the finest Indian coffee, roasted with precision and packed with centuries of tradition.</p>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-black">India's Coffee Story</h2>
            <p className="mt-2 text-gray-600">Indian coffee has a history dating back to 1670 when Baba Budan first brought seven coffee seeds from Yemen to the hills of Chickmagalur. Today, India produces some of the world's finest shade-grown coffee, known for its unique character and subtle spice notes.</p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg bg-gradient-to-br from-amber-50 to-coffee-50">
              <h3 className="font-semibold">Our Heritage</h3>
              <p className="text-sm text-gray-600 mt-2">Working directly with estates in Coorg, Nilgiris, Wayanad, and Chickmagalur to bring you authentic Indian coffee experiences.</p>
            </div>
            <div className="p-4 border rounded-lg bg-gradient-to-br from-amber-50 to-coffee-50">
              <h3 className="font-semibold">Artisanal Roasting</h3>
              <p className="text-sm text-gray-600 mt-2">Small-batch roasting that honors traditional methods while embracing modern craft techniques for consistent quality.</p>
            </div>
            <div className="p-4 border rounded-lg bg-gradient-to-br from-amber-50 to-coffee-50">
              <h3 className="font-semibold">Sustainable Future</h3>
              <p className="text-sm text-gray-600 mt-2">Supporting shade-grown coffee practices that preserve biodiversity and ensure fair compensation for farming communities.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <img src="/src/assets/7.jpeg" alt="Monsoon Brew" className="w-full max-w-md rounded-lg shadow-2xl object-contain" />
        </div>
      </div>
    </div>
  )
}
