import React from 'react';

export default function Subscription() {
  const plans = [
    {
      name: "Monthly Discovery",
      price: 14.95,
      description: "Perfect for coffee enthusiasts who love to explore new flavors",
      features: [
        "1 bag of premium coffee per month",
        "Free shipping",
        "Early access to limited editions",
        "Coffee origin stories",
        "Brewing tips and recipes"
      ]
    },
    {
      name: "Coffee Lover's Pack",
      price: 24.95,
      description: "Ideal for households that enjoy their daily coffee ritual",
      features: [
        "2 bags of premium coffee per month",
        "Free shipping",
        "Member-only discounts",
        "Exclusive coffee workshops",
        "Priority customer service"
      ]
    },
    {
      name: "Office Bundle",
      price: 49.95,
      description: "Keep your team energized with our premium office subscription",
      features: [
        "5 bags of premium coffee per month",
        "Free shipping",
        "Office brewing equipment",
        "Monthly coffee tasting sessions",
        "Dedicated account manager"
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Coffee Subscription Plans</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the finest Indian coffee delivered to your doorstep. Choose the plan that suits your coffee needs and enjoy premium, sustainably sourced beans.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div key={index} className="border-2 border-gray-200 p-8 rounded-lg hover:border-yellow-400 transition-colors">
            <div className="text-2xl font-bold mb-2">{plan.name}</div>
            <div className="text-3xl font-bold text-teal-600 mb-4">£{plan.price}<span className="text-base text-gray-600">/month</span></div>
            <p className="text-gray-600 mb-6">{plan.description}</p>
            <ul className="space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full mt-8 btn-teal text-white font-semibold py-3 px-6 btn-shadow transition-colors">
              Choose Plan
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gray-100 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Subscription Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-xl font-semibold mb-2">Freshly Roasted</div>
            <p className="text-gray-600">All our coffee is roasted to order, ensuring maximum freshness and flavor in every cup.</p>
          </div>
          <div>
            <div className="text-xl font-semibold mb-2">Flexible Delivery</div>
            <p className="text-gray-600">Choose your delivery frequency and easily pause or modify your subscription anytime.</p>
          </div>
          <div>
            <div className="text-xl font-semibold mb-2">Expert Support</div>
            <p className="text-gray-600">Our coffee experts are always available to help you get the most from your coffee.</p>
          </div>
        </div>
      </div>
    </div>
  );
}