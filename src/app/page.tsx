'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import ProductGrid from '@/components/home/ProductGrid';
import ReviewSection from '@/components/home/ReviewSection';
import ArticleSection from '@/components/home/ArticleSection';
import ComparisonPreview from '@/components/home/ComparisonPreview';
import { products, getPopularProducts, getLatestProducts } from '@/data/products';
import { userReviews, getReviewsByProductId } from '@/data/reviews';
import { getLatestArticles, getFeaturedArticles } from '@/data/articles';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

// Get real data
const popularProducts = getPopularProducts();
const latestProducts = getLatestProducts();
const featuredArticles = getFeaturedArticles();
const latestReviews = userReviews
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 6);

export default function HomePage() {
  const [apiProducts, setApiProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      
      if (data.success) {
        setApiProducts(data.data);
      } else {
        setError('Failed to load products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  // Use API products if available, fallback to static data
  const displayProducts = apiProducts.length > 0 ? apiProducts : latestProducts.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <HeroSection />
        
        {/* Categories */}
        <CategorySection />
        
        {/* Latest Products */}
        <ProductGrid
          title="Produk Terbaru"
          products={displayProducts}
          viewAllLink="/produk"
          isLoading={isLoading}
        />
        
        {/* Popular Products */}
        <ProductGrid
          title="Produk Populer"
          products={popularProducts}
          viewAllLink="/produk?sort=popular"
        />
        
        {/* Comparison Preview */}
        <ComparisonPreview />
        
        {/* Latest Reviews */}
        <ReviewSection />
        
        {/* Articles */}
        <ArticleSection />
        
        {/* Newsletter */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Dapatkan Review Terbaru
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Subscribe untuk mendapatkan notifikasi review produk terbaru dan tips teknologi langsung di email Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
