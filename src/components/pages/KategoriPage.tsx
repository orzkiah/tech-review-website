'use client';

import { useState } from 'react';
import Link from 'next/link';
import { products, getProductsByCategory } from '@/data/products';

const categories = [
  { 
    id: 'smartphone', 
    name: 'Smartphone', 
    description: 'Review smartphone terbaru dari flagship hingga mid-range',
    icon: '📱',
    count: getProductsByCategory('smartphone').length,
    color: 'bg-blue-500'
  },
  { 
    id: 'laptop', 
    name: 'Laptop', 
    description: 'Laptop untuk produktivitas, gaming, dan content creation',
    icon: '💻',
    count: getProductsByCategory('laptop').length,
    color: 'bg-purple-500'
  },
  { 
    id: 'kamera', 
    name: 'Kamera', 
    description: 'Kamera digital untuk fotografi dan videografi profesional',
    icon: '📷',
    count: getProductsByCategory('kamera').length,
    color: 'bg-green-500'
  },
  { 
    id: 'audio', 
    name: 'Audio', 
    description: 'Headphone, speaker, dan perangkat audio premium',
    icon: '🎧',
    count: getProductsByCategory('audio').length,
    color: 'bg-red-500'
  },
  { 
    id: 'gaming', 
    name: 'Gaming', 
    description: 'Console, handheld gaming, dan aksesori gaming',
    icon: '🎮',
    count: getProductsByCategory('gaming').length,
    color: 'bg-orange-500'
  }
];

export default function KategoriPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const featuredProducts = selectedCategory 
    ? getProductsByCategory(selectedCategory).slice(0, 6)
    : products.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Kategori Produk</h1>
          <p className="text-xl opacity-90">
            Jelajahi kategori produk teknologi terlengkap dengan review mendalam dan perbandingan harga
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/kategori/${category.id}`}
              className="group"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className={`${category.color} h-32 flex items-center justify-center`}>
                  <span className="text-6xl">{category.icon}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {category.count} produk
                    </span>
                    <span className="text-blue-600 font-semibold group-hover:text-blue-700">
                      Lihat Semua →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Featured Products */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6">
            {selectedCategory ? `Produk ${categories.find(c => c.id === selectedCategory)?.name}` : 'Produk Terpopuler'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/produk/${product.slug}`}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="aspect-square bg-gray-100 relative overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.isPremium && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        Premium
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">{product.brand}</span>
                      <div className="flex items-center">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm ml-1">{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-blue-600">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-xs text-gray-500">
                        {product.reviewCount} review
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition-colors ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Semua
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
