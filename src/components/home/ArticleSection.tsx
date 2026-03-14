'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const ArticleSection = () => {
  // Mock data for articles
  const articles = [
    {
      id: '1',
      title: '10 Smartphone Terbaik 2024: Pilihan Editor',
      slug: '10-smartphone-terbaik-2024',
      excerpt: 'Kami telah menguji puluhan smartphone sepanjang tahun 2024. Berikut adalah 10 pilihan terbaik dari berbagai kategori dan harga.',
      featuredImage: '/api/placeholder/400/250',
      author: {
        name: 'Tim Editor',
        avatar: '/api/placeholder/40/40'
      },
      category: {
        name: 'Smartphone',
        slug: 'smartphone'
      },
      tags: ['smartphone', '2024', 'best-picks'],
      publishedAt: '2024-03-10T08:00:00Z',
      viewCount: 15234,
      readTime: 8
    },
    {
      id: '2',
      title: 'Cara Memilih Laptop untuk Content Creator',
      slug: 'cara-memilih-laptop-content-creator',
      excerpt: 'Panduan lengkap memilih laptop yang tepat untuk kebutuhan content creation, dari video editing hingga graphic design.',
      featuredImage: '/api/placeholder/400/250',
      author: {
        name: 'Sarah Digital',
        avatar: '/api/placeholder/40/40'
      },
      category: {
        name: 'Laptop',
        slug: 'laptop'
      },
      tags: ['laptop', 'content-creator', 'guide'],
      publishedAt: '2024-03-09T10:30:00Z',
      viewCount: 8921,
      readTime: 6
    },
    {
      id: '3',
      title: 'Trend Teknologi 2024: AI di Gadget Sehari-hari',
      slug: 'trend-teknologi-2024-ai-gadget',
      excerpt: 'Artificial Intelligence semakin terintegrasi dalam gadget sehari-hari. Simak trend dan perkembangannya di tahun 2024.',
      featuredImage: '/api/placeholder/400/250',
      author: {
        name: 'Ahmad Tech',
        avatar: '/api/placeholder/40/40'
      },
      category: {
        name: 'Teknologi',
        slug: 'teknologi'
      },
      tags: ['AI', 'trend', '2024', 'gadget'],
      publishedAt: '2024-03-08T14:15:00Z',
      viewCount: 12456,
      readTime: 5
    },
    {
      id: '4',
      title: 'Review Depth: iPhone vs Android di 2024',
      slug: 'review-depth-iphone-vs-android-2024',
      excerpt: 'Perbandingan mendalam antara ekosistem iOS dan Android, mulai dari performa, kamera, hingga value for money.',
      featuredImage: '/api/placeholder/400/250',
      author: {
        name: 'Budi Photo',
        avatar: '/api/placeholder/40/40'
      },
      category: {
        name: 'Comparison',
        slug: 'comparison'
      },
      tags: ['iphone', 'android', 'comparison', '2024'],
      publishedAt: '2024-03-07T09:45:00Z',
      viewCount: 18765,
      readTime: 12
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatViewCount = (count: number) => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Artikel Teknologi
            </h2>
            <p className="text-gray-600">
              Tips, panduan, dan insight terkini dunia teknologi
            </p>
          </div>
          
          <Button variant="outline" asChild>
            <Link href="/artikel">
              Lihat Semua Artikel
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Featured Article */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <Image
                    src={articles[0].featuredImage}
                    alt={articles[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Featured
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-3">
                  <Badge variant="secondary">{articles[0].category.name}</Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {articles[0].readTime} min read
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(articles[0].publishedAt)}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  <Link href={`/artikel/${articles[0].slug}`}>
                    {articles[0].title}
                  </Link>
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {articles[0].excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                      <Image
                        src={articles[0].author.avatar}
                        alt={articles[0].author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {articles[0].author.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatViewCount(articles[0].viewCount)} views
                      </p>
                    </div>
                  </div>
                  
                  <Button variant="ghost" asChild>
                    <Link href={`/artikel/${articles[0].slug}`}>
                      Baca Selengkapnya
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Articles */}
          <div className="space-y-6">
            {articles.slice(1, 3).map((article) => (
              <Card key={article.id} className="group cursor-pointer hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4">
                  <div className="flex space-x-4">
                    <div className="relative w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={article.featuredImage}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {article.category.name}
                      </Badge>
                      
                      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        <Link href={`/artikel/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h4>
                      
                      <div className="flex items-center text-xs text-gray-500 space-x-3">
                        <span>{formatDate(article.publishedAt)}</span>
                        <span>•</span>
                        <span>{article.readTime} min</span>
                        <span>•</span>
                        <span>{formatViewCount(article.viewCount)} views</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* More Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(3).map((article) => (
            <Card key={article.id} className="group cursor-pointer hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <div className="aspect-video bg-gray-200 overflow-hidden rounded-t-lg">
                  <Image
                    src={article.featuredImage}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90">
                    {article.category.name}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-5">
                <div className="flex items-center text-sm text-gray-500 mb-2 space-x-3">
                  <span>{formatDate(article.publishedAt)}</span>
                  <span>•</span>
                  <span>{article.readTime} min read</span>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  <Link href={`/artikel/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-200 rounded-full overflow-hidden">
                      <Image
                        src={article.author.avatar}
                        alt={article.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs text-gray-600">{article.author.name}</span>
                  </div>
                  
                  <span className="text-xs text-gray-500">
                    {formatViewCount(article.viewCount)} views
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Subscribe Newsletter Kami
          </h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Dapatkan artikel terbaru, review eksklusif, dan tips teknologi langsung di inbox Anda setiap minggu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email Anda"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-white text-blue-600 hover:bg-gray-100 px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
