/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Check, Heart, Shield, RotateCcw, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const footerLinks = {
    explore: [
      { name: 'Store Catalog', path: '/store' },
      { name: 'Featured Products', path: '/' },
      { name: 'Hot Deals', path: '/store' },
      { name: 'What’s New', path: '/' },
    ],
    account: [
      { name: 'Profile Summary', path: '/dashboard' },
      { name: 'Purchase History', path: '/dashboard' },
      { name: 'My Wishlist', path: '/wishlist' },
      { name: 'Saved Addresses', path: '/dashboard' },
    ],
    support: [
      { name: 'Shipping Policies', path: '/' },
      { name: 'Warranty Support', path: '/' },
      { name: 'Request Returns', path: '/' },
      { name: 'Contact Service', path: '/' },
    ],
  };

  return (
    <footer className="w-full bg-neutral-50/70 border-t border-neutral-200/80 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Support Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-neutral-200/50 mb-12">
          <div className="flex items-start space-x-3.5">
            <div className="flex-shrink-0 p-2 rounded-xl bg-neutral-100 text-neutral-900 border border-neutral-200/20">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 font-mono">Complimentary Courier</h4>
              <p className="text-xs text-neutral-500 mt-1">Standard trackable dispatch on all purchase baskets and orders. Next day delivery available.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3.5">
            <div className="flex-shrink-0 p-2 rounded-xl bg-neutral-100 text-neutral-900 border border-neutral-200/20">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 font-mono">14-Day Returns</h4>
              <p className="text-xs text-neutral-500 mt-1">Hassle-free shipping back to our studio. Restocking or refund processing takes less than 3 days.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3.5">
            <div className="flex-shrink-0 p-2 rounded-xl bg-neutral-100 text-neutral-900 border border-neutral-200/20">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 font-mono">Full Aero Warranty</h4>
              <p className="text-xs text-neutral-500 mt-1">Two years parts and software safety coverage. Instantly book appointments online.</p>
            </div>
          </div>
        </div>

        {/* Mid block: Links & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-8 pb-12 mb-12 border-b border-neutral-200/50">
          
          {/* Logo & Subscription */}
          <div className="lg:col-span-3 space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-neutral-950 font-sans tracking-tight font-medium text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-neutral-950 text-white font-semibold shadow-sm text-sm">A</span>
              <span className="font-semibold uppercase tracking-wider text-sm font-mono">AeroStore</span>
            </Link>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-sm">
              Discover clean engineering, meticulous tactile precision, and a seamless technological experience curated into beautiful devices.
            </p>

            {/* Newsletter input */}
            <div className="max-w-sm">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-2.5 font-mono">Subscribe to details</h5>
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  disabled={isSubscribed}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 rounded-full bg-white border border-neutral-200/80 px-4 pr-12 text-xs font-medium text-neutral-800 placeholder-neutral-400 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all disabled:bg-neutral-100"
                />
                <button
                  type="submit"
                  disabled={isSubscribed}
                  className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-white transition-all hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-400 cursor-pointer"
                >
                  <AnimatePresence mode="wait">
                    {isSubscribed ? (
                      <motion.div
                        key="check"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="text-emerald-500"
                      >
                        <Check className="h-4 w-4" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="send"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                      >
                        <Send className="h-3.5 w-3.5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </form>
              <AnimatePresence>
                {isSubscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] text-emerald-600 font-medium mt-1.5 ml-2"
                  >
                    Successfully joined Aero Communications. Check your inbox soon!
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-3 grid grid-cols-3 gap-6">
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Category</h5>
              <ul className="space-y-2.5">
                {footerLinks.explore.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-xs text-neutral-500 hover:text-neutral-950 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Account</h5>
              <ul className="space-y-2.5">
                {footerLinks.account.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-xs text-neutral-500 hover:text-neutral-950 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-neutral-900 mb-4 font-mono">Aero care</h5>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-xs text-neutral-500 hover:text-neutral-950 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Lower footprint */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-neutral-400 font-mono">
            &copy; {new Date().getFullYear()} AeroStore Inc. All rights reserved. Built with precision and care.
          </p>
          <div className="flex items-center space-x-1 text-[10px] text-neutral-400">
            <span>Engineered in California with</span>
            <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
            <span>for pure minimalism.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
