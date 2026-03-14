export interface UserReview {
  id: string;
  productId: string;
  productName: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export const userReviews: UserReview[] = [
  // iPhone 15 Pro Max Reviews
  {
    id: '1',
    productId: '1',
    productName: 'iPhone 15 Pro Max',
    userName: 'Budi Santoso',
    rating: 5,
    comment: 'Sangat puas dengan iPhone 15 Pro Max! Kamera Pro nya luar biasa, terutama untuk foto portrait. Desain titanium terasa premium dan lebih ringan dari generasi sebelumnya. Battery life juga cukup baik untuk penggunaan sehari-hari.',
    date: '2024-01-10',
    helpful: 234,
    verified: true
  },
  {
    id: '2',
    productId: '1',
    productName: 'iPhone 15 Pro Max',
    userName: 'Sarah Wijaya',
    rating: 4,
    comment: 'iPhone 15 Pro memang powerful, tapi harga nya sangat tinggi. Fitur Dynamic Island sudah biasa sekarang. Yang paling saya suka adalah chip A17 Pro yang sangat smooth untuk gaming dan editing video.',
    date: '2024-01-12',
    helpful: 156,
    verified: true
  },
  {
    id: '3',
    productId: '1',
    productName: 'iPhone 15 Pro Max',
    userName: 'Rizky Pratama',
    rating: 5,
    comment: 'Upgrade dari iPhone 13 Pro dan perbedaan sangat signifikan! Layar lebih cerah, kamera jauh lebih baik, dan performa sangat cepat. USB-C adalah welcome addition. Highly recommended!',
    date: '2024-01-15',
    helpful: 89,
    verified: false
  },

  // Samsung Galaxy S24 Ultra Reviews
  {
    id: '4',
    productId: '2',
    productName: 'Samsung Galaxy S24 Ultra',
    userName: 'Ahmad Fauzi',
    rating: 5,
    comment: 'S24 Ultra adalah monster produktivitas! S Pen sangat membantu untuk note-taking dan editing foto. Kamera 200MP luar biasa, terutama zoom 10x yang masih jelas. Layar Dynamic AMOLED 2X terbaik di kelasnya.',
    date: '2024-02-01',
    helpful: 312,
    verified: true
  },
  {
    id: '5',
    productId: '2',
    productName: 'Samsung Galaxy S24 Ultra',
    userName: 'Maya Putri',
    rating: 4,
    comment: 'Sangat puas dengan fitur-fiturnya, tapi ukurannya terlalu besar dan berat untuk saya. S Pen sangat berguna untuk kerja. Kamera memang top class, tapi harganya sangat premium.',
    date: '2024-02-03',
    helpful: 198,
    verified: true
  },
  {
    id: '6',
    productId: '2',
    productName: 'Samsung Galaxy S24 Ultra',
    userName: 'Kevin Chen',
    rating: 5,
    comment: 'Best Android phone saat ini! AI features sangat membantu, terutama Circle to Search dan Live Translate. Battery life sangat baik, bisa seharian untuk heavy usage. Recommended untuk power users.',
    date: '2024-02-05',
    helpful: 145,
    verified: false
  },

  // Google Pixel 8 Pro Reviews
  {
    id: '7',
    productId: '3',
    productName: 'Google Pixel 8 Pro',
    userName: 'Diana Kusuma',
    rating: 5,
    comment: 'Pixel 8 Pro adalah king of smartphone photography! AI magic nya luar biasa, terutama Magic Eraser dan Best Take. Update Android 7 tahun adalah value yang sangat besar. Pure Android experience sangat smooth.',
    date: '2024-01-20',
    helpful: 267,
    verified: true
  },
  {
    id: '8',
    productId: '3',
    productName: 'Google Pixel 8 Pro',
    userName: 'Rizki Hidayat',
    rating: 4,
    comment: 'Camera memang sangat bagus, tapi performa gaming kurang maksimal dibandingkan flagship lain. Battery life cukup baik. Yang saya suka adalah fitur AI yang sangat membantu sehari-hari.',
    date: '2024-01-22',
    helpful: 134,
    verified: true
  },
  {
    id: '9',
    productId: '3',
    productName: 'Google Pixel 8 Pro',
    userName: 'Lisa Anderson',
    rating: 5,
    comment: 'Coming from iPhone, Pixel 8 Pro adalah pleasant surprise! Camera processing sangat natural, tidak over-processed. Call Screen dan spam detection sangat membantu. Love the clean Android experience!',
    date: '2024-01-25',
    helpful: 98,
    verified: false
  },

  // MacBook Pro 16" M3 Max Reviews
  {
    id: '10',
    productId: '7',
    productName: 'MacBook Pro 16" M3 Max',
    userName: 'Andi Wijaya',
    rating: 5,
    comment: 'MacBook Pro dengan M3 Max adalah beast! Video editing 4K smooth tanpa lag, rendering sangat cepat. Layar Liquid Retina XDR sangat stunning untuk creative work. Battery life bisa seharian untuk heavy usage.',
    date: '2024-01-05',
    helpful: 189,
    verified: true
  },
  {
    id: '11',
    productId: '7',
    productName: 'MacBook Pro 16" M3 Max',
    userName: 'Catherine Lee',
    rating: 5,
    comment: 'Sebagai video editor, MacBook Pro M3 Max adalah dream machine. Export video 8K sangat cepat, color grading smooth. Keyboard dan trackpad terbaik di kelasnya. Worth every penny!',
    date: '2024-01-08',
    helpful: 156,
    verified: true
  },
  {
    id: '12',
    productId: '7',
    productName: 'MacBook Pro 16" M3 Max',
    userName: 'Michael Tan',
    rating: 4,
    comment: 'Performa sangat luar biasa, tapi harganya sangat tinggi. Untuk development dan machine learning, M3 Max sangat powerful. Thermal management sangat baik, tidak overheating.',
    date: '2024-01-10',
    helpful: 87,
    verified: false
  },

  // Dell XPS 15 Reviews
  {
    id: '13',
    productId: '8',
    productName: 'Dell XPS 15',
    userName: 'Hendra Kurniawan',
    rating: 4,
    comment: 'XPS 15 adalah Windows laptop terbaik yang pernah saya punya. Build quality premium, layar InfinityEdge sangat bezel-less. Performa untuk daily tasks sangat smooth, tapi thermal management bisa lebih baik.',
    date: '2024-01-18',
    helpful: 145,
    verified: true
  },
  {
    id: '14',
    productId: '8',
    productName: 'Dell XPS 15',
    userName: 'Jessica Wong',
    rating: 5,
    comment: 'Perfect balance antara portabilitas dan performance! Layar 4K OLED sangat gorgeous untuk photo editing. Keyboard nyaman untuk typing lama. Recommended untuk creative professionals.',
    date: '2024-01-20',
    helpful: 112,
    verified: true
  },
  {
    id: '15',
    productId: '8',
    productName: 'Dell XPS 15',
    userName: 'David Park',
    rating: 4,
    comment: 'Great laptop overall, tapi fan noise bisa quite loud under load. Battery life decent untuk Windows laptop. Design sangat sleek dan professional. Good value compared to MacBook.',
    date: '2024-01-22',
    helpful: 78,
    verified: false
  },

  // ASUS ROG Zephyrus G16 Reviews
  {
    id: '16',
    productId: '9',
    productName: 'ASUS ROG Zephyrus G16',
    userName: 'Gaming Master',
    rating: 5,
    comment: 'Best gaming laptop 2024! RTX 4080 handle semua games di 4K high settings. Layar 240Hz super smooth untuk competitive gaming. Cooling system sangat efektif, tidak overheating.',
    date: '2024-02-10',
    helpful: 234,
    verified: true
  },
  {
    id: '17',
    productId: '9',
    productName: 'ASUS ROG Zephyrus G16',
    userName: 'Pro Gamer 2024',
    rating: 5,
    comment: 'Upgrade dari ROG G14 dan perbedaan huge! RTX 4080 sangat powerful untuk ray tracing. Design lebih dewasa dibandingkan gaming laptop lain. Battery life surprisingly good untuk gaming laptop.',
    date: '2024-02-12',
    helpful: 189,
    verified: true
  },
  {
    id: '18',
    productId: '9',
    productName: 'ASUS ROG Zephyrus G16',
    userName: 'Casual Gamer',
    rating: 4,
    comment: 'Great gaming laptop, tapi quite heavy untuk dibawa kemana-mana. Performance sangat baik untuk gaming dan content creation. ROG Nebula display sangat stunning!',
    date: '2024-02-15',
    helpful: 98,
    verified: false
  },

  // Sony Alpha 7R V Reviews
  {
    id: '19',
    productId: '13',
    productName: 'Sony Alpha 7R V',
    userName: 'Pro Photographer',
    rating: 5,
    comment: 'A7R V adalah landscape photographer dream! 61MP memberikan detail yang luar biasa, dynamic range sangat baik. AI autofocus sangat cerdas, tracking mata untuk wildlife photography sempurna.',
    date: '2024-01-25',
    helpful: 298,
    verified: true
  },
  {
    id: '20',
    productId: '13',
    productName: 'Sony Alpha 7R V',
    userName: 'Wildlife Shooter',
    rating: 5,
    comment: 'Coming from A7R IV, improvement di autofocus sangat signifikan! AI processing unit membuat tracking lebih reliable. 8K video quality sangat baik untuk professional work.',
    date: '2024-01-28',
    helpful: 234,
    verified: true
  },
  {
    id: '21',
    productId: '13',
    productName: 'Sony Alpha 7R V',
    userName: 'Hobbyist Photo',
    rating: 4,
    comment: 'Amazing camera tapi learning curve quite steep. File sizes sangat besar, need powerful computer untuk editing. Build quality premium, weather sealing sangat baik.',
    date: '2024-01-30',
    helpful: 145,
    verified: false
  },

  // Canon EOS R6 Mark II Reviews
  {
    id: '22',
    productId: '14',
    productName: 'Canon EOS R6 Mark II',
    userName: 'Canon Fan',
    rating: 5,
    comment: 'Perfect hybrid camera! Photo quality excellent dengan Canon colors yang legendaris. 8K video sangat smooth, autofocus sangat cepat dan reliable. Full articulating screen sangat membantu.',
    date: '2024-02-05',
    helpful: 267,
    verified: true
  },
  {
    id: '23',
    productId: '14',
    productName: 'Canon EOS R6 Mark II',
    userName: 'Video Creator',
    rating: 5,
    comment: 'Best value for money untuk hybrid shooter! 8K/60p video quality cinematic, Canon Log3 sangat flexible. Dual Pixel AF II sangat smooth untuk video work.',
    date: '2024-02-08',
    helpful: 198,
    verified: true
  },
  {
    id: '24',
    productId: '14',
    productName: 'Canon EOS R6 Mark II',
    userName: 'Beginner Pro',
    rating: 4,
    comment: 'Great camera untuk upgrade dari entry level. Menu system intuitive, ergonomis sangat nyaman. Battery life sangat baik untuk full day shooting.',
    date: '2024-02-10',
    helpful: 123,
    verified: false
  },

  // AirPods Pro 2 Reviews
  {
    id: '25',
    productId: '19',
    productName: 'AirPods Pro 2',
    userName: 'Apple Ecosystem',
    rating: 5,
    comment: 'AirPods Pro 2 adalah upgrade yang worth it! ANC 2x lebih baik dari gen 1, Adaptive Audio sangat smart. Spatial audio dengan dynamic head tracking sangat immersif.',
    date: '2024-01-15',
    helpful: 456,
    verified: true
  },
  {
    id: '26',
    productId: '19',
    productName: 'AirPods Pro 2',
    userName: 'Music Lover',
    rating: 5,
    comment: 'Sound quality sangat baik, bass deep dan treble clear. ANC sangat efektif untuk commute. Integration dengan iPhone seamless. Case dengan MagSafe sangat convenient.',
    date: '2024-01-18',
    helpful: 345,
    verified: true
  },
  {
    id: '27',
    productId: '19',
    productName: 'AirPods Pro 2',
    userName: 'Android User',
    rating: 3,
    comment: 'Good ANC tapi features terbatas di Android. Sound quality bagus tapi harganya premium. Better pilihan Android users dengan harga yang sama.',
    date: '2024-01-20',
    helpful: 123,
    verified: false
  },

  // PlayStation 5 Reviews
  {
    id: '28',
    productId: '25',
    productName: 'PlayStation 5',
    userName: 'PS5 Gamer',
    rating: 5,
    comment: 'PS5 adalah next-gen gaming yang sesungguhnya! SSD ultra-fast menghilangkan loading times. DualSense controller dengan haptic feedback sangat immersive. Exclusive games sangat top-notch.',
    date: '2024-01-08',
    helpful: 567,
    verified: true
  },
  {
    id: '29',
    productId: '25',
    productName: 'PlayStation 5',
    userName: 'Console Switcher',
    rating: 5,
    comment: 'Switch dari Xbox Series X dan PS5 lebih saya suka. DualSense controller game-changer, tembakan dan driving terasa sangat real. Exclusive games lebih banyak dan berkualitas.',
    date: '2024-01-10',
    helpful: 432,
    verified: true
  },
  {
    id: '30',
    productId: '25',
    productName: 'PlayStation 5',
    userName: 'Casual Gamer',
    rating: 4,
    comment: 'Great console tapi masih quite hard to find di retail. Game library growing steadily. Backward compatibility dengan PS4 sangat baik. Recommended untuk console gamers.',
    date: '2024-01-12',
    helpful: 234,
    verified: false
  },

  // Additional Reviews for Other Products
  {
    id: '31',
    productId: '4',
    productName: 'OnePlus 12',
    userName: 'OnePlus Fan',
    rating: 4,
    comment: 'OnePlus 12 kembali ke flagship track! Charging 100W sangat cepat, performa gaming smooth. Camera improvement signifikan tapi masih di bawah top players. Value for money sangat baik.',
    date: '2024-02-01',
    helpful: 189,
    verified: true
  },
  {
    id: '32',
    productId: '5',
    productName: 'Xiaomi 14 Pro',
    userName: 'Budget Hunter',
    rating: 5,
    comment: 'Best value flagship 2024! Kamera Leica sangat impressive, performa top-tier dengan harga lebih rendah. MIUI masih banyak bloatware tapi overall package sangat worth it.',
    date: '2024-02-03',
    helpful: 167,
    verified: true
  },
  {
    id: '33',
    productId: '10',
    productName: 'Lenovo ThinkPad X1 Carbon',
    userName: 'Business User',
    rating: 5,
    comment: 'ThinkPad X1 Carbon adalah business laptop perfect! Keyboard terbaik di kelasnya, trackpad sangat presisi. Ultra-light dan battery life excellent. Build quality military-grade.',
    date: '2024-02-05',
    helpful: 234,
    verified: true
  },
  {
    id: '34',
    productId: '11',
    productName: 'HP Spectre x360 14',
    userName: 'Creative Pro',
    rating: 4,
    comment: 'Beautiful 2-in-1 laptop! OLED layar stunning untuk creative work. Convertible design sangat flexible. Battery life decent tapi bisa lebih baik untuk premium laptop.',
    date: '2024-02-07',
    helpful: 145,
    verified: true
  },
  {
    id: '35',
    productId: '15',
    productName: 'Nikon Z9',
    userName: 'Pro Photographer',
    rating: 5,
    comment: 'Z9 adalah professional workhorse! 8K/60p video sangat smooth, 45MP sensor detail luar biasa. No mechanical shutter adalah game-changer untuk wildlife photography.',
    date: '2024-02-09',
    helpful: 198,
    verified: true
  },
  {
    id: '36',
    productId: '16',
    productName: 'Fujifilm X-T5',
    rating: 5,
    comment: 'X-T5 adalah retro-modern masterpiece! Film simulations terbaik di kelasnya, 40MP sensor detail luar biasa. Build quality premium dengan classic design yang timeless.',
    date: '2024-02-11',
    helpful: 167,
    verified: true
  },
  {
    id: '37',
    productId: '20',
    productName: 'Sony WH-1000XM5',
    userName: 'Audiophile',
    rating: 5,
    comment: 'Best noise cancellation headphone di market! Audio quality premium dengan bass yang deep. Comfortable untuk all-day wear. ANC sangat efektif untuk travel.',
    date: '2024-01-25',
    helpful: 389,
    verified: true
  },
  {
    id: '38',
    productId: '21',
    productName: 'Bose QuietComfort Ultra',
    userName: 'Comfort Seeker',
    rating: 5,
    comment: 'QC Ultra adalah king of comfort! Earcups sangat nyaman untuk penggunaan jangka panjang. ANC sangat baik, audio quality premium. Slightly heavy tapi worth it.',
    date: '2024-01-27',
    helpful: 298,
    verified: true
  },
  {
    id: '39',
    productId: '26',
    productName: 'Xbox Series X',
    userName: 'Xbox Fan',
    rating: 5,
    comment: 'Series X adalah powerhouse! Quick Resume game-changer untuk switching games. Game Pass ultimate value sangat luar biasa. Backward compatibility sangat extensive.',
    date: '2024-02-15',
    helpful: 445,
    verified: true
  },
  {
    id: '40',
    productId: '27',
    productName: 'Nintendo Switch OLED',
    userName: 'Nintendo Fan',
    rating: 5,
    comment: 'Switch OLED adalah best way to play Nintendo games! Layar 7" OLED sangat gorgeous, enhanced audio sangat baik. Form factor hybrid sangat flexible.',
    date: '2024-02-17',
    helpful: 367,
    verified: true
  },
  {
    id: '41',
    productId: '6',
    productName: 'Sony Xperia 1 V',
    userName: 'Cinema Lover',
    rating: 4,
    comment: 'Xperia 1 V adalah cinema smartphone! Layar 4K sangat crisp, creator mode sangat berguna. Pro-grade camera controls sangat lengkap. Harga premium tapi worth it untuk creators.',
    date: '2024-02-19',
    helpful: 156,
    verified: true
  },
  {
    id: '42',
    productId: '12',
    productName: 'Microsoft Surface Laptop 5',
    userName: 'Windows User',
    rating: 4,
    comment: 'Surface Laptop 5 sangat sleek dan powerful! Layar PixelSense sangat tajam, keyboard nyaman. Battery life sangat baik untuk Windows laptop. Premium build quality.',
    date: '2024-02-21',
    helpful: 134,
    verified: true
  },
  {
    id: '43',
    productId: '17',
    productName: 'Panasonic Lumix S5 II',
    userName: 'Video Creator',
    rating: 5,
    comment: 'S5 II adalah video monster! 6K recording sangat impressive, PDAF pertama Panasonic sangat baik. Value for money untuk cinema camera sangat tinggi.',
    date: '2024-02-23',
    helpful: 189,
    verified: true
  },
  {
    id: '44',
    productId: '18',
    userName: 'Outdoor Photographer',
    rating: 4,
    comment: 'OM-1 adalah rugged camera! Weather sealing terbaik di kelasnya, computational photography sangat impressive. Menu system intuitive untuk Olympus users.',
    date: '2024-02-25',
    helpful: 145,
    verified: true
  },
  {
    id: '45',
    productId: '22',
    productName: 'Sennheiser Momentum 4',
    userName: 'Audio Enthusiast',
    rating: 5,
    comment: 'Momentum 4 adalah audiophile choice! Audio quality sangat detailed dengan soundstage yang luas. Battery life 60 jam sangat luar biasa. Build premium dan comfortable.',
    date: '2024-01-30',
    helpful: 278,
    verified: true
  },
  {
    id: '46',
    productId: '23',
    productName: 'JBL Tour Pro 2',
    userName: 'Tech Enthusiast',
    rating: 4,
    comment: 'Tour Pro 2 sangat innovative! Smart case LCD sangat berguna, audio quality baik. ANC effective tapi tidak sebaik Sony atau Bose. Good value untuk features yang ditawarkan.',
    date: '2024-02-01',
    helpful: 123,
    verified: true
  },
  {
    id: '47',
    productId: '24',
    productName: 'Anker Soundcore Liberty 4',
    userName: 'Budget Buyer',
    rating: 4,
    comment: 'Liberty 4 adalah best value true wireless! Heart rate monitoring fitur unik, audio quality baik untuk price point. ANC decent tapi tidak sebaik premium options.',
    date: '2024-02-03',
    helpful: 98,
    verified: true
  },
  {
    id: '48',
    productId: '28',
    productName: 'Steam Deck',
    userName: 'PC Gamer',
    rating: 4,
    comment: 'Steam Deck adalah PC gaming di handheld! Performance impressive untuk indie games dan AAA games yang di-tweak. Battery life tergantung game, tapi overall very innovative.',
    date: '2024-02-20',
    helpful: 234,
    verified: true
  },
  {
    id: '49',
    productId: '29',
    productName: 'Meta Quest 3',
    userName: 'VR Enthusiast',
    rating: 5,
    comment: 'Quest 3 adalah VR mainstream breakthrough! Display resolution sangat baik, mixed reality capabilities game-changing. Comfort improved dari Quest 2.',
    date: '2024-02-22',
    helpful: 189,
    verified: true
  },
  {
    id: '50',
    productId: '30',
    productName: 'ASUS ROG Ally',
    userName: 'PC Gaming Fan',
    rating: 4,
    comment: 'ROG Ally adalah Windows gaming handheld yang powerful! Performa sangat baik untuk PC games, Windows 11 flexibility. Battery life short tapi expected untuk performance.',
    date: '2024-02-24',
    helpful: 156,
    verified: true
  }
];

export const getReviewsByProductId = (productId: string) => {
  return userReviews.filter(review => review.productId === productId);
};

export const getAverageRating = (productId: string) => {
  const reviews = getReviewsByProductId(productId);
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
};

export const getTotalReviews = (productId: string) => {
  return getReviewsByProductId(productId).length;
};
