export const BRANDS = [
  { id: 'all', name: 'All Brands', count: 16 },
  { id: 'Nike', name: 'Nike', count: 5 },
  { id: 'Adidas', name: 'Adidas', count: 4 },
  { id: 'Air Jordan', name: 'Air Jordan', count: 2 },
  { id: 'New Balance', name: 'New Balance', count: 2 },
  { id: 'Puma', name: 'Puma', count: 2 },
  { id: 'Asics', name: 'Asics', count: 1 },
];

export const CATEGORIES = [
  { id: 'all', name: 'All Kicks', icon: 'Sparkles', count: 16 },
  { id: 'running', name: 'Running & Marathon', icon: 'Zap', count: 4 },
  { id: 'streetwear', name: 'Streetwear & Lifestyle', icon: 'Footprints', count: 5 },
  { id: 'basketball', name: 'Basketball & Court', icon: 'Trophy', count: 3 },
  { id: 'retro', name: 'Retro & Classics', icon: 'Flame', count: 3 },
  { id: 'training', name: 'Training & Gym', icon: 'Dumbbell', count: 1 },
];

export const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Nike Air Jordan 1 Retro High OG',
    brand: 'Air Jordan',
    category: 'retro',
    price: 180.00,
    originalPrice: 220.00,
    rating: 4.9,
    reviewsCount: 684,
    stock: 9,
    badge: 'Grail Drop',
    featured: true,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514989940743-4ac047e174b0?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#b91c1c', '#0f172a'],
    colorNames: ['Starfish Orange', 'Chicago Red', 'Bred Shadow'],
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'The iconic high-top silhouette that changed sneaker history forever. Premium full-grain tumbled leather with encapsulated Air-Sole cushioning and the timeless Wings ankle insignia.',
    specs: {
      'Brand': 'Air Jordan by Nike',
      'Upper Material': '100% Genuine Tumbled Leather',
      'Cushioning': 'Encapsulated Nike Air-Sole Unit',
      'Ankle Support': 'Padded High-Top Collar',
      'Outsole': 'Solid Rubber Pivot-Circle Traction',
      'Fit': 'True to Size (Standard D Width)'
    },
    reviews: [
      { id: 1, user: 'Marcus K.', rating: 5, date: '2 days ago', comment: 'The orange leather quality is insane. Box was pristine and smells like fresh leather out of the vault.' },
      { id: 2, user: 'Devon Miles', rating: 5, date: '1 week ago', comment: 'Cleanest silhouette in my collection. 10/10 comfort with an upgraded insole.' },
      { id: 3, user: 'Tyler S.', rating: 5, date: '2 weeks ago', comment: 'Must-have for any sneakerhead. Turns heads every time I rock them in the city.' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Adidas Ultraboost Light Performance Runner',
    brand: 'Adidas',
    category: 'running',
    price: 190.00,
    originalPrice: 210.00,
    rating: 4.8,
    reviewsCount: 520,
    stock: 22,
    badge: '30% Lighter Boost',
    featured: true,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#0f172a', '#f8fafc'],
    colorNames: ['Solar Orange Flash', 'Core Black', 'Cloud White'],
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Powered by 30% lighter Light BOOST material generating epic energy return. Engineered PRIMEKNIT+ textile upper hugs your foot with a supportive fit across long marathon miles.',
    specs: {
      'Brand': 'Adidas Running',
      'Midsole': 'Light BOOST Molecular Matrix (EPP)',
      'Upper': 'PRIMEKNIT+ Breathable Mesh',
      'Outsole': 'Continental™ Better Rubber Grip',
      'Drop': '10mm Heel-to-Toe Drop',
      'Weight': '299 grams (US 9)'
    },
    reviews: [
      { id: 1, user: 'Rachel Green', rating: 5, date: '3 days ago', comment: 'Running 10K feels effortless. The bounce on concrete pavements is second to none.' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Nike Dunk Low Retro "Solar Orange & Panda"',
    brand: 'Nike',
    category: 'streetwear',
    price: 115.00,
    originalPrice: 140.00,
    rating: 4.9,
    reviewsCount: 940,
    stock: 14,
    badge: 'Trending Streetwear',
    featured: true,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512374382149-233c42b6683b?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#000000', '#ffffff'],
    colorNames: ['Syracuse Orange', 'Classic Panda Black', 'Sail White'],
    sizes: ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Created for the hardwood courts and adopted by street culture worldwide. Features clean crisp color blocking with smooth leather overlays and a foam-cushioned midsole.',
    specs: {
      'Brand': 'Nike Sportswear',
      'Upper': 'Crisp Full-Grain Leather Overlays',
      'Midsole': 'Lightweight Foam Core',
      'Collar': 'Low-Cut Padded Collar',
      'Traction': 'Heritage Basketball Pivot Circle',
      'Style Code': 'DD1391-100'
    },
    reviews: [
      { id: 1, user: 'Jordan Cruz', rating: 5, date: 'Yesterday', comment: 'The orange colorway pops with cargo pants or shorts. Fits true to size and built sturdy.' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Adidas Samba OG Classic Leather Sneakers',
    brand: 'Adidas',
    category: 'retro',
    price: 100.00,
    originalPrice: 125.00,
    rating: 4.7,
    reviewsCount: 780,
    stock: 28,
    badge: 'Global Icon',
    featured: false,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#f8fafc', '#0f172a', '#ea580c'],
    colorNames: ['Cloud White / Black', 'Core Black', 'Gum Orange Accent'],
    sizes: ['US 6.5', 'US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
    description: 'Born on the soccer pitch in 1950, the Samba is an undisputed fashion staple. Premium leather upper with suede T-toe cap and low-profile gum rubber outsole.',
    specs: {
      'Brand': 'Adidas Originals',
      'Upper': 'Full-Grain Leather with Suede T-Toe',
      'Lining': 'Soft Synthetic Leather',
      'Outsole': 'Vintage Gum Rubber Grip',
      'Tongue': 'Debossed Gold Foil Samba Lettering'
    },
    reviews: [
      { id: 1, user: 'Hannah L.', rating: 5, date: '4 days ago', comment: 'Goes with literally every outfit. Timeless styling and great arch support.' }
    ]
  },
  {
    id: 'prod-5',
    name: 'New Balance 9060 Chunky Futuristic Lifestyle',
    brand: 'New Balance',
    category: 'streetwear',
    price: 150.00,
    originalPrice: 180.00,
    rating: 4.9,
    reviewsCount: 395,
    stock: 12,
    badge: 'Editor Choice',
    featured: true,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#cbd5e1', '#ea580c', '#334155'],
    colorNames: ['Rain Cloud Grey', 'Rust Orange Amber', 'Castlerock Slate'],
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    description: 'Reinterprets familiar elements from the classic 99X series with a futuristic, distorted aesthetic. Dual-density midsole featuring ABZORB and SBS cushioning.',
    specs: {
      'Brand': 'New Balance',
      'Cushioning': 'Dual-Density ABZORB & SBS Heel Tech',
      'Upper': 'Pigskin Suede and Open Spacer Mesh',
      'Tongue': 'Inspired by original 991 lace jewel',
      'Outsole': 'Diamond Diamond-pattern Rubber Outsole'
    },
    reviews: [
      { id: 1, user: 'Liam Brody', rating: 5, date: '5 days ago', comment: 'Most comfortable shoe of 2026. The chunky sole feels like walking on air pods.' }
    ]
  },
  {
    id: 'prod-6',
    name: 'Nike ZoomX Vaporfly Next% 3 Marathon Racer',
    brand: 'Nike',
    category: 'running',
    price: 259.99,
    originalPrice: 295.00,
    rating: 4.9,
    reviewsCount: 310,
    stock: 7,
    badge: 'Sub-2 Hour Tech',
    featured: true,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#ffffff'],
    colorNames: ['Total Orange / Electric Lime', 'Proto White'],
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11'],
    description: 'The pinnacle of marathon racing speed. Full-length curved carbon fiber Flyplate with ultra-responsive ZoomX foam provides maximal propulsion and energy return for PR race days.',
    specs: {
      'Brand': 'Nike Running Fast',
      'Carbon Plate': 'Full-Length Stiff Carbon Flyplate',
      'Foam': 'ZoomX Supercritical Foam (85%+ return)',
      'Upper': 'Flyknit Engineered Thread Matrix',
      'Weight': '198 grams (Ultralight)'
    },
    reviews: [
      { id: 1, user: 'Kenrick T.', rating: 5, date: 'Yesterday', comment: 'Set a new 5K PR on the first run. The carbon propulsion push is unreal.' }
    ]
  },
  {
    id: 'prod-7',
    name: 'Air Jordan 4 Retro "Fire Red & Sunset"',
    brand: 'Air Jordan',
    category: 'basketball',
    price: 215.00,
    originalPrice: 250.00,
    rating: 4.9,
    reviewsCount: 810,
    stock: 6,
    badge: 'Hype Drop',
    featured: true,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514989940743-4ac047e174b0?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#b91c1c', '#0f172a'],
    colorNames: ['Sunset Orange Volt', 'Fire Red OG', 'Black Cat Stealth'],
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Tinker Hatfield masterpiece featuring side wing eyelets, mesh quarter panels, and the visible Air unit in the heel. Heritage basketball supremacy with streetwear clout.',
    specs: {
      'Brand': 'Air Jordan by Nike',
      'Heel Cushion': 'Visible Air-Sole Window',
      'Upper': 'Premium Smooth Grain Cowhide',
      'Lacing': 'Support Wings & Floating Eyestays',
      'Heel Tab': 'Nike Air Classic Molded Tab'
    },
    reviews: [
      { id: 1, user: 'Dante Hicks', rating: 5, date: '3 days ago', comment: 'Leather and stitching are flawless. The Jordan 4 is peak sneaker design.' }
    ]
  },
  {
    id: 'prod-8',
    name: 'Puma Deviate Nitro 2 Carbon-Plated Runner',
    brand: 'Puma',
    category: 'running',
    price: 160.00,
    originalPrice: 190.00,
    rating: 4.7,
    reviewsCount: 240,
    stock: 19,
    badge: 'Nitro Elite Foam',
    featured: false,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#10b981', '#0f172a'],
    colorNames: ['Sun Stream Orange', 'Nitro Mint', 'Puma Black'],
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
    description: 'Engineered with premium nitrogen-infused NITRO Elite foam and an innovative INNOPLATE carbon composite plate acting as a lever to propel you forward with maximum efficiency.',
    specs: {
      'Brand': 'Puma Running',
      'Plate': 'INNOPLATE Carbon Composite Wing',
      'Foam': 'NITRO Elite Nitrogen-Infused Foam',
      'Outsole': 'PUMAGRIP High-Traction Rubber',
      'Drop': '6mm Heel Drop'
    },
    reviews: [
      { id: 1, user: 'Siddharth M.', rating: 5, date: '1 week ago', comment: 'Underrated beast! Way better durability than competition at this price.' }
    ]
  },
  {
    id: 'prod-9',
    name: 'Asics GEL-Kayano 30 Maximum Stability Runner',
    brand: 'Asics',
    category: 'running',
    price: 160.00,
    originalPrice: 180.00,
    rating: 4.8,
    reviewsCount: 430,
    stock: 15,
    badge: 'Orthopedic Pick',
    featured: false,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#1e40af', '#334155'],
    colorNames: ['Safety Orange Glow', 'Deep Blue Navy', 'Sheet Rock Grey'],
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Revolutionary 4D GUIDANCE SYSTEM provides adaptive stability to guide overpronating feet through smooth gait transitions. PureGEL technology delivers 65% softer landings.',
    specs: {
      'Brand': 'Asics Performance',
      'Cushion': 'PureGEL Technology + FF BLAST PLUS ECO',
      'Stability': '4D GUIDANCE Adaptive System',
      'Upper': 'Engineered Stretch Knit Breathable',
      'Drop': '10mm Heel Drop'
    },
    reviews: [
      { id: 1, user: 'Dr. Aaron Vance', rating: 5, date: '6 days ago', comment: 'Completely eliminated knee and ankle pain. Recommended to all my fellow runners.' }
    ]
  },
  {
    id: 'prod-10',
    name: 'New Balance 550 Retro Basketball Low',
    brand: 'New Balance',
    category: 'retro',
    price: 110.00,
    originalPrice: 135.00,
    rating: 4.8,
    reviewsCount: 620,
    stock: 21,
    badge: 'Vintage Court',
    featured: false,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ffffff', '#ea580c', '#1e3a8a'],
    colorNames: ['White / Burnt Orange', 'White / Sea Salt', 'White / Royal'],
    sizes: ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
    description: 'The legendary 1989 basketball low-top revived for contemporary streetwear. Heavyweight perforated leather paired with durable rubber cupsole for authentic retro style.',
    specs: {
      'Brand': 'New Balance',
      'Upper': 'Perforated Premium Cowhide',
      'Cupsole': 'Non-Marking Solid Rubber Cupsole',
      'Insole': 'Ortholite Removable Comfort Insole',
      'Tongue': 'Basketball 550 Vintage Woven Patch'
    },
    reviews: [
      { id: 1, user: 'Chloe Bennett', rating: 5, date: '2 days ago', comment: 'Matches every pair of denim. Solid heavy build and very durable.' }
    ]
  },
  {
    id: 'prod-11',
    name: 'Nike Air Max 270 React "Orange Rush"',
    brand: 'Nike',
    category: 'streetwear',
    price: 160.00,
    originalPrice: 195.00,
    rating: 4.8,
    reviewsCount: 890,
    stock: 18,
    badge: 'Max Air Unit',
    featured: true,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#0f172a', '#ffffff'],
    colorNames: ['Crimson Orange', 'Triple Black', 'White / Laser Orange'],
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Boasting Nike\'s biggest heel Air unit (32mm tall) combined with ultra-cushiony Nike React foam in the forefoot. Delivers an extraordinarily soft and springy ride all day long.',
    specs: {
      'Brand': 'Nike Air Max',
      'Air Unit': '270-Degree 32mm High Air Cushion',
      'Forefoot Foam': 'Nike React Responsive Compound',
      'Upper': 'Seamless Layered Knit Mesh',
      'Heel Pull': 'Reinforced Webbing Heel Tab'
    },
    reviews: [
      { id: 1, user: 'Jason Sparks', rating: 5, date: '3 days ago', comment: 'The orange heel bubble is legendary. Walked 20,000 steps in NYC zero fatigue.' }
    ]
  },
  {
    id: 'prod-12',
    name: 'Puma MB.03 "LaMelo Ball Chino Hills" Court',
    brand: 'Puma',
    category: 'basketball',
    price: 135.00,
    originalPrice: 160.00,
    rating: 4.9,
    reviewsCount: 310,
    stock: 11,
    badge: 'Signature Hoop',
    featured: false,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#eab308', '#0f172a'],
    colorNames: ['Toxic Orange Shock', 'Volt Yellow', 'Black Out'],
    sizes: ['US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'The explosive third signature sneaker for NBA superstar LaMelo Ball. Features chaotic slime overlays, scratch cutouts, and full-length NITRO foam for court takeoff.',
    specs: {
      'Brand': 'Puma Hoops',
      'Player': 'LaMelo Ball Signature Line',
      'Cushioning': 'Full-Length NITRO Foam Midsole',
      'Traction': 'High-Abrasion Engineered Feather Tread',
      'Upper': 'Multizone Breathable Monomesh'
    },
    reviews: [
      { id: 1, user: 'Malik Turner', rating: 5, date: 'Yesterday', comment: 'Squeaks on hardwood like crazy! Lateral containment is 10/10 for guards.' }
    ]
  },
  {
    id: 'prod-13',
    name: 'Adidas Originals Gazelle Bold Platform',
    brand: 'Adidas',
    category: 'streetwear',
    price: 120.00,
    originalPrice: 140.00,
    rating: 4.7,
    reviewsCount: 460,
    stock: 24,
    badge: 'Triple Stack',
    featured: false,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#db2777', '#0f172a'],
    colorNames: ['Flash Orange Suede', 'Pulse Pink', 'Core Black'],
    sizes: ['US 5.5', 'US 6', 'US 6.5', 'US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9'],
    description: 'Elevating the classic 1970s Gazelle with a dramatic 3-layer stacked gum platform sole. Rich buttery suede upper with serrated contrast 3-Stripes and gold metallic script.',
    specs: {
      'Brand': 'Adidas Originals',
      'Sole': 'Triple-Stacked Layered Gum Outsole',
      'Upper': 'Plush Velvet-touch Pigskin Suede',
      'Details': 'Metallic Gold Gazelle Logo Stamp',
      'Lining': 'Smooth Textile Sockliner'
    },
    reviews: [
      { id: 1, user: 'Zoe Sterling', rating: 5, date: '4 days ago', comment: 'Gives you 2 inches of height without sacrificing comfort. Suede is super high grade.' }
    ]
  },
  {
    id: 'prod-14',
    name: 'Nike Air Force 1 \'07 LV8 Fresh Kicks',
    brand: 'Nike',
    category: 'streetwear',
    price: 125.00,
    originalPrice: 150.00,
    rating: 4.9,
    reviewsCount: 1120,
    stock: 30,
    badge: '#1 Worldwide',
    featured: true,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ffffff', '#ea580c', '#0f172a'],
    colorNames: ['Triple White Classic', 'White / Total Orange Swoosh', 'Triple Black Stealth'],
    sizes: ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12', 'US 13'],
    description: 'The radiance lives on in the Nike Air Force 1 \'07, the b-ball icon that puts a fresh spin on what you know best: crisp leather, bold details, and encapsulated Air-Sole cushion.',
    specs: {
      'Brand': 'Nike Sportswear',
      'Upper': 'Stitched Leather Overlays with Toe Perforations',
      'Midsole': 'Encapsulated Nike Air Sole Unit',
      'Hardware': 'Metal "AF-1 \'82" Dubrae Lace Charm',
      'Outsole': 'Non-Marking Classic Circular Pivot Grip'
    },
    reviews: [
      { id: 1, user: 'Brandon Cole', rating: 5, date: 'Yesterday', comment: 'The timeless goat sneaker. The orange accent swoosh makes it distinct from basic AF1s.' }
    ]
  },
  {
    id: 'prod-15',
    name: 'Nike Pegasus 41 Road Running Workhorse',
    brand: 'Nike',
    category: 'training',
    price: 140.00,
    originalPrice: 165.00,
    rating: 4.8,
    reviewsCount: 480,
    stock: 25,
    badge: 'Daily Trainer',
    featured: false,
    isFlashDeal: false,
    images: [
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ea580c', '#0284c7', '#0f172a'],
    colorNames: ['Bright Tangerine', 'Glacier Ice Blue', 'Anthracite Black'],
    sizes: ['US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 12'],
    description: 'Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual Air Zoom units and ReactX foam.',
    specs: {
      'Brand': 'Nike Running',
      'Foam': 'All-New ReactX Foam (13% more bounce)',
      'Air Units': 'Forefoot & Heel Dual Zoom Air Units',
      'Upper': 'Engineered Mesh Ventilation Zones',
      'Drop': '10mm Heel-to-Toe Drop'
    },
    reviews: [
      { id: 1, user: 'Scott Myers', rating: 5, date: '3 days ago', comment: 'Put 150 miles on these already and the foam still feels day one fresh.' }
    ]
  },
  {
    id: 'prod-16',
    name: 'Adidas Forum Low Retro Court Sneakers',
    brand: 'Adidas',
    category: 'retro',
    price: 110.00,
    originalPrice: 130.00,
    rating: 4.7,
    reviewsCount: 380,
    stock: 16,
    badge: 'X-Ankle Strap',
    featured: false,
    isFlashDeal: true,
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80'
    ],
    colors: ['#ffffff', '#ea580c', '#1e3a8a'],
    colorNames: ['Cloud White / Solar Orange', 'White / Collegiate Navy', 'Triple White'],
    sizes: ['US 7', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 11'],
    description: 'More than just a sneaker, it\'s a statement. The adidas Forum hit the scene in \'84 and gained major love on both the hardwood and in the hip-hop scene with its signature criss-cross ankle strap.',
    specs: {
      'Brand': 'Adidas Originals',
      'Strap': 'Removable Velcro Hook-and-Loop Cross Strap',
      'Upper': 'Coated Leather with Padded Collar',
      'Outsole': 'Cupsole with Deep Flex Grooves',
      'Era': '1984 Basketball Archive'
    },
    reviews: [
      { id: 1, user: 'Derrick Ross', rating: 5, date: '5 days ago', comment: 'Old school swagger. Looks great with baggy jeans or athletic shorts.' }
    ]
  }
];
