/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, User, Search, Menu, X, LogOut, Sliders } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store';
import { setSearchQuery } from '../store/productsSlice';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const searchQuery = useAppSelector((state) => state.products.searchQuery);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Store', path: '/store' },
    { name: 'Wishlist', path: '/wishlist' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
    if (location.pathname !== '/store') {
      navigate('/store');
    }
  };

  const clearSearch = () => {
    dispatch(setSearchQuery(''));
    setIsSearchExpanded(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neutral-200/65 bg-white/75 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-neutral-950 font-sans tracking-tight font-medium text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-neutral-950 text-white font-semibold shadow-sm">A</span>
              <span className="font-semibold uppercase tracking-wider text-sm font-mono">AeroStore</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-neutral-950 ${
                    isActive ? 'text-neutral-950 font-semibold' : 'text-neutral-500'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Expanded Search Input */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {isSearchExpanded && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    type="text"
                    placeholder="Search Aero products..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="h-9 rounded-full bg-neutral-100 pl-4 pr-8 text-xs font-medium outline-none border border-neutral-200/50 focus:bg-white focus:border-neutral-900 transition-colors mr-2 text-neutral-800"
                    autoFocus
                  />
                )}
              </AnimatePresence>
              <button
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className="text-neutral-500 hover:text-neutral-950 cursor-pointer p-1"
                aria-label="Search"
              >
                {isSearchExpanded ? (
                  <X className="h-4.5 w-4.5" onClick={clearSearch} />
                ) : (
                  <Search className="h-4.5 w-4.5" />
                )}
              </button>
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative text-neutral-500 hover:text-neutral-950 p-1">
              <Heart className="h-4.5 w-4.5" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[9px] font-bold text-white font-mono"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative text-neutral-500 hover:text-neutral-950 p-1">
              <ShoppingBag className="h-4.5 w-4.5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[9px] font-bold text-white font-mono"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {/* Account Dashboard Link / Login */}
            <Link
              to={isLoggedIn ? '/dashboard' : '/login'}
              className="flex items-center space-x-1 sm:space-x-2 text-neutral-500 hover:text-neutral-950 p-1"
            >
              {isLoggedIn && user ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-5.5 w-5.5 rounded-full object-cover border border-neutral-200"
                />
              ) : (
                <User className="h-4.5 w-4.5" />
              )}
            </Link>
          </div>

          {/* Mobile Menu & Action Icons */}
          <div className="flex md:hidden items-center space-x-4">
            {/* Search Toggle for Mobile */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchExpanded(!isSearchExpanded);
                if (location.pathname !== '/store') {
                  navigate('/store');
                }
              }}
              className="text-neutral-500 hover:text-neutral-900"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart for Mobile */}
            <Link to="/cart" className="relative text-neutral-500 hover:text-neutral-900">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[8px] font-bold text-white font-mono">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-neutral-500 hover:text-neutral-900 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Input Overlay */}
      {isSearchExpanded && (
        <div className="block md:hidden border-t border-neutral-100 bg-white p-3 shadow-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search product name, categories..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full h-10 rounded-lg bg-neutral-100 pl-10 pr-4 text-xs font-medium outline-none border border-neutral-200"
            />
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
            {searchQuery && (
              <X className="absolute right-3.5 top-3 h-4 w-4 text-neutral-400 cursor-pointer" onClick={clearSearch} />
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-neutral-200 bg-white shadow-lg overflow-hidden"
          >
            <div className="space-y-1 px-4 py-3 pb-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                      isActive ? 'bg-neutral-50 text-neutral-950 font-semibold' : 'text-neutral-500'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="border-t border-neutral-100 pt-3 mt-3 px-3 flex items-center justify-between">
                <Link
                  to={isLoggedIn ? '/dashboard' : '/login'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 text-sm font-medium text-neutral-600"
                >
                  {isLoggedIn && user ? (
                    <>
                      <img src={user.avatar} alt={user.name} className="h-7 w-7 rounded-full object-cover" />
                      <div>
                        <p className="font-semibold text-neutral-900 leading-none">{user.name}</p>
                        <p className="text-[10px] text-neutral-400 mt-1">{user.email}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <User className="h-5 w-5 text-neutral-400" />
                      <span>Login / Register</span>
                    </>
                  )}
                </Link>
                {isLoggedIn && (
                  <Link
                    to="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="relative text-neutral-500 hover:text-neutral-900 p-2"
                  >
                    <Heart className="h-5 w-5" />
                    {wishlistCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 text-[8px] font-bold text-white font-mono">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
