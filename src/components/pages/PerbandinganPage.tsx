'use client';

import { useState } from 'react';
import { products } from '@/data/products';

interface ComparisonItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  specifications: Record<string, string>;
  rating: number;
  images: string[];
}

export default function PerbandinganPage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'smartphone', 'laptop', 'kamera', 'audio', 'gaming'];
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const comparisonProducts = filteredProducts.filter(p => 
    selectedProducts.includes(p.id)
  ) as ComparisonItem[];

  const addToComparison = (productId: string) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
    } else if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const clearComparison = () => {
    setSelectedProducts([]);
  };

  const getSpecKeys = () => {
    if (comparisonProducts.length === 0) return [];
    const allKeys = comparisonProducts.flatMap(p => Object.keys(p.specifications));
    return [...new Set(allKeys)].slice(0, 8); // Limit to 8 most important specs
  };

  const popularComparisons = [
    {
      name: 'Flagship Smartphone 2024',
      products: ['iphone-15-pro-max', 'samsung-galaxy-s24-ultra', 'google-pixel-8-pro'],
      description: 'Bandingkan flagship smartphone terbaik tahun 2024'
    },
    {
      name: 'Laptop Gaming Premium',
      products: ['macbook-pro-16-m3-max', 'asus-rog-zephyrus-g16', 'dell-xps-15'],
      description: 'Pilih laptop gaming terbaik untuk performa maksimal'
    },
    {
      name: 'Kamera Mirrorless Professional',
      products: ['sony-alpha-7r-v', 'canon-eos-r6-mark-2', 'nikon-z9'],
      description: 'Kamera mirrorless terbaik untuk fotografi profesional'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Perbandingan Produk</h1>
          <p className="text-xl opacity-90">
            Bandingkan spesifikasi dan harga produk teknologi side-by-side untuk membuat keputusan terbaik
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Popular Comparisons */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">🔥 Perbandingan Populer</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {popularComparisons.map((comparison, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-lg mb-2">{comparison.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{comparison.description}</p>
                <button
                  onClick={() => setSelectedProducts(comparison.products)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Lihat Perbandingan
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Pilih Kategori</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category === 'all' ? 'Semua' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Product Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">
              Pilih Produk ({selectedProducts.length}/3)
            </h3>
            {selectedProducts.length > 0 && (
              <button
                onClick={clearComparison}
                className="text-red-600 hover:text-red-700 text-sm"
              >
                Hapus Semua
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => {
              const isSelected = selectedProducts.includes(product.id);
              return (
                <div
                  key={product.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => addToComparison(product.id)}
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{product.name}</h4>
                      <p className="text-xs text-gray-500">{product.brand}</p>
                      <p className="text-sm font-semibold text-blue-600 mt-1">
                        Rp {product.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        {comparisonProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold">Hasil Perbandingan</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left py-3 px-4 font-semibold">Fitur</th>
                    {comparisonProducts.map((product) => (
                      <th key={product.id} className="text-center py-3 px-4 min-w-[200px]">
                        <div className="flex flex-col items-center">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded mb-2"
                          />
                          <div className="font-semibold text-sm">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.brand}</div>
                          <div className="text-lg font-bold text-blue-600 mt-1">
                            Rp {product.price.toLocaleString('id-ID')}
                          </div>
                          <div className="flex items-center justify-center mt-1">
                            <span className="text-yellow-500">★</span>
                            <span className="text-sm ml-1">{product.rating}</span>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3 px-4 font-semibold">Harga</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id} className="py-3 px-4 text-center">
                        <span className="font-bold text-blue-600">
                          Rp {product.price.toLocaleString('id-ID')}
                        </span>
                      </td>
                    ))}
                  </tr>
                  
                  {getSpecKeys().map((key) => (
                    <tr key={key} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{key}</td>
                      {comparisonProducts.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-center text-sm">
                          {product.specifications[key] || '-'}
                        </td>
                      ))}
                    </tr>
                  ))}
                  
                  <tr className="bg-gray-50">
                    <td className="py-3 px-4 font-semibold">Keunggulan</td>
                    {comparisonProducts.map((product) => (
                      <td key={product.id} className="py-3 px-4 text-center">
                        <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors">
                          Pilih Ini
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {comparisonProducts.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">⚖️</div>
            <h3 className="text-xl font-semibold mb-2">Belum Ada Produk Dipilih</h3>
            <p className="text-gray-600 mb-6">
              Pilih 2-3 produk di atas untuk membandingkan spesifikasi dan harga
            </p>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">💡 Tips Membandingkan Produk</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">🎯 Faktor Penting</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Sesuaikan spesifikasi dengan kebutuhan utama
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Bandingkan nilai harga terhadap fitur yang ditawarkan
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Perhatikan after-sales service dan garansi
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Cek review dari pengguna lain
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">⚠️ Hindari Kesalahan</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  Jangan terpaku pada spesifikasi tertinggi saja
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  Jangan mengabaikan ekosistem dan kompatibilitas
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  Jangan lupa biaya tambahan (aksesori, asuransi)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">✗</span>
                  Jangan terburu-buru tanpa riset yang cukup
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
