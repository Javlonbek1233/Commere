/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Star, LayoutGrid, Cpu, Headphones, Smartphone } from 'lucide-react';
import { useAppSelector } from '../store';
import HeroSlider from '../components/HeroSlider';
import FlashSaleBanner from '../components/FlashSaleBanner';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const navigate = useNavigate();
  const products = useAppSelector((state) => state.products.items);
  
  // Filter products by featured or just take the top 4
  const featuredProducts = products.filter((item) => item.isFeatured).slice(0, 4);

  // Take some real customer testimonials from products
  const testimonials = [
    {
      name: 'Alexander Wright',
      role: 'Creative Director',
      comment: 'The AeroBook Pro coordinates my entire rendering studio seamlessly. The unified architecture handles massive multi-threaded tasks without any lag.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      productName: 'AeroBook Pro 16"'
    },
    {
      name: 'Kaito Sato',
      role: 'Alpinist & Athlete',
      comment: 'AeroWatch Ultra is tough beyond reason. The dual-frequency GPS route tracker guided me out of a zero-visibility storm safely. Unrivaled battery.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      productName: 'AeroWatch Ultra X'
    },
    {
      name: 'Sophia Lindqvist',
      role: 'Lead Architect',
      comment: 'The AeroSound Max ANC silences typing, ventilation and high chatter perfectly. I edit blueprints in complete serenity. Feels like satin.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      productName: 'AeroSound Max Studio'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-16 py-8"
    >
      
      {/* SECTION 1: Featured Slider */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSlider />
      </section>

      {/* SECTION 2: Category Shortcuts */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          
          <div
            onClick={() => navigate('/store')}
            className="group relative h-40 sm:h-44 rounded-3xl border border-neutral-200/50 bg-neutral-50 px-6 py-6 overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-neutral-100/80 text-neutral-900 group-hover:scale-110 transition-transform">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 font-sans tracking-tight">Computing Workstations</h3>
              <p className="text-[10px] sm:text-xs text-neutral-400 mt-0.5">Dual-CPU Performance</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/store')}
            className="group relative h-40 sm:h-44 rounded-3xl border border-neutral-200/50 bg-neutral-50 px-6 py-6 overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-neutral-100/80 text-neutral-900 group-hover:scale-110 transition-transform">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 font-sans tracking-tight">Mobile Devices</h3>
              <p className="text-[10px] sm:text-xs text-neutral-400 mt-0.5">Aerospace Titanium</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/store')}
            className="group relative h-40 sm:h-44 rounded-3xl border border-neutral-200/50 bg-neutral-50 px-6 py-6 overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-neutral-100/80 text-neutral-900 group-hover:scale-110 transition-transform">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 font-sans tracking-tight">Audio Experience</h3>
              <p className="text-[10px] sm:text-xs text-neutral-400 mt-0.5">High-Res Active ANC</p>
            </div>
          </div>

          <div
            onClick={() => navigate('/store')}
            className="group relative h-40 sm:h-44 rounded-3xl border border-neutral-200/50 bg-neutral-100/40 px-6 py-6 overflow-hidden flex flex-col justify-between cursor-pointer transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-950 text-white group-hover:scale-110 transition-transform">
              <LayoutGrid className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-neutral-900 font-sans tracking-tight">Browse All Catalog</h3>
              <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                Shop collection <ArrowRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform" />
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: Flash Sale Area */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FlashSaleBanner />
      </section>

      {/* SECTION 4: Featured Products Catalog */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-955 font-sans">Featured Standouts</h2>
            <p className="text-xs sm:text-sm text-neutral-505">Engineering marvels, hand-picked by our hardware curators.</p>
          </div>
          <button
            onClick={() => navigate('/store')}
            className="group flex items-center space-x-1 font-mono text-xs font-bold text-neutral-900 transition-colors hover:text-neutral-500 cursor-pointer"
          >
            <span>See full collection</span>
            <ArrowRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* 4-col responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 5: Luxury Engineering Details Block */}
      <section className="bg-neutral-50 py-16 border-y border-neutral-200/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="lg:max-w-xl space-y-6">
            <div className="inline-flex items-center space-x-1 rounded-full bg-neutral-150 px-2.5 py-1 text-[10px] font-bold text-neutral-600 uppercase font-mono border border-neutral-200/50">
              <ShieldCheck className="h-3.5 w-3.5 text-neutral-800" />
              <span>Tactile Engineering Pledge</span>
            </div>
            
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 font-sans">
              Meticulous craftsmanship. Down to the physical screws.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">
              We reject modern disposable electronics. Every Aero model features high-integrity aerospace materials, modular sub-components for repair flexibility, and an elegant structural language configured to bring joy back into physical objects.
            </p>

            <ul className="grid grid-cols-2 gap-4 pb-2">
              <li className="space-y-1">
                <h4 className="text-xs font-bold text-neutral-900 font-mono">100% Recycled Metal</h4>
                <p className="text-[11px] text-neutral-500 leading-normal">Premium milled anodized CNC aluminum contours.</p>
              </li>
              <li className="space-y-1">
                <h4 className="text-xs font-bold text-neutral-900 font-mono">2-Year Integrity Shield</h4>
                <p className="text-[11px] text-neutral-500 leading-normal">Comprehensive functional insurance included standard.</p>
              </li>
            </ul>

            <button
              onClick={() => navigate('/store')}
              className="rounded-full bg-neutral-950 text-white hover:bg-neutral-8 bg-neutral-950 hover:bg-neutral-800 px-6 py-3 text-xs font-semibold shadow-sm transition-all focus:outline-none cursor-pointer"
            >
              Meticulous Catalog
            </button>
          </div>

          {/* Decorative design graphic mockup representing minimalist tech */}
          <div className="relative w-full max-w-md lg:max-w-lg aspect-video rounded-3xl overflow-hidden shadow-2xl border border-neutral-200/50 flex items-center justify-center bg-white p-4">
            <img
              src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80"
              alt="Anodized aluminium precision detail"
              className="h-full w-full object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </section>

      {/* SECTION 6: Testimonials list */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 font-sans">In Their Own Words</h2>
          <p className="text-xs sm:text-sm text-neutral-500">Verified buyers share their experience operating Aero systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col justify-between bg-white rounded-3xl border border-neutral-200/50 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                {/* Stars and Product Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-0.5">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[9px] font-semibold text-neutral-450 uppercase font-mono tracking-wider ml-auto">
                    {test.productName}
                  </span>
                </div>
                {/* Comment quote */}
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              {/* User details */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-neutral-100/80 mt-6">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-9 w-9 rounded-full object-cover border border-neutral-200/60"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 leading-none">{test.name}</h4>
                  <span className="text-[10px] text-neutral-400 leading-normal mt-1 block">{test.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}
