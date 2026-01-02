'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, CreditCard, Apple, Lock, Check } from 'lucide-react';

export default function Payment() {
const [menuOpen, setMenuOpen] = useState(false);
const [paymentMethod, setPaymentMethod] = useState('card');

return (
<div className="min-h-screen bg-gray-50">
{/* Navigation */}
<nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
<Link href="/" className="text-2xl font-light tracking-wider text-black">
ZORA
</Link>
<div className="flex items-center gap-6">
<Link href="/marketplace" className="text-sm hover:text-gray-600 transition-colors">Products</Link>
<Link href="/service" className="text-sm hover:text-gray-600 transition-colors">Services</Link>
<Link href="/about" className="text-sm hover:text-gray-600 transition-colors">About</Link>
<button onClick={() => setMenuOpen(!menuOpen)}>
{menuOpen ? <X size={24} /> : <Menu size={24} />}
</button>
</div>
</div>
</nav>

  {/* Full Screen Menu */}
  <div className={`fixed inset-0 bg-black z-40 flex items-center justify-center transition-all duration-700 ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
    <div className="text-center space-y-8">
      {[
        { name: 'Home', href: '/' },
        { name: 'Marketplace', href: '/marketplace' },
        { name: 'Payment', href: '/payment' },
        { name: 'Services', href: '/service' },
        { name: 'About Us', href: '/about' }
      ].map((item, i) => (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => setMenuOpen(false)}
          className="block text-6xl font-light text-white hover:text-gray-400 transition-all duration-300"
          style={{
            transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            opacity: menuOpen ? 1 : 0,
            transitionDelay: `${i * 0.1}s`
          }}
        >
          {item.name}
        </Link>
      ))}
    </div>
  </div>

  {/* Main Content */}
  <div className="pt-32 pb-20 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-light mb-4 tracking-tight">Checkout</h1>
        <p className="text-xl text-gray-600 font-light">Secure payment processing</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Payment Form */}
        <div className="md:col-span-2 space-y-6">
          {/* Payment Method Selection */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-light mb-6">Payment Method</h2>
            <div className="space-y-4">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`w-full p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-between ${
                  paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <CreditCard size={24} />
                  <span className="font-light">Credit / Debit Card</span>
                </div>
                {paymentMethod === 'card' && <Check size={24} />}
              </button>
              <button
                onClick={() => setPaymentMethod('apple')}
                className={`w-full p-6 rounded-xl border-2 transition-all duration-300 flex items-center justify-between ${
                  paymentMethod === 'apple' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <Apple size={24} />
                  <span className="font-light">Apple Pay</span>
                </div>
                {paymentMethod === 'apple' && <Check size={24} />}
              </button>
            </div>
          </div>

          {/* Card Details */}
          {paymentMethod === 'card' && (
            <div className="bg-white rounded-2xl p-8 shadow-sm animate-fade-in">
              <h2 className="text-2xl font-light mb-6">Card Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Billing Address */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-light mb-6">Billing Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Street Address</label>
                <input
                  type="text"
                  placeholder="123 Main Street"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">City</label>
                  <input
                    type="text"
                    placeholder="New York"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">ZIP Code</label>
                  <input
                    type="text"
                    placeholder="10001"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl p-8 shadow-sm sticky top-24">
            <h2 className="text-2xl font-light mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">$827.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">$15.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">$67.36</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="font-light text-lg">Total</span>
                  <span className="font-semibold text-2xl">$909.36</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition-colors font-light text-lg mb-4">
              Complete Purchase
            </button>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Lock size={16} />
              <span>Secure checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Footer */}
  <footer className="py-12 px-6 border-t border-gray-200 bg-white">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-2xl font-light tracking-wider">ZORA</div>
      <div className="flex gap-8 text-sm text-gray-600">
        <Link href="#" className="hover:text-black transition-colors">Privacy Policy</Link>
        <Link href="#" className="hover:text-black transition-colors">Terms & Conditions</Link>
      </div>
    </div>
  </footer>
</div>
);
}