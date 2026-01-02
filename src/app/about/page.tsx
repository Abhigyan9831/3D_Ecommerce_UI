'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Target, Users, Heart, TrendingUp } from 'lucide-react';

const stats = [
{ label: 'Products', value: '10,000+' },
{ label: 'Happy Customers', value: '50,000+' },
{ label: 'Countries', value: '25+' },
{ label: 'Team Members', value: '100+' }
];

const values = [
{
icon: Target,
title: 'Our Mission',
description: 'To revolutionize online shopping by providing a seamless, personalized experience that connects people with products they love.'
},
{
icon: Users,
title: 'Customer First',
description: 'Every decision we make is centered around delivering exceptional value and service to our customers.'
},
{
icon: Heart,
title: 'Quality Commitment',
description: 'We carefully curate every product to ensure it meets our high standards of quality and authenticity.'
},
{
icon: TrendingUp,
title: 'Innovation',
description: 'We continuously evolve our platform with cutting-edge technology to enhance your shopping experience.'
}
];

const team = [
{ name: 'Yunlu Zhou', role: 'CEO & Founder', image: '?w=400&h=400&fit=crop' },
{ name: 'Michael Chen', role: 'CTO', image: '?w=400&h=400&fit=crop' },
{ name: 'Abhigyan Bhattacharya', role: 'Head of Design', image: '?w=400&h=400&fit=crop' },
{ name: 'David Kim', role: 'Head of Operations', image: '?w=400&h=400&fit=crop' }
];

export default function About() {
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
  <section className="pt-32 pb-16 px-6">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-6xl md:text-8xl font-light mb-6 tracking-tight">
        About ZORA
      </h1>
      <p className="text-2xl text-gray-600 font-light max-w-3xl leading-relaxed">
        We're redefining the future of e-commerce by combining cutting-edge technology with a passion for exceptional customer experiences.
      </p>
    </div>
  </section>

  {/* Stats Section */}
  <section className="px-6 py-20 bg-black text-white">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-5xl md:text-6xl font-light mb-2">{stat.value}</div>
            <div className="text-gray-400 font-light">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Story Section */}
  <section className="px-6 py-20">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-light mb-8">Our Story</h2>
      <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
        <p>
          Founded in 2026, ZORA began with a simple vision: to create an online marketplace that feels personal, intuitive, and delightful. We noticed that shopping online had become transactional and impersonal, and we wanted to change that.
        </p>
        <p>
          Today, we're proud to serve over 50,000 customers across 25 countries, offering a carefully curated selection of products that combine quality, style, and value. Our team of passionate individuals works tirelessly to ensure every interaction with ZORA exceeds your expectations.
        </p>
        <p>
          We believe in the power of technology to bring people together and create meaningful connections. That's why we've invested heavily in building a platform that's not just functional, but beautiful and enjoyable to use.
        </p>
      </div>
    </div>
  </section>

  {/* Values Section */}
  <section className="px-6 py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-light mb-12 text-center">Our Values</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div key={value.title} className="bg-white rounded-2xl p-8">
              <div className="mb-6 inline-block p-4 bg-black rounded-2xl">
                <Icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-light mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>

  {/* Team Section */}
  <section className="px-6 py-20">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-light mb-12 text-center">Meet Our Team</h2>
      <div className="grid md:grid-cols-4 gap-8">
        {team.map((member) => (
          <div key={member.name} className="group text-center">
            <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <h3 className="text-xl font-light mb-1">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA Section */}
  <section className="px-6 py-20 bg-black text-white">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-light mb-6">
        Join Our Journey
      </h2>
      <p className="text-xl text-gray-300 mb-8 font-light">
        Be part of the ZORA community and experience shopping reimagined.
      </p>
      <Link
        href="/marketplace"
        className="inline-block px-8 py-4 bg-white text-black rounded-xl hover:bg-gray-100 transition-colors font-light"
      >
        Start Shopping
      </Link>
    </div>
  </section>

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