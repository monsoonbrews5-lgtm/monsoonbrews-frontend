import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({p}) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${p.id}`);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const found = cart.find(x=> x.id===p.id);
    if(found) found.qty = found.qty + 1;
    else cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // small non-blocking toast simulation
    const el = document.createElement('div');
    el.innerText = 'Added to cart';
    el.className = 'fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded shadow';
    document.body.appendChild(el);
    setTimeout(()=> el.remove(), 1800);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white rounded-2xl border-2 border-black overflow-hidden group transform transition duration-300 hover:shadow-2xl cursor-pointer min-h-[540px] flex flex-col"
    >
      <div className="relative">
        <div className="w-full h-80 bg-[#f7fafc] flex items-center justify-center p-6">
          <img src={p.image} alt={p.title} className="max-h-[300px] object-contain transition-transform group-hover:scale-105" />
        </div>
        {p.isNew && (
          <div className="absolute top-4 left-4 bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-semibold shadow">New</div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < Math.floor(p.rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-500">({p.reviews})</span>
          </div>

          <h3 className="font-extrabold text-2xl mb-2">{p.title}</h3>
          <div className="text-sm text-gray-600 mb-4">{p.tastes}</div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="text-2xl font-extrabold">₹{p.price}</div>
          <button 
            onClick={handleQuickAdd}
            className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold border-4 border-black shadow-lg hover:bg-yellow-500 transition-colors"
          >
            QUICK ADD +
          </button>
        </div>
      </div>
    </div>
  )
}
