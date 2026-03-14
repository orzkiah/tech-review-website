'use client';

import { useState } from 'react';
import Link from 'next/link';
import { products, getPopularProducts } from '@/data/products';
import { userReviews, getReviewsByProductId, getAverageRating } from '@/data/reviews';

export default function ReviewPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const categories = ['all', 'smartphone', 'laptop', 'kamera', 'audio', 'gaming'];
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  // Get products with reviews
  const productsWithReviews = filteredProducts.map(product => ({
    ...product,
    reviews: getReviewsByProductId(product.id),
    averageRating: getAverageRating(product.id),
    totalReviews: getReviewsByProductId(product.id).length
  })).filter(product => product.reviews.length > 0);

  // Sort products
  const sortedProducts = [...productsWithReviews].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.averageRating - a.averageRating;
      case 'reviews':
        return b.totalReviews - a.totalReviews;
      case 'latest':
      default:
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
    }
  });

  const recentReviews = userReviews
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Review Produk</h1>
          <p className="text-xl opacity-90">
            Review mendalam dan jujur dari pengguna nyata untuk membantu Anda membuat keputusan pembelian terbaik
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {productsWithReviews.length}
            </div>
            <div className="text-gray-600">Produk Direview</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {userReviews.length}
            </div>
            <div className="text-gray-600">Total Review</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {Math.round(userReviews.reduce((acc, review) => acc + review.rating, 0) / userReviews.length * 10) / 10}
            </div>
            <div className="text-gray-600">Rating Rata-rata</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">
              {userReviews.filter(r => r.verified).length}
            </div>
            <div className="text-gray-600">Review Terverifikasi</div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full transition-colors ${
                      selectedCategory === category
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {category === 'all' ? 'Semua' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Urutkan</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="latest">Terbaru</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="reviews">Review Terbanyak</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products with Reviews */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Produk dengan Review</h2>
            <div className="space-y-6">
              {sortedProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex gap-6">
                    <Link href={`/produk/${product.slug}`} className="flex-shrink-0">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-24 h-24 object-cover rounded-lg hover:scale-105 transition-transform"
                      />
                    </Link>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Link 
                            href={`/produk/${product.slug}`}
                            className="font-semibold text-lg hover:text-teal-600 transition-colors"
                          >
                            {product.name}
                          </Link>
                          <p className="text-sm text-gray-500">{product.brand}</p>
                        </div>
                        <span className="text-lg font-bold text-teal-600">
                          Rp {product.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center">
                          <span className="text-yellow-500">★</span>
                          <span className="font-semibold ml-1">{product.averageRating}</span>
                          <span className="text-gray-500 ml-1">({product.totalReviews} review)</span>
                        </div>
                        <span className="text-sm text-gray-500 capitalize">{product.category}</span>
                      </div>

                      <div className="mb-3">
                        <div className="flex items-center text-sm text-gray-600 mb-1">
                          <span>Distribusi Rating</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[5, 4, 3, 2, 1].map((rating) => {
                            const count = product.reviews.filter(r => r.rating === rating).length;
                            const percentage = product.totalReviews > 0 ? (count / product.totalReviews) * 100 : 0;
                            return (
                              <div key={rating} className="flex items-center gap-1 flex-1">
                                <span className="text-xs w-3">{rating}</span>
                                <div className="flex-1 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-yellow-500 h-2 rounded-full" 
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                                <span className="text-xs w-8 text-right">{count}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Recent Reviews for this product */}
                      <div className="space-y-2">
                        {product.reviews.slice(0, 2).map((review) => (
                          <div key={review.id} className="border-t pt-2">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{review.userName}</span>
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <span 
                                      key={i} 
                                      className={`text-xs ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                                    >
                                      ★
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <span className="text-xs text-gray-500">
                                {new Date(review.date).toLocaleDateString('id-ID', { 
                                  month: 'short', 
                                  day: 'numeric' 
                                })}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 line-clamp-2">{review.comment}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <Link 
                          href={`/produk/${product.slug}#reviews`}
                          className="text-teal-600 text-sm hover:text-teal-700"
                        >
                          Lihat semua review →
                        </Link>
                        {product.isPremium && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">
                            Premium
                          </span>
                        )}
                      </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">⭐</div>
            <h3 className="text-xl font-semibold mb-2">Belum Ada Review</h3>
            <p className="text-gray-600">
              Produk di kategori ini belum memiliki review
            </p>
          </div>
        )}
      </div>

      {/* Recent Reviews Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
          <h3 className="text-lg font-semibold mb-4">Review Terbaru</h3>
          <div className="space-y-4">
            {recentReviews.map((review) => {
              const product = products.find(p => p.id === review.productId);
              return (
                <div key={review.id} className="border-b pb-4 last:border-b-0">
                  <div className="flex items-start gap-3">
                    <img
                      src={product?.images[0]}
                      alt={product?.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <Link 
                        href={`/produk/${product?.slug}`}
                        className="font-medium text-sm hover:text-teal-600 transition-colors"
                      >
                        {product?.name}
                      </Link>
                      <div className="flex items-center gap-2 my-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <span 
                              key={i} 
                              className={`text-xs ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        {review.verified && (
                          <span className="bg-green-100 text-green-800 px-1 py-0.5 rounded text-xs">
                            ✓
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{review.comment}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-500">{review.userName}</span>
                        <span className="text-xs text-gray-500">
                          {new Date(review.date).toLocaleDateString('id-ID', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Review Guidelines */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">📝 Cara Menulis Review</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Berikan rating yang objektif dan jujur
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Tulis pengalaman penggunaan secara detail
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Sebutkan kelebihan dan kekurangan produk
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Bandingkan dengan produk serupa jika perlu
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Gunakan bahasa yang sopan dan konstruktif
            </li>
          </ul>
        </div>
      </div>

        {/* Top Reviewers Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">🏆 Top Reviewers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from(new Set(userReviews.map(r => r.userName)))
              .slice(0, 3)
              .map((reviewerName, index) => {
                const reviewerReviews = userReviews.filter(r => r.userName === reviewerName);
                const avgRating =
                  reviewerReviews.reduce((acc, r) => acc + r.rating, 0) /
                  reviewerReviews.length;

                return (
                  <div key={reviewerName} className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                      {reviewerName.charAt(0)}
                    </div>
                    <h3 className="font-semibold mb-1">{reviewerName}</h3>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium">{avgRating.toFixed(1)}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {reviewerReviews.length} review
                    </p>
                    <div className="flex justify-center gap-1 mt-2">
                      {index === 0 && <span className="text-2xl">🥇</span>}
                      {index === 1 && <span className="text-2xl">🥈</span>}
                      {index === 2 && <span className="text-2xl">🥉</span>}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}
