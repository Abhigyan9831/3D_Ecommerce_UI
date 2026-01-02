'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingCart, Search, Filter, ChevronRight } from 'lucide-react';

const categories = [
{ name: 'Electronics', count: 245, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop' },
{ name: 'Skincare', count: 189, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop' },
{ name: 'Shoes', count: 312, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop' },
{ name: 'Fans', count: 78, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop' },
{ name: 'Shirts', count: 456, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop' },
{ name: 'Foods', count: 523, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop' },
{ name: 'Jackets', count: 234, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop' },
{ name: 'Accessories', count: 389, image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&h=600&fit=crop' },
];

const products = [
{ id: 1, name: 'Wireless Earbuds Pro', category: 'Electronics', price: 199, rating: 4.8, reviews: 1234, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop' },
{ id: 2, name: 'Smart Watch Elite', category: 'Electronics', price: 399, rating: 4.9, reviews: 2341, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop' },
{ id: 3, name: 'Hydrating Face Serum', category: 'Skincare', price: 89, rating: 4.7, reviews: 892, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop' },
{ id: 4, name: 'Running Shoes Pro', category: 'Shoes', price: 129, rating: 4.6, reviews: 1567, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop' },
{ id: 5, name: 'Tower Fan Deluxe', category: 'Fans', price: 149, rating: 4.5, reviews: 456, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop' },
{ id: 6, name: 'Cotton Casual Shirt', category: 'Shirts', price: 49, rating: 4.4, reviews: 789, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=500&fit=crop' },
{ id: 7, name: 'Organic Coffee Beans', category: 'Foods', price: 24, rating: 4.9, reviews: 2134, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop' },
{ id: 8, name: 'Leather Jacket', category: 'Jackets', price: 299, rating: 4.8, reviews: 1023, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop' },
{ id: 9, name: 'Premium Headphones', category: 'Electronics', price: 299, rating: 4.9, reviews: 3456, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
{ id: 10, name: 'Vitamin C Cream', category: 'Skincare', price: 65, rating: 4.6, reviews: 678, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop' },
{ id: 11, name: 'Sneakers Classic', category: 'Shoes', price: 89, rating: 4.5, reviews: 1234, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop' },
{ id: 12, name: 'Desk Fan Mini', category: 'Fans', price: 39, rating: 4.3, reviews: 234, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop' },
];

export default function Marketplace() {
const [menuOpen, setMenuOpen] = useState(false);
const [selectedCategory, setSelectedCategory] = useState('All');
const [searchQuery, setSearchQuery] = useState('');

const filteredProducts = products.filter(product => {
const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
return matchesCategory && matchesSearch;
});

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
<button className="relative">
<ShoppingCart size={24} />
<span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
3
</span>
</button>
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
    <div className="max-w-7xl mx-auto">
      <h1 className="text-6xl md:text-8xl font-light mb-6 tracking-tight">
        Marketplace
      </h1>
      <p className="text-xl text-gray-600 font-light max-w-2xl">
        Discover curated products across multiple categories. Quality meets style.
      </p>
    </div>
  </section>

  {/* Search Bar */}
  <section className="px-6 pb-12">
    <div className="max-w-7xl mx-auto">
      <div className="relative">
        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-16 pr-6 py-5 border border-gray-200 rounded-2xl text-lg focus:outline-none focus:border-black transition-colors"
        />
        <button className="absolute right-6 top-1/2 transform -translate-y-1/2 flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
          <Filter size={20} />
          Filters
        </button>
      </div>
    </div>
  </section>

  {/* Categories Grid */}
  <section className="px-6 pb-20">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-light">Shop by Category</h2>
        <button
          onClick={() => setSelectedCategory('All')}
          className={`text-sm ${selectedCategory === 'All' ? 'text-black font-semibold' : 'text-gray-600'}`}
        >
          View All
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            className={`group relative overflow-hidden rounded-2xl aspect-square transition-all duration-500 ${
              selectedCategory === category.name ? 'ring-4 ring-black' : ''
            }`}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-light mb-1">{category.name}</h3>
              <p className="text-sm text-gray-300">{category.count} items</p>
            </div>
            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={20} className="text-white" />
            </div>
          </button>
        ))}
      </div>
    </div>
  </section>

  {/* Products Grid */}
  <section className="px-6 pb-20">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-light">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory}
        </h2>
        <p className="text-sm text-gray-600">{filteredProducts.length} products</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              <button className="absolute top-4 right-4 bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110">
                <ShoppingCart size={20} />
              </button>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{product.category}</p>
              <h3 className="text-lg font-light mb-2 group-hover:text-gray-600 transition-colors">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-yellow-400 ml-1">★</span>
                </div>
                <span className="text-xs text-gray-500">({product.reviews})</span>
              </div>
              <p className="text-xl font-semibold">${product.price}</p>
            </div>
          </div>
        ))}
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