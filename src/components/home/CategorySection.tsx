'use client';

import React from 'react';
import Link from 'next/link';
import { Smartphone, Laptop, Camera, Headphones, Gamepad2, Watch } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const CategorySection = () => {
  const categories = [
    {
      name: 'Smartphone',
      slug: 'smartphone',
      icon: Smartphone,
      color: 'from-blue-500 to-blue-600',
      count: 234,
      description: 'Review terbaru smartphone Android dan iOS'
    },
    {
      name: 'Laptop',
      slug: 'laptop',
      icon: Laptop,
      color: 'from-purple-500 to-purple-600',
      count: 156,
      description: 'Laptop untuk work, gaming, dan kreativitas'
    },
    {
      name: 'Kamera',
      slug: 'kamera',
      icon: Camera,
      color: 'from-green-500 to-green-600',
      count: 89,
      description: 'Kamera DSLR, mirrorless, dan action cam'
    },
    {
      name: 'Audio',
      slug: 'audio',
      icon: Headphones,
      color: 'from-red-500 to-red-600',
      count: 178,
      description: 'Headphone, speaker, dan audio gear'
    },
    {
      name: 'Gaming',
      slug: 'gaming',
      icon: Gamepad2,
      color: 'from-indigo-500 to-indigo-600',
      count: 145,
      description: 'Console, gaming gear, dan aksesoris'
    },
    {
      name: 'Wearable',
      slug: 'wearable',
      icon: Watch,
      color: 'from-pink-500 to-pink-600',
      count: 67,
      description: 'Smartwatch, fitness tracker, dan wearable tech'
    }
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Jelajahi Kategori
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Temukan review dan informasi lengkap untuk setiap kategori produk teknologi
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            
            return (
              <Link key={category.slug} href={`/kategori/${category.slug}`}>
                <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 overflow-hidden">
                  <CardContent className="p-6">
                    {/* Icon with gradient background */}
                    <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Category Info */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {category.name}
                        </h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                    
                    {/* Hover indicator */}
                    <div className="mt-4 flex items-center text-blue-600 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
                      <span>Jelajahi {category.name}</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Trending in Categories */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Trending di Kategori
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/kategori/${category.slug}?trending=true`}
                className="group"
              >
                <div className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow duration-300 border border-gray-200">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-medium text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.floor(category.count * 0.3)} baru
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
