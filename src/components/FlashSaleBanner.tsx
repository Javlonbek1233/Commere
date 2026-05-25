/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Radio, ChevronRight, Zap } from 'lucide-react';

export default function FlashSaleBanner() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 58 });

  useEffect(() => {
    // Generate static target for "end of day" to prevent jumpiness, or decrement simple seconds
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset countdown
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNum = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="relative overflow-hidden rounded-3xl bg-neutral-950 px-6 py-8 md:py-10 md:px-12 text-white">
      {/* Absolute Decorative Glow */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-indigo-505/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-rose-505/20 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Info detail */}
        <div className="space-y-4 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-rose-400 font-medium">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-450 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-xs uppercase tracking-widest font-mono font-bold flex items-center gap-1">
              <Zap className="h-3 w-3 fill-rose-400" />
              Limited Flash Launch
            </span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight font-sans">
            AeroPhone 15 Ultra. <br className="hidden sm:inline"/>
            Now <span className="text-rose-450 font-extrabold">$200 OFF</span> with Titanium Case.
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg leading-relaxed">
            Get 17% immediate savings on our flagship titanium smartphone. Comes with next-generation optical lenses and free standard premium shipping.
          </p>
        </div>

        {/* Clock & Action button */}
        <div className="flex flex-col items-center gap-6 bg-white/5 border border-white/15 p-6 rounded-2xl backdrop-blur-sm shadow-xl min-w-[280px]">
          <div className="space-y-1 text-center">
            <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono font-semibold">Offer Expires In</span>
            <div className="flex items-center space-x-2 text-2xl font-bold font-mono">
              <div className="flex flex-col items-center">
                <span className="bg-neutral-900 rounded-lg px-2.5 py-1.5 border border-white/5 text-rose-400 min-w-[45px] text-center">{formatNum(timeLeft.hours)}</span>
                <span className="text-[9px] text-neutral-400 mt-1 uppercase font-semibold">Hours</span>
              </div>
              <span className="text-neutral-500 pb-5">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-neutral-900 rounded-lg px-2.5 py-1.5 border border-white/5 text-rose-400 min-w-[45px] text-center">{formatNum(timeLeft.minutes)}</span>
                <span className="text-[9px] text-neutral-400 mt-1 uppercase font-semibold">Mins</span>
              </div>
              <span className="text-neutral-500 pb-5">:</span>
              <div className="flex flex-col items-center">
                <span className="bg-neutral-900 rounded-lg px-2.5 py-1.5 border border-white/5 text-rose-400 min-w-[45px] text-center">{formatNum(timeLeft.seconds)}</span>
                <span className="text-[9px] text-neutral-400 mt-1 uppercase font-semibold">Secs</span>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/product/prod-phone')}
            className="w-full h-11 rounded-xl bg-white text-neutral-950 text-xs font-semibold shadow-md transition-all hover:bg-neutral-100 flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <span>Claim This Deal</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>

      </div>
    </div>
  );
}
