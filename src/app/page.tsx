'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, Apple } from 'lucide-react';
import Link from 'next/link';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

if (typeof window !== 'undefined') {
gsap.registerPlugin(ScrollTrigger);
}

const Home = () => {
const [menuOpen, setMenuOpen] = useState(false);
const [scrollY, setScrollY] = useState(0);
const [loading, setLoading] = useState(true);
const [teardownComplete, setTeardownComplete] = useState(false);

// State for iPhone animation stages
const [currentStage, setCurrentStage] = useState(0);
const [overlayOpacity, setOverlayOpacity] = useState(1);

// iPhone Model Refs
const iphoneMountRef = useRef<HTMLDivElement>(null);
const sceneRef = useRef<THREE.Scene | null>(null);
const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
const phoneRef = useRef<THREE.Group | null>(null);
const mixerRef = useRef<THREE.AnimationMixer | null>(null);
const animationRef = useRef<THREE.AnimationAction | null>(null);
const frameRef = useRef<number | null>(null);
const mouseRef = useRef({ isDown: false, startX: 0, startY: 0, rotationY: 0, rotationX: 0 });
const [iphoneLoading, setIphoneLoading] = useState(true);

const leftSpecs = [
'6.7" Super Retina XDR Display',
'A20 Pro Chip',
'48MP Main Camera',
'12MP Ultra Wide Camera',
'LiDAR Scanner'
];

const rightSpecs = [
'5G Connectivity',
'MagSafe Charging',
'Ceramic Shield Front',
'Stainless Steel Frame',
'IP68 Water Resistance'
];

// Category items with images
const categoryItems = [
{ id: 1, name: 'Wireless Earbuds Pro', category: 'Electronics', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=500&fit=crop', price: '199' },
    { id: 2, name: 'Smart Watch Elite', category: 'Electronics', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=500&fit=crop', price: '399' },
{ id: 3, name: 'Premium Headphones', category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop', price: '299' },
    { id: 4, name: 'Vintage Camera', category: 'Photography', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=500&fit=crop', price: '899' },
{ id: 5, name: 'Designer Backpack', category: 'Fashion', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop', price: '159' },
    { id: 6, name: 'Running Shoes', category: 'Sports', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop', price: '129' },
{ id: 7, name: 'Coffee Maker Deluxe', category: 'Home', image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=500&fit=crop', price: '249' },
    { id: 8, name: 'Desk Lamp Modern', category: 'Home', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=500&fit=crop', price: '89' },
{ id: 9, name: 'Leather Wallet', category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=500&fit=crop', price: '79' },
    { id: 10, name: 'Sunglasses Classic', category: 'Fashion', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop', price: '149' },
{ id: 11, name: 'Portable Speaker', category: 'Audio', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=500&fit=crop', price: '99' },
    { id: 12, name: 'Yoga Mat Premium', category: 'Sports', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=500&fit=crop', price: '59' },
];

// Duplicate for infinite scroll
const topRowItems = [...categoryItems, ...categoryItems, ...categoryItems];
const bottomRowItems = [...categoryItems.reverse(), ...categoryItems, ...categoryItems];

useEffect(() => {
const handleScroll = () => setScrollY(window.scrollY);
window.addEventListener('scroll', handleScroll);
setTimeout(() => setLoading(false), 2000);

return () => {
  window.removeEventListener('scroll', handleScroll);
};
}, []);

// Three.js Setup for iPhone
useEffect(() => {
if (!iphoneMountRef.current) return;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);
sceneRef.current = scene;

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 5);
cameraRef.current = camera;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.outputColorSpace = THREE.SRGBColorSpace;
iphoneMountRef.current.appendChild(renderer.domElement);
rendererRef.current = renderer;

// Enhanced lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
keyLight.position.set(5, 5, 5);
keyLight.castShadow = true;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 2.2);
fillLight.position.set(-5, 0, 3);
scene.add(fillLight);

const rimLight = new THREE.PointLight(0xffffff, 2.5);
rimLight.position.set(0, 3, -3);
scene.add(rimLight);

const topLight = new THREE.DirectionalLight(0xffffff, 1.5);
topLight.position.set(0, 10, 0);
scene.add(topLight);

const bottomLight = new THREE.DirectionalLight(0xffffff, 1.2);
bottomLight.position.set(0, -10, 0);
scene.add(bottomLight);

const phoneGroup = new THREE.Group();
phoneGroup.scale.set(1, 1, 1);
phoneRef.current = phoneGroup;
scene.add(phoneGroup);

// Load Model
const loader = new GLTFLoader();
loader.load(
  '/models/iphone_12.glb',
  (gltf) => {
    const model = gltf.scene;

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = 3.5 / size.y;
    model.scale.set(scale, scale, scale);

    const center = box.getCenter(new THREE.Vector3());
    model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

    model.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(mat => {
              mat.needsUpdate = true;
              if (mat.color) {
                const brightness = (mat.color.r + mat.color.g + mat.color.b) / 3;
                if (brightness < 0.3) mat.color.multiplyScalar(2.0);
              }
            });
          } else {
            child.material.needsUpdate = true;
            if (child.material.color) {
              const brightness = (child.material.color.r + child.material.color.g + child.material.color.b) / 3;
              if (brightness < 0.3) child.material.color.multiplyScalar(2.0);
            }
          }
        }
      }
    });

    phoneGroup.add(model);

    if (gltf.animations && gltf.animations.length > 0) {
      const mixer = new THREE.AnimationMixer(model);
      mixerRef.current = mixer;
      const action = mixer.clipAction(gltf.animations[0]);
      action.paused = true;
      action.play();
      animationRef.current = action;
    }

    setTimeout(() => setIphoneLoading(false), 1000);
  },
  undefined,
  (error) => {
    console.error('Model load failed:', error);
    setIphoneLoading(false);
  }
);

// Mouse Controls
const handleMouseDown = (e: MouseEvent) => {
  mouseRef.current.isDown = true;
  mouseRef.current.startX = e.clientX;
  mouseRef.current.startY = e.clientY;
  e.preventDefault();
};

const handleMouseMove = (e: MouseEvent) => {
  if (!mouseRef.current.isDown || !phoneRef.current) return;
  
  const deltaX = e.clientX - mouseRef.current.startX;
  const deltaY = e.clientY - mouseRef.current.startY;
  
  mouseRef.current.rotationY += deltaX * 0.01;
  mouseRef.current.rotationX -= deltaY * 0.01;
  mouseRef.current.rotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, mouseRef.current.rotationX));
  
  phoneRef.current.rotation.y = mouseRef.current.rotationY;
  phoneRef.current.rotation.x = mouseRef.current.rotationX;
  
  mouseRef.current.startX = e.clientX;
  mouseRef.current.startY = e.clientY;
};

const handleMouseUp = () => {
  mouseRef.current.isDown = false;
};

window.addEventListener('mousedown', handleMouseDown);
window.addEventListener('mousemove', handleMouseMove);
window.addEventListener('mouseup', handleMouseUp);

const animate = () => {
  frameRef.current = requestAnimationFrame(animate);
  
  if (mixerRef.current) {
    mixerRef.current.update(0.016);
  }
  
  renderer.render(scene, camera);
};
animate();

const handleResize = () => {
  if (!cameraRef.current || !rendererRef.current) return;
  cameraRef.current.aspect = window.innerWidth / window.innerHeight;
  cameraRef.current.updateProjectionMatrix();
  rendererRef.current.setSize(window.innerWidth, window.innerHeight);
};
window.addEventListener('resize', handleResize);

return () => {
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('mousedown', handleMouseDown);
  window.removeEventListener('mousemove', handleMouseMove);
  window.removeEventListener('mouseup', handleMouseUp);
  if (frameRef.current) cancelAnimationFrame(frameRef.current);
  if (iphoneMountRef.current && renderer.domElement) {
    iphoneMountRef.current.removeChild(renderer.domElement);
  }
  renderer.dispose();
};
}, []);

// GSAP Scroll Animation
useEffect(() => {
if (!phoneRef.current || !animationRef.current || iphoneLoading) return;

ScrollTrigger.getAll().forEach(trigger => trigger.kill());

const animDuration = animationRef.current.getClip().duration;
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: iphoneMountRef.current,
    start: "top top",
    end: "+=3000px", 
    scrub: 1.5, 
    pin: true,
    pinSpacing: false,
    onUpdate: (self) => {
      const progress = self.progress;

      if (progress < 0.2) {
        setCurrentStage(0);
        setOverlayOpacity(1);
      } else if (progress < 0.4) {
        setCurrentStage(1);
        setOverlayOpacity(1);
      } else if (progress < 0.6) {
        setCurrentStage(2);
        setOverlayOpacity(1);
        
        if (mixerRef.current && animationRef.current) {
          const teardownProgress = (progress - 0.2) / 0.2;
          const targetTime = teardownProgress * animDuration;
          
          animationRef.current.time = targetTime;
          animationRef.current.paused = false;
          mixerRef.current.update(0);
          
          if (teardownProgress >= 0.98) {
            setTeardownComplete(true);
          }
        }
      } else if (progress < 0.8) {
        setCurrentStage(3);
        setOverlayOpacity(1);
      } else {
        setCurrentStage(3);
        const fadeProgress = (progress - 0.8) / 0.2;
        setOverlayOpacity(1 - fadeProgress);
      }
    }
  }
});

tl.to(phoneRef.current.position, {
  x: 1.5,
  duration: 0.4,
  ease: "power2.inOut"
}, 0.2);

tl.to(phoneRef.current.rotation, {
  x: -Math.PI / 3,
  y: Math.PI / 6,
  duration: 0.4,
  ease: "power2.inOut"
}, 0.2);

tl.to(phoneRef.current.position, {
  x: 0,
  y: 0,
  duration: 0.4,
  ease: "power2.inOut"
}, 0.6);

tl.to(phoneRef.current.rotation, {
  x: 0,
  y: 0,
  duration: 0.4,
  ease: "power2.inOut"
}, 0.6);

tl.to(phoneRef.current.scale, {
  x: 0.5,
  y: 0.5,
  z: 0.5,
  duration: 0.4,
  ease: "power2.in"
}, 0.8);

return () => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
};
}, [iphoneLoading]);

