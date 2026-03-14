'use client';

import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';

const smartphoneProducts = getProductsByCategory('smartphone');

export default function KategoriSmartphonePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-3">📱</span>
            <h1 className="text-4xl font-bold">Smartphone</h1>
          </div>
          <p className="text-xl opacity-90 mb-6">
            Review dan perbandingan smartphone terbaik, mulai dari flagship premium hingga mid-range dengan nilai terbaik
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              {smartphoneProducts.length} Produk Tersedia
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              Update Terbaru: 2024
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              Review Mendalam
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Filter Smartphone</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Semua Brand</option>
                <option>Apple</option>
                <option>Samsung</option>
                <option>Google</option>
                <option>OnePlus</option>
                <option>Xiaomi</option>
                <option>Sony</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rentang Harga</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Semua Harga</option>
                <option>Dibawah 10 Juta</option>
                <option>10-15 Juta</option>
                <option>15-20 Juta</option>
                <option>Diatas 20 Juta</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Semua Rating</option>
                <option>4.5 keatas</option>
                <option>4.0 keatas</option>
                <option>3.5 keatas</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fitur</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Semua Fitur</option>
                <option>5G Support</option>
                <option>Wireless Charging</option>
                <option>Water Resistant</option>
                <option>Dual Camera</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {smartphoneProducts.map((product) => (
            <Link
              key={product.id}
              href={`/produk/${product.slug}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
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
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    {product.category}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-600">{product.brand}</span>
                    <div className="flex items-center">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm ml-1 font-medium">{product.rating}</span>
                      <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-blue-600">
                      Rp {product.price.toLocaleString('id-ID')}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(product.releaseDate).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(product.specifications).slice(0, 2).map(([key, value]) => (
                      <span key={key} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {key}: {value.split(' ')[0]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Buying Guide */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">📖 Panduan Membeli Smartphone</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">🎯 Tips Memilih Smartphone</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Tentukan budget yang sesuai dengan kebutuhan
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Pilih processor yang sesuai dengan penggunaan (gaming, produktivitas, dll)
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Perhatikan kapasitas RAM dan storage
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Cek kualitas kamera jika fotografi penting
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Pertimbangkan daya tahan baterai
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">⚡ Rekomendasi per Kebutuhan</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <strong>Photography:</strong> iPhone 15 Pro Max, Google Pixel 8 Pro
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <strong>Gaming:</strong> ASUS ROG Phone, OnePlus 12
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <strong>Productivitas:</strong> Samsung Galaxy S24 Ultra, iPhone 15 Pro
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <strong>Value for Money:</strong> Xiaomi 14 Pro, OnePlus 12
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <strong>Premium:</strong> iPhone 15 Pro Max, Samsung Galaxy S24 Ultra
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">📊 Perbandingan Smartphone Populer</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Model</th>
                  <th className="text-left py-3 px-4">Harga</th>
                  <th className="text-left py-3 px-4">Layar</th>
                  <th className="text-left py-3 px-4">Chip</th>
                  <th className="text-left py-3 px-4">Kamera</th>
                  <th className="text-left py-3 px-4">Rating</th>
                </tr>
              </thead>
              <tbody>
                {smartphoneProducts.slice(0, 5).map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.brand}</div>
                    </td>
                    <td className="py-3 px-4">Rp {product.price.toLocaleString('id-ID')}</td>
                    <td className="py-3 px-4">{product.specifications.Layar}</td>
                    <td className="py-3 px-4">{product.specifications.Chip}</td>
                    <td className="py-3 px-4">{product.specifications['Kamera Utama'].split(' ')[0]}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1">{product.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
