'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart, Eye, ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'default' }) => {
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const mainImage = product.images.find(img => img.isMain) || product.images[0];

  if (variant === 'compact') {
    return (
      <Link href={`/produk/${product.slug}`} className="group">
        <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
          <div className="relative w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
            {mainImage && (
              <Image
                src={mainImage.url}
                alt={mainImage.alt || product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 truncate group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500">{product.brand}</p>
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-600 ml-1">{product.rating}</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {formatPrice(product.price)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden group">
        <div className="relative">
          <div className="aspect-video bg-gray-200 overflow-hidden">
            {mainImage && (
              <Image
                src={mainImage.url}
                alt={mainImage.alt || product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            )}
          </div>
          
          <div className="absolute top-4 left-4">
            <Badge className="bg-red-600 text-white">Hot Deal</Badge>
          </div>
          
          <div className="absolute top-4 right-4 flex space-x-2">
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/80 hover:bg-white"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/80 hover:bg-white"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary">{product.category.name}</Badge>
            <div className="flex items-center text-sm text-gray-500">
              <Eye className="w-4 h-4 mr-1" />
              {product.viewCount}
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-gray-600 mb-4 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              {product.rating} (245 reviews)
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </p>
              <p className="text-sm text-gray-500">{product.brand}</p>
            </div>
            
            <Button asChild>
              <Link href={`/produk/${product.slug}`}>
                View Details
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <div className="aspect-square bg-gray-200 overflow-hidden">
          {mainImage && (
            <Image
              src={mainImage.url}
              alt={mainImage.alt || product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="secondary"
            className="bg-white/90 hover:bg-white shadow-md"
          >
            <Heart className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="bg-white/90 hover:bg-white shadow-md"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-white/90">
            {product.category.name}
          </Badge>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-gray-500">{product.brand}</p>
          <div className="flex items-center text-sm text-gray-500">
            <Eye className="w-3 h-3 mr-1" />
            {product.viewCount}
          </div>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          <Link href={`/produk/${product.slug}`}>
            {product.name}
          </Link>
        </h3>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {renderStars(product.rating)}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {product.rating}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
          
          <Button
            size="sm"
            variant="outline"
            asChild
          >
            <Link href={`/produk/${product.slug}`}>
              Review
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
