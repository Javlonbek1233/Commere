/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, Star, Info } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist } from '../store/wishlistSlice';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const wishlist = useAppSelector((state) => state.wishlist.items);
  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock > 0) {
      dispatch(addToCart({ product, quantity: 1 }));
    }
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const currentPrice = product.discountPrice || product.price;

  return (
    <motion.div
      onClick={handleCardClick}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-neutral-200/50 p-4 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      
      {/* Upper Media Block */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-50 flex items-center justify-center mb-4">
        <motion.img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Action Buttons Layer */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          {/* Sale tag */}
          {product.isFlashSale && product.discountPercentage ? (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase font-mono">
              -{product.discountPercentage}%
            </span>
          ) : product.stock <= 5 ? (
            <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase font-mono">
              Limited Stock
            </span>
          ) : (
            <div />
          )}

          {/* Wishlist Heart */}
          <button
            onClick={handleToggleWishlist}
            className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border bg-white shadow-sm transition-all focus:outline-none ${
              isInWishlist
                ? 'border-rose-100 text-rose-500 bg-rose-50'
                : 'border-neutral-100 text-neutral-400 hover:text-neutral-900 hover:scale-105'
            }`}
            aria-label="Wishlist toggle"
          >
            <Heart className={`h-4.5 w-4.5 ${isInWishlist ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Hover quick overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="flex items-center space-x-1.5 rounded-full bg-white/95 backdrop-blur-md px-4 py-2 text-xs font-semibold text-neutral-900 border border-neutral-100 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all hover:bg-neutral-950 hover:text-white disabled:bg-neutral-100 disabled:text-neutral-450 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
            <span className="capitalize">{product.category}</span>
            <div className="flex items-center space-x-0.5">
              <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>
          <h3 className="text-sm font-semibold tracking-tight text-neutral-900 line-clamp-1 group-hover:text-neutral-950 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed h-[36px]">
            {product.description}
          </p>
        </div>

        {/* Pricing & Stock indicators */}
        <div className="flex items-end justify-between pt-4 mt-auto border-t border-neutral-100/80">
          <div className="flex flex-col">
            {product.discountPrice ? (
              <div className="flex items-baseline space-x-2">
                <span className="text-base font-bold text-neutral-900">${product.discountPrice}</span>
                <span className="text-xs text-neutral-400 line-through">${product.price}</span>
              </div>
            ) : (
              <span className="text-base font-bold text-neutral-900">${product.price}</span>
            )}
          </div>
          <span className="text-[10px] text-neutral-400 font-mono">
            {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
          </span>
        </div>
      </div>

    </motion.div>
  );
}
