'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Star, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      category: 'Smartphone',
      price: 'Rp 24.999.000',
      rating: 4.8,
      image: '/api/placeholder/600/400',
      description: 'Smartphone premium dengan chip A17 Pro dan kamera terbaik di kelasnya.',
      badge: 'Best Seller',
      slug: 'iphone-15-pro-max',
      highlights: ['A17 Pro Chip', 'Titanium Design', '48MP Camera']
    },
    {
      id: 2,
      name: 'MacBook Pro M3',
      brand: 'Apple',
      category: 'Laptop',
      price: 'Rp 45.999.000',
      rating: 4.9,
      image: '/api/placeholder/600/400',
      description: 'Laptop powerhouse untuk profesional dengan performa luar biasa.',
      badge: 'Editor Choice',
      slug: 'macbook-pro-m3',
      highlights: ['M3 Pro Chip', '18-hour Battery', 'Liquid Retina XDR']
    },
    {
      id: 3,
      name: 'Sony A7R V',
      brand: 'Sony',
      category: 'Kamera',
      price: 'Rp 89.999.000',
      rating: 4.7,
      image: '/api/placeholder/600/400',
      description: 'Kamera mirrorless full-frame dengan resolusi 61MP.',
      badge: 'New Release',
      slug: 'sony-a7r-v',
      highlights: ['61MP Sensor', '8K Video', 'AI Focus']
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentProduct = featuredProducts[currentSlide];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 opacity-20 scale-100"
          style={{ backgroundImage: `url(${currentProduct.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-purple-600/20 animate-pulse" />
      </div>

      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl animate-pulse delay-2000" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-screen flex items-center">
        <div className="max-w-3xl text-white transition-all duration-1000 translate-y-0 opacity-100">
          {/* Top badges */}
          <div className="flex items-center gap-3 mb-6">
            <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-none px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              {currentProduct.badge}
            </Badge>
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
              <TrendingUp className="w-4 h-4 mr-2" />
              {currentProduct.category}
            </Badge>
          </div>

          {/* Title with animation */}
          <div className="mb-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              {currentProduct.name}
            </h1>
            <p className="text-2xl text-blue-300 font-light">
              by {currentProduct.brand}
            </p>
          </div>

          {/* Description */}
          <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
            {currentProduct.description}
          </p>

          {/* Key highlights */}
          <div className="flex flex-wrap gap-3 mb-8">
            {currentProduct.highlights.map((highlight, index) => (
              <div 
                key={index}
                className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
              >
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-2" />
                <span className="text-sm font-medium">{highlight}</span>
              </div>
            ))}
          </div>

          {/* Rating and Price */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
            <div className="flex items-center">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(currentProduct.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-3 text-lg text-gray-300">
                {currentProduct.rating} <span className="text-gray-400">(2,345 reviews)</span>
              </span>
            </div>
            
            <div className="flex items-baseline">
              <span className="text-4xl font-bold text-white">{currentProduct.price}</span>
              <span className="ml-2 text-gray-400 line-through">Rp 29.999.000</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg group"
              asChild
            >
              <Link href={`/produk/${currentProduct.slug}`}>
                Baca Review Lengkap
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg"
              asChild
            >
              <Link href={`/perbandingan?add=${currentProduct.slug}`}>
                Bandingkan Produk
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3">
        {featuredProducts.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white w-12 shadow-lg shadow-white/50'
                : 'bg-white/30 hover:bg-white/50 w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Enhanced Side Info */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white border border-white/20">
        <div className="flex items-center mb-4">
          <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
          <p className="text-sm font-medium">Trending Now</p>
        </div>
        <div className="space-y-3">
          {featuredProducts.slice(0, 3).map((product, index) => (
            <div
              key={product.id}
              className={`flex items-center space-x-3 cursor-pointer p-3 rounded-xl transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white/20 scale-105 shadow-lg' 
                  : 'hover:bg-white/10'
              }`}
              onClick={() => goToSlide(index)}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                index === currentSlide ? 'bg-blue-600' : 'bg-gray-700'
              }`}>
                {index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{product.name}</p>
                <p className="text-xs text-gray-400">{product.price}</p>
              </div>
              {index === currentSlide && (
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