return (
<div className="bg-black text-white overflow-x-hidden">
{/* Loading Screen */}
<div className={`fixed inset-0 bg-black z-50 flex items-center justify-center transition-opacity duration-1000 ${loading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
<div className="text-6xl font-light tracking-wider animate-pulse">ZORA</div>
</div>

  {/* Navigation */}
  <nav className="fixed top-0 w-full z-40 px-8 py-6 flex justify-between items-center mix-blend-difference">
    <Link href="/" className="text-2xl font-light tracking-wider hover:text-gray-300 transition-colors">
      ZORA
    </Link>
    <button onClick={() => setMenuOpen(!menuOpen)} className="text-white">
      {menuOpen ? <X size={32} /> : <Menu size={32} />}
    </button>
  </nav>

  {/* Full Screen Menu */}
  <div className={`fixed inset-0 bg-black z-30 flex items-center justify-center transition-all duration-700 ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
    <div className="text-center space-y-8">
      {[
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/marketplace' },
        { name: 'Services', href: '/service' },
        { name: 'Payment', href: '/payment' },
        { name: 'About', href: '/about' }
      ].map((item, i) => (
        <Link
          key={item.name}
          href={item.href}
          onClick={() => setMenuOpen(false)}
          className="block text-6xl font-light hover:text-gray-400 transition-all duration-300"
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

  {/* iPhone Showcase Section */}
  <section id="iphone-17" className="relative w-full overflow-hidden" style={{ height: '400vh', background: '#0a0a0a' }}>
    {iphoneLoading && (
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
        <div className="text-white text-2xl font-light tracking-wider animate-pulse">
          Loading Experience...
        </div>
      </div>
    )}

    <div ref={iphoneMountRef} className="fixed inset-0" style={{ pointerEvents: 'auto', touchAction: 'none' }} />

    <div style={{ opacity: overlayOpacity, transition: 'opacity 1s ease-out' }}>
      {/* Stage 0: Intro Center */}
      <div className={`fixed inset-0 z-10 flex items-center justify-center transition-all duration-1000 ${currentStage === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 tracking-wide">
            iPhone 17 Pro
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Experience the future
          </p>
        </div>
      </div>

      {/* Stage 1: Split Layout */}
      <div className={`fixed inset-0 z-10 flex items-center transition-all duration-1000 ${currentStage === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="w-1/2 pl-16">
          <div className="max-w-lg">
            <h2 className="text-4xl md:text-6xl font-light text-white mb-8 leading-tight">
              Introducing<br/>iPhone 17 Pro
            </h2>
            <p className="text-lg text-gray-300 font-light leading-relaxed mb-8">
              The most advanced iPhone ever. Featuring breakthrough technology and revolutionary design.
            </p>
            <div className="text-sm text-gray-500 uppercase tracking-wider">
              Scroll to explore • Drag to inspect
            </div>
          </div>
        </div>
      </div>

      {/* Stage 2: Precision Engineering */}
      <div className={`fixed inset-0 z-10 flex items-center justify-center transition-all duration-1000 ${currentStage === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="text-center max-w-4xl px-8">
          <h2 className="text-5xl md:text-7xl font-light text-white mb-8 tracking-wide">
            Precision Engineering
          </h2>
          <p className="text-xl text-gray-300 font-light leading-relaxed">
            Every component meticulously crafted.<br/>Watch innovation unfold.
          </p>
        </div>
      </div>

      {/* Stage 3: Specs + CTA */}
      <div className={`fixed inset-0 z-10 transition-all duration-1000 ${currentStage === 3 && teardownComplete ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute left-8 md:left-16 top-1/2 transform -translate-y-1/2 max-w-sm">
          <h3 className="text-xl font-light mb-6 text-gray-300 tracking-wider">DISPLAY & CAMERA</h3>
          <div className="space-y-3">
            {leftSpecs.map((spec, i) => (
              <div key={i} className="text-sm font-light border-l-2 border-white pl-4 py-1">
                {spec}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute right-8 md:right-16 top-1/2 transform -translate-y-1/2 max-w-sm text-right">
          <h3 className="text-xl font-light mb-6 text-gray-300 tracking-wider">FEATURES</h3>
          <div className="space-y-3">
            {rightSpecs.map((spec, i) => (
              <div key={i} className="text-sm font-light border-r-2 border-white pr-4 py-1">
                {spec}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 text-center">
          <div className="mb-6 flex justify-center gap-3">
            <span className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold text-sm">
              15% OFF
            </span>
            <span className="px-6 py-2 bg-gray-800 text-white rounded-full font-semibold text-sm flex items-center gap-2">
              <Apple size={16} />
              Apple Pay
            </span>
          </div>
          <button className="px-16 py-4 bg-white text-black hover:bg-gray-200 transition-all duration-500 tracking-wider font-semibold text-lg rounded-full">
            ORDER NOW
          </button>
          <p className="text-gray-500 text-sm mt-4">Limited time offer</p>
        </div>
      </div>
    </div>

    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full" style={{ opacity: overlayOpacity }}>
      <div className="text-white text-sm font-light">
        Stage {currentStage + 1}/4 • Scroll to continue
      </div>
    </div>
  </section>

  {/* Categories Section with Infinite Scroll */}
  <section className="relative bg-white py-32 overflow-hidden">
    <div className="mb-16 text-center px-8">
      <h2 className="text-5xl md:text-7xl font-light text-black mb-4 tracking-wide">
        Explore Our Collection
      </h2>
      <p className="text-xl text-gray-600 font-light mb-8">
        Curated items for your lifestyle
      </p>
      <Link 
        href="/marketplace"
        className="inline-block px-12 py-4 bg-black text-white hover:bg-gray-800 transition-all duration-300 tracking-wider font-semibold text-lg rounded-full"
      >
        Explore Products
      </Link>
    </div>

    {/* Top Row - Scrolling Right */}
    <div className="relative mb-8 overflow-hidden">
      <div className="flex gap-6 animate-scroll-right">
        {topRowItems.map((item, index) => (
          <div
            key={`top-${index}`}
            className="flex-shrink-0 w-80 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-light mb-2 text-gray-300">{item.category}</p>
                <h3 className="text-2xl font-light mb-2">{item.name}</h3>
                <p className="text-xl font-semibold">{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Bottom Row - Scrolling Left */}
    <div className="relative overflow-hidden">
      <div className="flex gap-6 animate-scroll-left">
        {bottomRowItems.map((item, index) => (
          <div
            key={`bottom-${index}`}
            className="flex-shrink-0 w-80 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-light mb-2 text-gray-300">{item.category}</p>
                <h3 className="text-2xl font-light mb-2">{item.name}</h3>
                <p className="text-xl font-semibold">{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Footer */}
  <footer className="py-12 px-8 border-t border-gray-800 bg-black">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-2xl font-light tracking-wider">ZORA</div>
      <div className="flex gap-8 text-sm text-gray-400">
        <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
        <Link href="/service" className="hover:text-white transition-colors">Services</Link>
        <Link href="/payment" className="hover:text-white transition-colors">Payment</Link>
      </div>
    </div>
  </footer>

  {/* Animations */}
  <style jsx>{`
    @keyframes scroll-right {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }

    @keyframes scroll-left {
      0% {
        transform: translateX(-33.333%);
      }
      100% {
        transform: translateX(0);
      }
    }

    .animate-scroll-right {
      animation: scroll-right 40s linear infinite;
    }

    .animate-scroll-left {
      animation: scroll-left 40s linear infinite;
    }

    .animate-scroll-right:hover,
    .animate-scroll-left:hover {
      animation-play-state: paused;
    }
  `}</style>
</div>
);
};

export default Home;