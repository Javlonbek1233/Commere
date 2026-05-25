/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SlidersHorizontal, ArrowUpDown, DollarSign, RotateCcw } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../store';
import { setSelectedCategory, setPriceRange, setSortBy, resetFilters } from '../store/productsSlice';
import { CATEGORIES } from '../data';

export default function CategorySidebar() {
  const dispatch = useAppDispatch();
  
  const { selectedCategory, priceRange, sortBy, items } = useAppSelector((state) => state.products);

  // Calculate dynamic product counters for categories
  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return items.length;
    return items.filter((item) => item.category === catId).length;
  };

  const handleCategoryClick = (catId: string) => {
    dispatch(setSelectedCategory(catId));
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    dispatch(setPriceRange({ min: 0, max: val }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSortBy(e.target.value));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="space-y-8 bg-white p-6 rounded-3xl border border-neutral-200/50">
      
      {/* Title block */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="h-4 w-4 text-neutral-900" />
          <h3 className="text-sm font-bold text-neutral-900 font-sans tracking-tight">Catalogs Filter</h3>
        </div>
        <button
          onClick={handleReset}
          className="text-[10px] font-mono font-medium text-neutral-500 hover:text-neutral-950 flex items-center space-x-1 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Sorting options */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest font-mono">Sort Catalogue</label>
        <div className="relative">
          <select
            value={sortBy}
            onChange={handleSortChange}
            className="w-full h-10 rounded-xl bg-neutral-50 text-neutral-800 text-xs font-semibold px-3 py-1.5 border border-neutral-200/50 outline-none focus:border-neutral-900 transition-colors cursor-pointer"
          >
            <option value="featured">Featured Picks</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Average Rating Stars</option>
          </select>
        </div>
      </div>

      {/* Categories choices */}
      <div className="space-y-3">
        <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest font-mono">Categories</label>
        <div className="flex flex-col space-y-1.5">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const cnt = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-full flex items-center justify-between text-left text-xs px-3 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'bg-neutral-900 font-bold text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
                }`}
              >
                <span className="font-medium tracking-tight">{cat.name}</span>
                <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${isActive ? 'bg-white/15 text-white' : 'bg-neutral-150 text-neutral-500'}`}>
                  {cnt}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3 pb-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest font-mono">Price Bound</label>
          <span className="text-xs font-bold text-neutral-800 font-mono">${priceRange.max}</span>
        </div>
        <input
          type="range"
          min="0"
          max="3000"
          step="50"
          value={priceRange.max}
          onChange={handlePriceChange}
          className="w-full accent-neutral-950 h-1 bg-neutral-150 rounded-lg cursor-pointer"
        />
        <div className="flex items-center justify-between text-[10px] text-neutral-400 font-mono">
          <span>$0</span>
          <span>Max: $3,000</span>
        </div>
      </div>

    </div>
  );
}
