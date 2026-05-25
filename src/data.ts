/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All Products', count: 9 },
  { id: 'laptops', name: 'Laptops', count: 2 },
  { id: 'smartphones', name: 'Smartphones', count: 2 },
  { id: 'audio', name: 'Audio', count: 2 },
  { id: 'wearables', name: 'Wearables', count: 2 },
  { id: 'accessories', name: 'Accessories', count: 1 }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-macbook',
    name: 'AeroBook Pro 16"',
    description: 'Our most advanced professional workstation ever, powered by the ultra-efficient M3 chip architecture with a magnificent Liquid Glass Display and up to 22 hours of battery life.',
    details: [
      'Revolutionary M3 Pro 12-core CPU and 18-core GPU engine',
      'Unified architecture supports up to 64GB ultra-fast memory',
      'Magnificent 16.2-inch Liquid Glass panel with 120Hz ProMotion',
      'Breathtaking six-speaker sound system with force-cancelling woofers',
      'Next-generation connectivity featuring three Thunderbolt 4 ports & MagSafe 3'
    ],
    specs: [
      { label: 'Processor', value: 'M3 Pro Chip (12-core CPU, 18-core GPU)' },
      { label: 'Memory', value: '18GB Unified Memory' },
      { label: 'Storage', value: '512GB SuperFast SSD Storage' },
      { label: 'Display Size', value: '16.2" Liquid Glass Retina XDR (3456 x 2234)' },
      { label: 'Battery Life', value: 'Up to 22 hours wireless web browsing' },
      { label: 'Weight', value: '4.7 lbs (2.1 kg)' }
    ],
    price: 2499,
    rating: 4.9,
    reviewsCount: 148,
    category: 'laptops',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 12,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-1',
        userName: 'Alexander Wright',
        rating: 5,
        comment: 'Absolute powerhouse. Editing 4K pro videos is buttery smooth. The Liquid Glass display has unmatched color contrast.',
        date: '2026-04-18'
      },
      {
        id: 'rev-2',
        userName: 'Sophia L.',
        rating: 5,
        comment: 'The battery feels everlasting. Quiet under load, thin, and the keyboard is incredibly tactile. Apple-like build quality indeed.',
        date: '2026-05-10'
      }
    ]
  },
  {
    id: 'prod-phone',
    name: 'AeroPhone 15 Ultra',
    description: 'Forged in aerospace-grade titanium with an advanced 3nm mobile brain, customizable action layout, and a pioneering triple-camera optical zoom.',
    details: [
      'Next-generation 3-nanometer quad-core processor',
      'Incredibly lightweight titanium casing with micro-brushed texture',
      '6.7-inch Always-on Dynamic Retina with responsive 120Hz refresh',
      '48MP main sensor with 5x teleobjective zoom lens',
      'USB-C port with USB 3 speed supporting ProRes direct shooting'
    ],
    specs: [
      { label: 'Material', value: 'Aerospace-Grade Titanium Alloy' },
      { label: 'Chipset', value: 'N3 Extreme Neural Engine' },
      { label: 'Cameras', value: '48MP Main | 12MP Ultra-Wide | 12MP 5x Telephoto' },
      { label: 'Display Size', value: '6.7" OLED Infinite View Display' },
      { label: 'Storage Options', value: '256GB / 512GB / 1TB' },
      { label: 'Water Resistance', value: 'IP68 certified up to 6 meters' }
    ],
    price: 1199,
    discountPrice: 999,
    isFlashSale: true,
    discountPercentage: 17,
    rating: 4.8,
    reviewsCount: 232,
    category: 'smartphones',
    images: [
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565849904461-09a28b3b4863?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 4,
    reviews: [
      {
        id: 'rev-3',
        userName: 'Marcus Sterling',
        rating: 5,
        comment: 'I am blown away by the titanium build—extremely light. Video quality is studio level. Super fluid UI.',
        date: '2026-05-01'
      },
      {
        id: 'rev-4',
        userName: 'Elena Petrova',
        rating: 4,
        comment: 'Brilliant phone, though I wish charging was even faster. Still, 10/10 screen and macro lens works insanely well.',
        date: '2026-05-14'
      }
    ]
  },
  {
    id: 'prod-max-headphones',
    name: 'AeroSound Max Studio',
    description: 'High-fidelity audio meets industry-leading active noise cancellation. Custom acoustic engine delivers theatrical sound projection right in your area.',
    details: [
      'Custom acoustic driver reproduces deep bass and clean high frequencies',
      'Dual-mic array per cup powers ultra-deep active cancellation',
      'Transparency ambiance mode filters outside sound with absolute realism',
      'Telescoping mesh headband balances weight for lightweight wearing',
      'Up to 30 hours of continuous auditory playback with Fast USB-C juice'
    ],
    specs: [
      { label: 'Acoustics', value: '40mm Custom Dynamic Transducers' },
      { label: 'Noise Control', value: 'Adaptive Hybrid Active Cancellation' },
      { label: 'Bluetooth Codec', value: 'AAC | aptX Adaptive | Low Latency' },
      { label: 'Battery Life', value: 'Up to 30 hours (ANC activated)' },
      { label: 'Charging Time', value: '10 min charging delivers 4.5 hours play' },
      { label: 'Weight', value: '380 grams' }
    ],
    price: 549,
    rating: 4.7,
    reviewsCount: 94,
    category: 'audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 25,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-5',
        userName: 'David Miller',
        rating: 5,
        comment: 'These sound better than any headphones I’ve owned. The soundstage is wide, and they feel incredibly sturdy.',
        date: '2026-05-02'
      }
    ]
  },
  {
    id: 'prod-watch-ultra',
    name: 'AeroWatch Ultra X',
    description: 'The ultimate sports watch. Engineered with tough titanium, dual-band GPS, 72-hour extended endurance and ocean-safe structural detailing.',
    details: [
      'Corrosion resistant 49mm titanium alloy casing',
      'Blazing display brightness up to 3000 nits',
      'Dual-frequency high precision GPS engine',
      'Integrated siren, diving depth sensor, and route recall safety tracking',
      'Up to 72 hours of cellular backup in low-power utility active mode'
    ],
    specs: [
      { label: 'Case Width', value: '49mm aerospace titanium' },
      { label: 'Display Panel', value: 'Always-On Retina display (3000 nits max)' },
      { label: 'Water Integrity', value: 'WR100 certified up to 100 meters depth' },
      { label: 'GPS Sync', value: 'L1 + L5 precise custom GPS antennas' },
      { label: 'Sensors', value: 'Depth gauge, dual-zone temperature, compass' },
      { label: 'Strap Type', value: 'Breathable fluoroprene loop' }
    ],
    price: 799,
    discountPrice: 699,
    isFlashSale: true,
    discountPercentage: 12,
    rating: 4.9,
    reviewsCount: 112,
    category: 'wearables',
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 8,
    reviews: [
      {
        id: 'rev-6',
        userName: 'Kaito Sato',
        rating: 5,
        comment: 'Took it on a 4-day hike in Patagonia. Battery held up beautifully. Rugged yet looks great under a suit jacket.',
        date: '2026-05-18'
      }
    ]
  },
  {
    id: 'prod-key',
    name: 'Alumikey Minimalist Pro',
    description: 'CNC high-precision aluminum casing keyboard with hot-swappable linear keys, double-shot keycaps, and a soundscape designed for pure sensory typing pleasure.',
    details: [
      'Premium weight solid CNC aluminum heavy-case base',
      'Hot-swappable socket boards support 3-pin and 5-pin MX switches',
      'Custom pre-lubricated velvet silent linear switches',
      'Dual multi-device wireless, Bluetooth, and high-speed custom wire',
      'Acoustic double-layer dampening foam array'
    ],
    specs: [
      { label: 'Layout Config', value: '75% Compact layout (82 Keys)' },
      { label: 'Case Build', value: 'Anodized 6063 Aluminum CNC finished' },
      { label: 'Keycaps', value: 'PBT Double-Shot cherry profile caps' },
      { label: 'Switches', value: 'Pre-lubed AeroVelvet Linear (43g actuate)' },
      { label: 'Backlighting', value: 'South-facing RGB, customizable patterns' },
      { label: 'Battery Capacity', value: '4000mAh rechargeable lithium' }
    ],
    price: 189,
    rating: 4.6,
    reviewsCount: 76,
    category: 'accessories',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 45,
    reviews: [
      {
        id: 'rev-7',
        userName: 'Chloe Fontaine',
        rating: 4,
        comment: 'Sounds absolutely fantastic! Like raindrops. Solid weight. Knocked one star only because the custom configuration software took a bit of learning.',
        date: '2026-04-29'
      }
    ]
  },
  {
    id: 'prod-macstudio',
    name: 'AeroLink Studio Display 27"',
    description: 'A structural graphic landmark. 5K Retina resolution, high-fidelity 12MP camera array, and a six-speaker spatial audio engine.',
    details: [
      '27-inch 5K Retina IPS screen showing 14.7 million pixels',
      '600 nits high brilliance supporting one billion colors P3 standard',
      'Ultra-wide 12MP optic camera with intelligent frame tracking',
      'Three Thunderbolt 4 connection hubs delivering high-speed data & charging'
    ],
    specs: [
      { label: 'Screen Size', value: '27-inch (diagonal) Active View Area' },
      { label: 'Resolution', value: '5K Retina screen (5120 x 2880 pixels)' },
      { label: 'Luminance', value: '600 nits peak' },
      { label: 'Camera Hardware', value: '12MP Ultra Wide with Center Tracking' },
      { label: 'Input/Outputs', value: '1 upstream TB4 (96W power), 3 downstream USB-C' },
      { label: 'Stand Adjustment', value: 'Height & Tilt configurable premium pivot' }
    ],
    price: 1599,
    rating: 4.8,
    reviewsCount: 81,
    category: 'laptops',
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 14,
    reviews: [
      {
        id: 'rev-8',
        userName: 'Benjamin Vance',
        rating: 5,
        comment: 'Sleek metal finishes, flawless panel unity, and charging my laptop directly through the TB4 wire is so convenient.',
        date: '2026-05-11'
      }
    ]
  },
  {
    id: 'prod-smart-speaker',
    name: 'AeroPod Studio',
    description: 'A revolutionary home sound hub. Blends custom acoustic acoustics with structural deep learning analysis for intelligent spatial acoustics.',
    details: [
      'High-excursion custom woofer with a premium physical diaphragm sensor',
      'Array of five beamforming horn tweeters for sparkling crystal high tones',
      'Room-calibration sensing adapts and projects sound inside physical walls',
      'Seamless multi-room surround networking capabilities'
    ],
    specs: [
      { label: 'Sound Drive', value: '4-inch High-Excursion Woofer | 5 Horn Tweeters' },
      { label: 'Network Audio', value: 'Wi-Fi 802.11n | AirPlay 2 | Bluetooth 5.0' },
      { label: 'Control Layout', value: 'Top touch capacitive interface with multi-phase LED' },
      { label: 'Room Tuning', value: 'Automatic real-time workspace acoustic feedback' },
      { label: 'Dimensions', value: '6.6" H x 5.6" W (168mm x 142mm)' },
      { label: 'Weight', value: '5.1 lbs (2.3 kg)' }
    ],
    price: 299,
    rating: 4.5,
    reviewsCount: 165,
    category: 'audio',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 30,
    reviews: [
      {
        id: 'rev-9',
        userName: 'Mia Lindqvist',
        rating: 5,
        comment: 'Filled my whole living room with rich sound! It looks so neat and sleek on my bookshelf.',
        date: '2026-03-22'
      }
    ]
  },
  {
    id: 'prod-tablet',
    name: 'AeroTab Pro 12.9"',
    description: 'Thin design, infinite power, powered by our elite mobile processing engine and featuring a high-contrast Tandem LED screen.',
    details: [
      'High-range octa-core desktop architecture chipset',
      'Liquid Retina Tandem screen with extreme high contrast HDR highlights',
      'ProMotion 120Hz system responsiveness and multi-touch technology',
      'Fully compatible with external pressure stylus writing'
    ],
    specs: [
      { label: 'Operating System', value: 'AeroOS Platform' },
      { label: 'Display Panel', value: '12.9-inch Liquid OLED (2732 x 2048)' },
      { label: 'Memory Size', value: '8GB / 16GB dual configurations' },
      { label: 'Selfie Optic', value: '12MP Ultra-Wide camera with auto focus framework' },
      { label: 'Battery Capacity', value: 'Up to 10 hours multimedia stream' },
      { label: 'Thickness', value: 'Only 5.1mm' }
    ],
    price: 1099,
    rating: 4.8,
    reviewsCount: 114,
    category: 'smartphones',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 18,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-10',
        userName: 'Siddharth M.',
        rating: 5,
        comment: 'The contrast ratios on this tablet are unreal. Almost feels like looking into a bright painting.',
        date: '2026-05-15'
      }
    ]
  },
  {
    id: 'prod-watch-s9',
    name: 'AeroWatch Class S',
    description: 'Elegance redefined. A streamlined, high-definition curved OLED face with advanced thermal telemetry, life cycle logs, and instant notifications.',
    details: [
      'Alum-alloy 45mm frame with custom polished micro bevels',
      'Dual-zone skin temperature monitoring and deep pulse metrics',
      'Vibrant Always-on screen with ultra-narrow black bezels',
      'Up to 36 hours of usage in daily active monitoring mode'
    ],
    specs: [
      { label: 'Strap Style', value: 'Polished Milanese fine metal weave' },
      { label: 'Display Size', value: 'Always-On curve OLED' },
      { label: 'Telemetry', value: 'ECG, temperature, blood oxygen tracking' },
      { label: 'Cellular Sync', value: 'Integrated LTE + physical GPS' },
      { label: 'Frame Build', value: 'Recycled aero aluminum alloy' }
    ],
    price: 399,
    rating: 4.7,
    reviewsCount: 153,
    category: 'wearables',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    stock: 20,
    reviews: [
      {
        id: 'rev-11',
        userName: 'Isabella C.',
        rating: 4,
        comment: 'The curve display is stunning and feels very natural. Quick notifications and custom widgets make it a great companion.',
        date: '2026-05-20'
      }
    ]
  }
];
