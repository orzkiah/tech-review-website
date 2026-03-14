'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart, ExternalLink, Zap, Shield, Truck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  status: string;
  release_date: string;
  views: number;
  created_at: string;
  updated_at: string;
  images: Array<{ id: number; image_url: string; alt_text: string }>;
  specs: Array<{ id: number; spec_name: string; spec_value: string }>;
}

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) 
            ? 'fill-yellow-400 text-yellow-400' 
            : 'fill-gray-200 text-gray-200'
        }`}
      />
    ));
  };

  const imageUrl = product.images?.[0]?.image_url || 'https://via.placeholder.com/300x300';
  const imageAlt = product.images?.[0]?.alt_text || product.name;

  if (viewMode === 'list') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
        <div className="flex gap-6">
          {/* Product Image */}
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover rounded-lg"
            />
            {product.status === 'published' && (
              <Badge className="absolute top-2 left-2 bg-green-500">
                Published
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-gray-500 uppercase">
                    {product.brand}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {product.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  <Link 
                    href={`/produk/${product.id}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {product.name}
                  </Link>
                </h3>
                <p className="text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
              </div>
              
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {formatPrice(product.price)}
                </p>
                <div className="flex items-center gap-1 mb-2">
                  {renderStars(product.rating)}
                  <span className="text-sm text-gray-500 ml-1">
                    ({product.rating})
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>{product.views} views</span>
                <span>Release: {new Date(product.release_date).toLocaleDateString('id-ID')}</span>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsLiked(!isLiked)}
                  className="p-2"
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/produk/${product.id}`}>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="sm">
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Beli
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.status === 'published' && (
            <Badge className="bg-green-500 text-white">
              Published
            </Badge>
          )}
          {product.rating >= 4.8 && (
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
              <Zap className="h-3 w-3 mr-1" />
              Premium
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            variant="secondary"
            size="sm"
            className="h-10 w-10 p-0 bg-white/90 backdrop-blur-sm"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Brand & Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-500 uppercase">
            {product.brand}
          </span>
          <Badge variant="secondary" className="text-xs">
            {product.category}
          </Badge>
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
          <Link 
            href={`/produk/${product.id}`}
            className="hover:text-blue-600 transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-500">
            ({product.rating})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/produk/${product.id}`}>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="sm">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
          <span>{product.views} views</span>
          <span>{new Date(product.release_date).toLocaleDateString('id-ID')}</span>
        </div>
      </div>
    </Card>
  );
}
