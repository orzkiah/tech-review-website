'use client';

import React, { useState } from 'react';
import ProductCard from '../products/ProductCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/types';

interface ProductGridProps {
  title: string;
  products: Product[];
  showViewAll?: boolean;
  viewAllLink?: string;
  loading?: boolean;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  title,
  products,
  showViewAll = true,
  viewAllLink = '/produk',
  loading = false
}) => {
  const [visibleCount, setVisibleCount] = useState(8);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  if (loading) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-200" />
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const displayProducts = products.slice(0, visibleCount);
  const hasMore = products.length > visibleCount;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-600 mt-2">
              Temukan pilihan terbaik dari {products.length} produk tersedia
            </p>
          </div>
          
          {showViewAll && (
            <Button variant="outline" asChild>
              <a href={viewAllLink}>
                Lihat Semua
              </a>
            </Button>
          )}
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Semua
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Smartphone
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Laptop
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Kamera
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Audio
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50 hover:border-blue-500">
            Gaming
          </Badge>
        </div>

        {/* Products Grid */}
        {displayProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="text-center mt-8">
                <Button onClick={handleLoadMore} variant="outline">
                  Load More Products
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
