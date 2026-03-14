'use client';

import React from 'react';
import Link from 'next/link';
import { Star, Clock, User, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Review } from '@/types';

const ReviewSection = () => {
  // Mock data for recent reviews
  const recentReviews: Review[] = [
    {
      id: '1',
      productId: '1',
      title: 'iPhone 15 Pro Max: The Ultimate Flagship Experience',
      content: 'Apple kembali menghadirkan smartphone premium dengan performa luar biasa. Chip A17 Pro memberikan boost signifikan dalam gaming dan produktivitas...',
      rating: 4.8,
      pros: ['Performa chip A17 Pro', 'Kamera telephoto 5x', 'Desain titanium premium', 'Battery life improvement'],
      cons: ['Harga sangat tinggi', 'Charging masih 20W', 'Tidak ada charger dalam box'],
      conclusion: 'iPhone 15 Pro Max adalah smartphone flagship terbaik saat ini, namun dengan harga premium yang sesuai.',
      authorId: '1',
      author: {
        id: '1',
        name: 'Ahmad Tech',
        email: 'ahmad@techreview.id',
        role: 'editor',
        createdAt: '2024-01-15T00:00:00Z',
        updatedAt: '2024-01-15T00:00:00Z'
      },
      publishedAt: '2024-03-10T10:30:00Z',
      updatedAt: '2024-03-10T10:30:00Z',
      isPublished: true
    },
    {
      id: '2',
      productId: '2',
      title: 'MacBook Pro M3: Powerhouse untuk Content Creator',
      content: 'Laptop dengan chip M3 Pro ini menawarkan performa yang luar biasa untuk video editing dan 3D rendering. Thermal management sangat baik...',
      rating: 4.9,
      pros: ['Performa M3 Pro luar biasa', 'Display Liquid Retina XDR', 'Battery life 18 jam', 'Build quality premium'],
      cons: ['Harga sangat mahal', 'Port masih terbatas', 'Storage upgrade mahal'],
      conclusion: 'MacBook Pro M3 adalah investasi yang sangat worth it untuk profesional yang butuh performa maksimal.',
      authorId: '2',
      author: {
        id: '2',
        name: 'Sarah Digital',
        email: 'sarah@techreview.id',
        role: 'editor',
        createdAt: '2024-01-20T00:00:00Z',
        updatedAt: '2024-01-20T00:00:00Z'
      },
      publishedAt: '2024-03-09T14:15:00Z',
      updatedAt: '2024-03-09T14:15:00Z',
      isPublished: true
    },
    {
      id: '3',
      productId: '3',
      title: 'Sony A7R V: Mirrorless Full-Frame Terbaik?',
      content: 'Kamera dengan resolusi 61MP ini menawarkan detail yang menakjubkan. Autofocus system sangat cerdas dan tracking subject sangat akurat...',
      rating: 4.7,
      pros: ['Resolusi 61MP', 'Autofocus cerdas', 'IBIS 8-stop', 'Build quality weather sealed'],
      cons: ['Harga premium', 'Menu kompleks', 'Battery life standar'],
      conclusion: 'Sony A7R V adalah pilihan perfect untuk photographer yang butuh resolusi tinggi dan autofocus terbaik.',
      authorId: '3',
      author: {
        id: '3',
        name: 'Budi Photo',
        email: 'budi@techreview.id',
        role: 'user',
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-01T00:00:00Z'
      },
      publishedAt: '2024-03-08T09:45:00Z',
      updatedAt: '2024-03-08T09:45:00Z',
      isPublished: true
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Hari ini';
    if (diffDays === 2) return 'Kemarin';
    if (diffDays <= 7) return `${diffDays} hari lalu`;
    
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Review Terbaru
            </h2>
            <p className="text-gray-600">
              Analisis mendalam dari tim ahli kami
            </p>
          </div>
          
          <Button variant="outline" asChild>
            <Link href="/review">
              Lihat Semua Review
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {recentReviews.map((review) => (
            <Card key={review.id} className="group hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                {/* Review Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2">
                      Review
                    </Badge>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      <Link href={`/review/${review.id}`}>
                        {review.title}
                      </Link>
                    </h3>
                  </div>
                </div>

                {/* Review Content */}
                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                  {review.content}
                </p>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {renderStars(review.rating)}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    {review.rating}
                  </span>
                </div>

                {/* Pros & Cons */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-green-600 mb-1">Kelebihan</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {review.pros.slice(0, 2).map((pro, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-1">•</span>
                          <span className="line-clamp-1">{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-red-600 mb-1">Kekurangan</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {review.cons.slice(0, 2).map((con, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-red-500 mr-1">•</span>
                          <span className="line-clamp-1">{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Conclusion */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm text-gray-700 italic">
                    &ldquo;{review.conclusion}&rdquo;
                  </p>
                </div>

                {/* Author & Date */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {review.author.name}
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Clock className="w-3 h-3 mr-1" />
                        {formatDate(review.publishedAt)}
                      </div>
                    </div>
                  </div>
                  
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/review/${review.id}`}>
                      Baca Selengkapnya
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline">
            Load More Reviews
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
