'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Zap, Shield, Headphones, Truck, RefreshCw, Award } from 'lucide-react';

const services = [
{
icon: Zap,
title: 'Fast Delivery',
description: 'Get your orders delivered within 24-48 hours with our express shipping service.',
features: ['Same-day delivery available', 'Real-time tracking', 'Flexible delivery slots']
},
{
icon: Shield,
title: 'Secure Payments',
description: 'Shop with confidence using our encrypted payment gateway and fraud protection.',
features: ['256-bit SSL encryption', 'PCI DSS compliant', 'Multiple payment options']
},
{
icon: Headphones,
title: '24/7 Support',
description: 'Our dedicated support team is always ready to assist you with any queries.',
features: ['Live chat support', 'Email assistance', 'Phone support']
},
{
icon: Truck,
title: 'Free Shipping',
description: 'Enjoy free shipping on orders above $50. No hidden charges, ever.',
features: ['Orders above $50', 'Worldwide shipping', 'No minimum order']
},
{
icon: RefreshCw,
title: 'Easy Returns',
description: '30-day hassle-free returns. Not satisfied? Get your money back, no questions asked.',
features: ['30-day return window', 'Free return shipping', 'Instant refunds']
},
{
icon: Award,
title: 'Quality Guarantee',
description: 'All products are verified for quality and authenticity before shipping.',
features: ['100% authentic products', 'Quality checked', 'Warranty included']
}
];

export default function Service() {
const [menuOpen, setMenuOpen] = useState(false);

return (
<div className="min-h-screen bg-white">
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

  {/* Hero Section */}
  <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-gray-50 to-white">
    <div className="max-w-7xl mx-auto text-center">
      <h1 className="text-6xl md:text-8xl font-light mb-6 tracking-tight">
        Our Services
      </h1>
      <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
        Experience excellence in every interaction. We're committed to providing you with the best service possible.
      </p>
    </div>
  </section>

  {/* Services Grid */}
  <section className="px-6 pb-20">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="mb-6 inline-block p-4 bg-black rounded-2xl group-hover:scale-110 transition-transform duration-300">
                <Icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-light mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-black rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  </section>

  {/* CTA Section */}
  <section className="px-6 pb-20">
    <div className="max-w-4xl mx-auto bg-black text-white rounded-3xl p-12 md:p-16 text-center">
      <h2 className="text-4xl md:text-5xl font-light mb-6">
        Need Help?
      </h2>
      <p className="text-xl text-gray-300 mb-8 font-light">
        Our support team is available 24/7 to assist you with any questions or concerns.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-8 py-4 bg-white text-black rounded-xl hover:bg-gray-100 transition-colors font-light">
          Contact Support
        </button>
        <button className="px-8 py-4 border border-white rounded-xl hover:bg-white hover:text-black transition-colors font-light">
          View FAQ
        </button>
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="py-12 px-6 border-t border-gray-200">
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