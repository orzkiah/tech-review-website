'use client';

import Link from 'next/link';
import { getProductsByCategory } from '@/data/products';

const kameraProducts = getProductsByCategory('kamera');

export default function KategoriKameraPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-3">📷</span>
            <h1 className="text-4xl font-bold">Kamera</h1>
          </div>
          <p className="text-xl opacity-90 mb-6">
            Review kamera digital terbaik untuk fotografi dan videografi: mirrorless, DSLR, dan cinema cameras
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              {kameraProducts.length} Produk Tersedia
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              Update Terbaru: 2024
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              Review Professional
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Filter Kamera</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Semua Brand</option>
                <option>Sony</option>
                <option>Canon</option>
                <option>Nikon</option>
                <option>Fujifilm</option>
                <option>Panasonic</option>
                <option>OM System</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Kamera</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Semua Tipe</option>
                <option>Mirrorless</option>
                <option>DSLR</option>
                <option>Cinema Camera</option>
                <option>Compact Camera</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sensor Size</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Semua Sensor</option>
                <option>Full Frame</option>
                <option>APS-C</option>
                <option>Micro Four Thirds</option>
                <option>Medium Format</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Penggunaan</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Semua Penggunaan</option>
                <option>Photography</option>
                <option>Videography</option>
                <option>Hybrid</option>
                <option>Professional</option>
                <option>Enthusiast</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {kameraProducts.map((product) => (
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
                    <span className="text-sm font-medium text-green-600">{product.brand}</span>
                    <div className="flex items-center">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm ml-1 font-medium">{product.rating}</span>
                      <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-green-600">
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

        {/* Camera Buying Guide */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">📖 Panduan Membeli Kamera</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">🎯 Tips Memilih Kamera</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Tentukan jenis fotografi yang diminati
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Pilih sensor size sesuai kebutuhan dan budget
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Pertimbangkan lensa ecosystem yang tersedia
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Cek video features jika videografi penting
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Perhatikan ergonomis dan berat kamera
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">⚡ Rekomendasi per Kebutuhan</h3>
              <div className="space-y-3">
                <div className="border-l-4 border-green-500 pl-4">
                  <strong>Professional Photography:</strong> Sony A7R V, Canon R6 Mark II
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <strong>Videography:</strong> Sony FX30, Panasonic S5 II
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <strong>Enthusiast:</strong> Fujifilm X-T5, Nikon Z9
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <strong>Travel:</strong> Fujifilm X-T5, Sony A7C
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <strong>Beginner:</strong> Canon R50, Sony ZV-E10
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">📊 Perbandingan Kamera Populer</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Model</th>
                  <th className="text-left py-3 px-4">Harga</th>
                  <th className="text-left py-3 px-4">Sensor</th>
                  <th className="text-left py-3 px-4">Resolusi</th>
                  <th className="text-left py-3 px-4">Video</th>
                  <th className="text-left py-3 px-4">Rating</th>
                </tr>
              </thead>
              <tbody>
                {kameraProducts.slice(0, 5).map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-gray-500">{product.brand}</div>
                    </td>
                    <td className="py-3 px-4">Rp {product.price.toLocaleString('id-ID')}</td>
                    <td className="py-3 px-4">{product.specifications.Sensor}</td>
                    <td className="py-3 px-4">{product.specifications.Sensor.split(' ')[0]}</td>
                    <td className="py-3 px-4">{product.specifications.Video}</td>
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
