export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  specifications: Record<string, string>;
  rating: number;
  reviewCount: number;
  releaseDate: string;
  images: string[];
  isPremium: boolean;
  slug: string;
}

export const products: Product[] = [
  // Smartphone Category
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'smartphone',
    price: 19999000,
    description: 'iPhone 15 Pro Max dengan chip A17 Pro, sistem kamera Pro yang ditingkatkan, dan desain titanium yang premium.',
    specifications: {
      'Layar': '6.7" Super Retina XDR OLED 120Hz',
      'Chip': 'A17 Pro (3nm)',
      'RAM': '8GB',
      'Storage': '256GB/512GB/1TB',
      'Kamera Utama': '48MP f/1.78 + 12MP f/2.2 + 12MP f/1.78',
      'Kamera Depan': '12MP f/1.9',
      'Baterai': '4422mAh',
      'OS': 'iOS 17',
      'Berat': '221g'
    },
    rating: 4.8,
    reviewCount: 324,
    releaseDate: '2023-09-22',
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'iphone-15-pro-max'
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'smartphone',
    price: 18999000,
    description: 'Galaxy S24 Ultra dengan S Pen, kamera 200MP yang luar biasa, dan layar Dynamic AMOLED 2X yang memukau.',
    specifications: {
      'Layar': '6.8" Dynamic AMOLED 2X 120Hz',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '12GB',
      'Storage': '256GB/512GB/1TB',
      'Kamera Utama': '200MP f/1.7 + 50MP f/3.4 + 12MP f/2.2 + 10MP f/2.4',
      'Kamera Depan': '12MP f/2.2',
      'Baterai': '5000mAh',
      'OS': 'Android 14',
      'Berat': '232g'
    },
    rating: 4.7,
    reviewCount: 289,
    releaseDate: '2024-01-31',
    images: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'samsung-galaxy-s24-ultra'
  },
  {
    id: '3',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'smartphone',
    price: 14999000,
    description: 'Pixel 8 Pro dengan AI photography terbaik, Tensor G3 chip, dan update Android selama 7 tahun.',
    specifications: {
      'Layar': '6.7" LTPO OLED 120Hz',
      'Chip': 'Google Tensor G3',
      'RAM': '12GB',
      'Storage': '128GB/256GB/512GB/1TB',
      'Kamera Utama': '50MP f/1.68 + 48MP f/1.95 + 12MP f/2.2',
      'Kamera Depan': '10.5MP f/2.0',
      'Baterai': '5050mAh',
      'OS': 'Android 14',
      'Berat': '213g'
    },
    rating: 4.6,
    reviewCount: 167,
    releaseDate: '2023-10-04',
    images: [
      'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'google-pixel-8-pro'
  },
  {
    id: '4',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'smartphone',
    price: 12999000,
    description: 'OnePlus 12 dengan charging 100W, layar Fluid AMOLED 120Hz, dan performa gaming yang luar biasa.',
    specifications: {
      'Layar': '6.82" Fluid AMOLED 120Hz',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '12GB/16GB/24GB',
      'Storage': '256GB/512GB/1TB',
      'Kamera Utama': '50MP f/1.6 + 48MP f/2.0 + 32MP f/2.0',
      'Kamera Depan': '32MP f/2.0',
      'Baterai': '5400mAh',
      'OS': 'Android 14',
      'Berat': '220g'
    },
    rating: 4.5,
    reviewCount: 143,
    releaseDate: '2024-01-23',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'oneplus-12'
  },
  {
    id: '5',
    name: 'Xiaomi 14 Pro',
    brand: 'Xiaomi',
    category: 'smartphone',
    price: 9999000,
    description: 'Xiaomi 14 Pro dengan kamera Leica, layar LTPO OLED, dan performa flagship dengan harga terjangkau.',
    specifications: {
      'Layar': '6.73" LTPO OLED 120Hz',
      'Chip': 'Snapdragon 8 Gen 3',
      'RAM': '8GB/12GB/16GB',
      'Storage': '256GB/512GB/1TB',
      'Kamera Utama': '50MP f/1.6 + 50MP f/2.0 + 50MP f/2.2',
      'Kamera Depan': '32MP f/2.0',
      'Baterai': '4880mAh',
      'OS': 'Android 14',
      'Berat': '223g'
    },
    rating: 4.4,
    reviewCount: 98,
    releaseDate: '2023-10-26',
    images: [
      'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'xiaomi-14-pro'
  },
  {
    id: '6',
    name: 'Sony Xperia 1 V',
    brand: 'Sony',
    category: 'smartphone',
    price: 16999000,
    description: 'Xperia 1 V dengan kamera profesional Zeiss, layar 4K HDR, dan fitur gaming yang advanced.',
    specifications: {
      'Layar': '6.5" 4K HDR OLED 120Hz',
      'Chip': 'Snapdragon 8 Gen 2',
      'RAM': '12GB/16GB',
      'Storage': '256GB/512GB',
      'Kamera Utama': '48MP f/1.9 + 12MP f/2.8 + 12MP f/2.2',
      'Kamera Depan': '12MP f/2.0',
      'Baterai': '5000mAh',
      'OS': 'Android 13',
      'Berat': '187g'
    },
    rating: 4.3,
    reviewCount: 76,
    releaseDate: '2023-05-11',
    images: [
      'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'sony-xperia-1-v'
  },

  // Laptop Category
  {
    id: '7',
    name: 'MacBook Pro 16" M3 Max',
    brand: 'Apple',
    category: 'laptop',
    price: 45999000,
    description: 'MacBook Pro 16 inci dengan chip M3 Max, layar Liquid Retina XDR, dan performa profesional yang luar biasa.',
    specifications: {
      'Layar': '16.2" Liquid Retina XDR 120Hz',
      'Chip': 'Apple M3 Max',
      'CPU': '16-core',
      'GPU': '40-core',
      'RAM': '36GB/48GB/64GB/128GB',
      'Storage': '512GB/1TB/2TB/4TB/8TB',
      'Baterai': 'Hingga 22 jam',
      'Berat': '2.16kg',
      'OS': 'macOS Sonoma'
    },
    rating: 4.9,
    reviewCount: 256,
    releaseDate: '2023-11-07',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'macbook-pro-16-m3-max'
  },
  {
    id: '8',
    name: 'Dell XPS 15',
    brand: 'Dell',
    category: 'laptop',
    price: 22999000,
    description: 'Dell XPS 15 dengan layar InfinityEdge, prosesor Intel Core i9, dan desain premium yang compact.',
    specifications: {
      'Layar': '15.6" FHD+ InfinityEdge 500-nits',
      'Chip': 'Intel Core i9-13900H',
      'GPU': 'NVIDIA RTX 4070',
      'RAM': '16GB/32GB/64GB',
      'Storage': '512GB/1TB/2TB/4TB NVMe SSD',
      'Baterai': 'Hingga 13 jam',
      'Berat': '1.81kg',
      'OS': 'Windows 11 Pro'
    },
    rating: 4.6,
    reviewCount: 189,
    releaseDate: '2023-10-04',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'dell-xps-15'
  },
  {
    id: '9',
    name: 'ASUS ROG Zephyrus G16',
    brand: 'ASUS',
    category: 'laptop',
    price: 27999000,
    description: 'ROG Zephyrus G16 dengan desain slim, performa gaming maksimal, dan layar ROG Nebula Display.',
    specifications: {
      'Layar': '16" QHD+ 240Hz ROG Nebula',
      'Chip': 'Intel Core i9-13900H',
      'GPU': 'NVIDIA RTX 4080',
      'RAM': '16GB/32GB',
      'Storage': '1TB/2TB NVMe SSD',
      'Baterai': 'Hingga 10 jam',
      'Berat': '2.05kg',
      'OS': 'Windows 11 Pro'
    },
    rating: 4.7,
    reviewCount: 134,
    releaseDate: '2023-10-16',
    images: [
      'https://images.unsplash.com/photo-1593642632820-c626b721a429?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'asus-rog-zephyrus-g16'
  },
  {
    id: '10',
    name: 'Lenovo ThinkPad X1 Carbon',
    brand: 'Lenovo',
    category: 'laptop',
    price: 19999000,
    description: 'ThinkPad X1 Carbon Gen 11 dengan desain ultra-light, keyboard terbaik, dan durabilitas militer.',
    specifications: {
      'Layar': '14" 2.8K OLED 400-nits',
      'Chip': 'Intel Core i7-1365U',
      'GPU': 'Intel Iris Xe',
      'RAM': '16GB/32GB LPDDR5',
      'Storage': '512GB/1TB/2TB NVMe SSD',
      'Baterai': 'Hingga 15 jam',
      'Berat': '1.12kg',
      'OS': 'Windows 11 Pro'
    },
    rating: 4.5,
    reviewCount: 167,
    releaseDate: '2023-06-13',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'lenovo-thinkpad-x1-carbon'
  },
  {
    id: '11',
    name: 'HP Spectre x360 14',
    brand: 'HP',
    category: 'laptop',
    price: 17999000,
    description: 'Spectre x360 14 dengan layar OLED 2K, desain convertible, dan performa yang powerful.',
    specifications: {
      'Layar': '14" 2.8K OLED 400-nits touchscreen',
      'Chip': 'Intel Core i7-1355U',
      'GPU': 'Intel Iris Xe',
      'RAM': '16GB LPDDR5',
      'Storage': '512GB/1TB/2TB NVMe SSD',
      'Baterai': 'Hingga 17 jam',
      'Berat': '1.4kg',
      'OS': 'Windows 11 Pro'
    },
    rating: 4.4,
    reviewCount: 98,
    releaseDate: '2023-10-25',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'hp-spectre-x360-14'
  },
  {
    id: '12',
    name: 'Microsoft Surface Laptop 5',
    brand: 'Microsoft',
    category: 'laptop',
    price: 15999000,
    description: 'Surface Laptop 5 dengan layar PixelSense, performa optimal, dan desain yang elegan.',
    specifications: {
      'Layar': '13.5" PixelSense Touch 2256x1504',
      'Chip': 'Intel Core i7-1255U',
      'GPU': 'Intel Iris Xe',
      'RAM': '8GB/16GB/32GB',
      'Storage': '256GB/512GB/1TB SSD',
      'Baterai': 'Hingga 18 jam',
      'Berat': '1.26kg',
      'OS': 'Windows 11 Pro'
    },
    rating: 4.3,
    reviewCount: 87,
    releaseDate: '2022-10-25',
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'microsoft-surface-laptop-5'
  },

  // Kamera Category
  {
    id: '13',
    name: 'Sony Alpha 7R V',
    brand: 'Sony',
    category: 'kamera',
    price: 52999000,
    description: 'Sony A7R V dengan sensor 61MP, AI processing unit, dan autofokus yang revolusioner.',
    specifications: {
      'Sensor': '61MP Full-Frame Exmor R',
      'Processor': 'BIONZ XR + AI Processing Unit',
      'ISO': '100-32000 (expandable to 50-102400)',
      'Video': '8K/24p, 4K/60p',
      'Autofocus': '693-point phase-detection + AI',
      'Layar': '3.2" 2.1M-dot tilting LCD',
      'EVF': '9.44M-dot OLED',
      'Baterai': 'Hingga 530 shots',
      'Berat': '723g'
    },
    rating: 4.8,
    reviewCount: 143,
    releaseDate: '2022-11-15',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'sony-alpha-7r-v'
  },
  {
    id: '14',
    name: 'Canon EOS R6 Mark II',
    brand: 'Canon',
    category: 'kamera',
    price: 35999000,
    description: 'Canon R6 Mark II dengan sensor 24MP, video 8K, dan performa hybrid yang luar biasa.',
    specifications: {
      'Sensor': '24MP Full-Frame CMOS',
      'Processor': 'DIGIC X',
      'ISO': '100-102400 (expandable to 50-204800)',
      'Video': '8K/30p, 4K/60p',
      'Autofocus': '1053-point Dual Pixel CMOS AF II',
      'Layar': '3.0" 1.62M-dot vari-angle LCD',
      'EVF': '3.69M-dot OLED',
      'Baterai': 'Hingga 760 shots',
      'Berat': '680g'
    },
    rating: 4.7,
    reviewCount: 189,
    releaseDate: '2022-11-24',
    images: [
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'canon-eos-r6-mark-2'
  },
  {
    id: '15',
    name: 'Nikon Z9',
    brand: 'Nikon',
    category: 'kamera',
    price: 42999000,
    description: 'Nikon Z9 mirrorless flagship dengan sensor 45.7MP, video 8K/60p, dan tanpa mechanical shutter.',
    specifications: {
      'Sensor': '45.7MP Full-Frame Stacked CMOS',
      'Processor': 'EXPEED 7',
      'ISO': '64-25600 (expandable to 32-102400)',
      'Video': '8K/60p, 4K/120p',
      'Autofocus': '493-point on-sensor phase-detection',
      'Layar': '3.2" 2.1M-dot tilting LCD',
      'EVF': '3.69M-dot 0.8x magnification',
      'Baterai': 'Hingga 700 shots',
      'Berat': '1340g'
    },
    rating: 4.6,
    reviewCount: 98,
    releaseDate: '2021-10-28',
    images: [
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'nikon-z9'
  },
  {
    id: '16',
    name: 'Fujifilm X-T5',
    brand: 'Fujifilm',
    category: 'kamera',
    price: 17999000,
    description: 'Fujifilm X-T5 dengan sensor 40MP, film simulation terbaik, dan desain retro klasik.',
    specifications: {
      'Sensor': '40MP APS-C X-Trans BSI',
      'Processor': 'X-Processor 5',
      'ISO': '160-12800 (expandable to 80-51200)',
      'Video': '6.2K/30p, 4K/60p',
      'Autofocus': '425-point phase-detection',
      'Layar': '3.0" 1.84M-dot 3-way tilting LCD',
      'EVF': '3.69M-dot 0.8x magnification',
      'Baterai': 'Hingga 740 shots',
      'Berat': '557g'
    },
    rating: 4.5,
    reviewCount: 134,
    releaseDate: '2022-11-10',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'fujifilm-x-t5'
  },
  {
    id: '17',
    name: 'Panasonic Lumix S5 II',
    brand: 'Panasonic',
    category: 'kamera',
    price: 21999000,
    description: 'Lumix S5 II dengan sensor 24MP, PDAF pertama Panasonic, dan video 6K/30p.',
    specifications: {
      'Sensor': '24MP Full-Frame CMOS',
      'Processor': 'Venus Engine',
      'ISO': '100-51200 (dual native)',
      'Video': '6K/30p, 4K/60p',
      'Autofocus': '779-point phase-detection + DFD',
      'Layar': '3.0" 1.84M-dot free-angle LCD',
      'EVF': '3.68M-dot OLED',
      'Baterai': 'Hingga 470 shots',
      'Berat': '740g'
    },
    rating: 4.4,
    reviewCount: 87,
    releaseDate: '2023-01-04',
    images: [
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'panasonic-lumix-s5-2'
  },
  {
    id: '18',
    name: 'OM System OM-1',
    brand: 'OM System',
    category: 'kamera',
    price: 18999000,
    description: 'OM System OM-1 dengan sensor 20MP, computational photography, dan weather sealing tertinggi.',
    specifications: {
      'Sensor': '20MP Four Thirds Live MOS',
      'Processor': 'TruePic X',
      'ISO': '200-25600 (expandable to 64-102400)',
      'Video': '4K/60p, 1080p/240p',
      'Autofocus': '1053-point cross-type phase-detection',
      'Layar': '3.0" 1.62M-dot vari-angle LCD',
      'EVF': '5.76M-dot 0.83x magnification',
      'Baterai': 'Hingga 520 shots',
      'Berat': '599g'
    },
    rating: 4.3,
    reviewCount: 65,
    releaseDate: '2022-02-17',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541873785866-1ea6269a5a9c?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'om-system-om-1'
  },

  // Audio Category
  {
    id: '19',
    name: 'AirPods Pro 2',
    brand: 'Apple',
    category: 'audio',
    price: 3499000,
    description: 'AirPods Pro generasi 2 dengan chip H2, noise cancellation 2x lebih baik, dan spatial audio.',
    specifications: {
      'Chip': 'Apple H2',
      'Driver': 'Custom high-excursion',
      'Noise Cancellation': 'Active 2x better',
      'Transparency Mode': 'Adaptive',
      'Baterai': '6 jam earbuds + 30 jam case',
      'Charging': 'Lightning/MagSafe/Wireless',
      'Water Resistance': 'IPX4',
      'Fitur': 'Spatial Audio, Adaptive EQ'
    },
    rating: 4.7,
    reviewCount: 567,
    releaseDate: '2022-09-23',
    images: [
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606135118168-6579d2b4f0c6?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'airpods-pro-2'
  },
  {
    id: '20',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    category: 'audio',
    price: 4299000,
    description: 'Sony WH-1000XM5 dengan noise cancellation terbaik, kualitas audio premium, dan desain yang nyaman.',
    specifications: {
      'Driver': '30mm',
      'Noise Cancellation': 'Industry leading',
      'Baterai': '30 jam (ANC on), 40 jam (ANC off)',
      'Charging': 'USB-C, 3 min charge = 3hr playback',
      'Codec': 'LDAC, AAC, SBC',
      'Weight': '250g',
      'Fitur': 'Speak-to-Chat, Multi-point Connection'
    },
    rating: 4.6,
    reviewCount: 432,
    releaseDate: '2022-07-25',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'sony-wh-1000xm5'
  },
  {
    id: '21',
    name: 'Bose QuietComfort Ultra',
    brand: 'Bose',
    category: 'audio',
    price: 4999000,
    description: 'Bose QC Ultra dengan noise cancellation terbaik di kelasnya, audio premium, dan comfort maksimal.',
    specifications: {
      'Driver': '40mm TriPort',
      'Noise Cancellation': 'CustomTune technology',
      'Baterai': '24 jam (ANC on), 40 jam (wired)',
      'Charging': 'USB-C, 15 min charge = 3hr playback',
      'Codec': 'AAC, SBC',
      'Weight': '254g',
      'Fitur': 'Aware Mode, SimpleSync'
    },
    rating: 4.5,
    reviewCount: 298,
    releaseDate: '2023-09-21',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'bose-quietcomfort-ultra'
  },
  {
    id: '22',
    name: 'Sennheiser Momentum 4',
    brand: 'Sennheiser',
    category: 'audio',
    price: 3799000,
    description: 'Sennheiser Momentum 4 dengan kualitas audio audiophile, battery 60 jam, dan desain premium.',
    specifications: {
      'Driver': '42mm',
      'Noise Cancellation': 'Adaptive ANC',
      'Baterai': '60 jam dengan ANC',
      'Charging': 'USB-C, 10 min charge = 6hr playback',
      'Codec': 'aptX HD, AAC, SBC',
      'Weight': '293g',
      'Fitur': 'Sound Personalization, Multi-device Connection'
    },
    rating: 4.4,
    reviewCount: 187,
    releaseDate: '2022-08-01',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'sennheiser-momentum-4'
  },
  {
    id: '23',
    name: 'JBL Tour Pro 2',
    brand: 'JBL',
    category: 'audio',
    price: 2499000,
    description: 'JBL Tour Pro 2 dengan smart case LCD, audio premium, dan fitur gaming yang lengkap.',
    specifications: {
      'Driver': '10mm',
      'Noise Cancellation': 'True Adaptive ANC',
      'Baterai': '10 jam earbuds + 40 jam case',
      'Charging': 'USB-C, Wireless charging',
      'Water Resistance': 'IP68',
      'Fitur': 'Smart Case LCD, Spatial Audio, Low Latency Mode'
    },
    rating: 4.3,
    reviewCount: 143,
    releaseDate: '2023-09-12',
    images: [
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606135118168-6579d2b4f0c6?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'jbl-tour-pro-2'
  },
  {
    id: '24',
    name: 'Anker Soundcore Liberty 4',
    brand: 'Anker',
    category: 'audio',
    price: 1799000,
    description: 'Soundcore Liberty 4 dengan heart rate monitoring, spatial audio, dan ANC yang solid.',
    specifications: {
      'Driver': '11mm',
      'Noise Cancellation': 'Adaptive ANC',
      'Baterai': '9 jam earbuds + 24 jam case',
      'Charging': 'USB-C, Wireless charging',
      'Water Resistance': 'IPX4',
      'Fitur': 'Heart Rate Tracking, Spatial Audio, HearID'
    },
    rating: 4.2,
    reviewCount: 98,
    releaseDate: '2023-03-21',
    images: [
      'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606135118168-6579d2b4f0c6?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'anker-soundcore-liberty-4'
  },

  // Gaming Category
  {
    id: '25',
    name: 'PlayStation 5',
    brand: 'Sony',
    category: 'gaming',
    price: 7999000,
    description: 'PlayStation 5 dengan SSD ultra-fast, ray tracing, dan haptic feedback yang revolusioner.',
    specifications: {
      'CPU': 'AMD Zen 2 8-core @ 3.5GHz',
      'GPU': 'AMD RDNA 2 10.28 TFLOPS',
      'RAM': '16GB GDDR6',
      'Storage': '825GB Custom SSD',
      'Expansion': 'M.2 SSD slot',
      'Resolution': 'Up to 8K',
      'Frame Rate': 'Up to 120fps',
      'Optical Drive': '4K UHD Blu-ray'
    },
    rating: 4.8,
    reviewCount: 892,
    releaseDate: '2020-11-19',
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'playstation-5'
  },
  {
    id: '26',
    name: 'Xbox Series X',
    brand: 'Microsoft',
    category: 'gaming',
    price: 6999000,
    description: 'Xbox Series X dengan 12 TFLOPS GPU, Quick Resume, dan backward compatibility terbaik.',
    specifications: {
      'CPU': 'AMD Zen 2 8-core @ 3.8GHz',
      'GPU': 'AMD RDNA 2 12 TFLOPS',
      'RAM': '16GB GDDR6',
      'Storage': '1TB Custom NVMe SSD',
      'Expansion': 'Seagate Storage Expansion Card',
      'Resolution': 'Up to 8K HDR',
      'Frame Rate': 'Up to 120fps',
      'Optical Drive': '4K UHD Blu-ray'
    },
    rating: 4.7,
    reviewCount: 743,
    releaseDate: '2020-11-10',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop'
    ],
    isPremium: true,
    slug: 'xbox-series-x'
  },
  {
    id: '27',
    name: 'Nintendo Switch OLED',
    brand: 'Nintendo',
    category: 'gaming',
    price: 4999000,
    description: 'Nintendo Switch OLED dengan layar 7 inci, enhanced audio, dan storage 64GB.',
    specifications: {
      'Screen': '7.0" OLED touchscreen',
      'Resolution': '1280x720 (handheld)',
      'CPU': 'NVIDIA Custom Tegra',
      'RAM': '4GB LPDDR4',
      'Storage': '64GB internal',
      'Battery': '4.5-9 jam',
      'Weight': '420g (handheld)',
      'Features': 'Enhanced audio, Wired LAN dock'
    },
    rating: 4.5,
    reviewCount: 567,
    releaseDate: '2021-10-08',
    images: [
      'https://images.unsplash.com/photo-1621076816786-b68b8c5ee7a6?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'nintendo-switch-oled'
  },
  {
    id: '28',
    name: 'Steam Deck',
    brand: 'Valve',
    category: 'gaming',
    price: 6499000,
    description: 'Steam Deck handheld gaming PC dengan performa AAA gaming di genggaman.',
    specifications: {
      'CPU': 'AMD Zen 2 + RDNA 2',
      'GPU': '8 RDNA 2 CUs @ 1.6GHz',
      'RAM': '16GB LPDDR5',
      'Storage': '64GB eMMC/256GB NVMe/512GB NVMe',
      'Screen': '7" LCD touchscreen',
      'Resolution': '1280x800',
      'Battery': '2-8 jam',
      'OS': 'SteamOS 3.0'
    },
    rating: 4.3,
    reviewCount: 234,
    releaseDate: '2022-02-25',
    images: [
      'https://images.unsplash.com/photo-1621076816786-b68b8c5ee7a6?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'steam-deck'
  },
  {
    id: '29',
    name: 'Meta Quest 3',
    brand: 'Meta',
    category: 'gaming',
    price: 8999000,
    description: 'Meta Quest 3 VR headset dengan pancake lenses, mixed reality, dan Snapdragon XR2 Gen 2.',
    specifications: {
      'Display': '4K+ Infinite Display (2064x2208 per eye)',
      'Refresh Rate': '90Hz, 120Hz',
      'Chipset': 'Snapdragon XR2 Gen 2',
      'RAM': '8GB',
      'Storage': '128GB/512GB',
      'Tracking': '6DoF inside-out + hand tracking',
      'Controllers': 'Touch Plus controllers',
      'Weight': '515g'
    },
    rating: 4.4,
    reviewCount: 189,
    releaseDate: '2023-10-10',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1621076816786-b68b8c5ee7a6?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'meta-quest-3'
  },
  {
    id: '30',
    name: 'ASUS ROG Ally',
    brand: 'ASUS',
    category: 'gaming',
    price: 9999000,
    description: 'ASUS ROG Ally handheld gaming PC dengan Windows 11, AMD Z1 Extreme, dan layar 120Hz.',
    specifications: {
      'CPU': 'AMD Ryzen Z1 Extreme',
      'GPU': 'AMD RDNA 3 8.6 TFLOPS',
      'RAM': '16GB LPDDR5',
      'Storage': '512GB NVMe SSD',
      'Screen': '7" Full HD 120Hz touchscreen',
      'Battery': 'Hingga 2 jam gaming',
      'Weight': '608g',
      'OS': 'Windows 11'
    },
    rating: 4.2,
    reviewCount: 98,
    releaseDate: '2023-06-13',
    images: [
      'https://images.unsplash.com/photo-1621076816786-b68b8c5ee7a6?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop'
    ],
    isPremium: false,
    slug: 'asus-rog-ally'
  }
];

export const getProductBySlug = (slug: string) => {
  return products.find(product => product.slug === slug);
};

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductsByBrand = (brand: string) => {
  return products.filter(product => product.brand === brand);
};

export const getPopularProducts = () => {
  return products
    .filter(product => product.rating >= 4.5)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 8);
};

export const getLatestProducts = () => {
  return products
    .sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime())
    .slice(0, 8);
};
