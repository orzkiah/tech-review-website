'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, X, BarChart3, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ComparisonPreview = () => {
  const [selectedProducts, setSelectedProducts] = useState([
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      price: 24999000,
      image: '/api/placeholder/120/120',
      specs: {
        'Display': '6.7" OLED',
        'Processor': 'A17 Pro',
        'Camera': '48MP Triple',
        'Battery': '4422mAh',
        'Storage': '256GB'
      }
    },
    {
      id: '2',
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      price: 21999000,
      image: '/api/placeholder/120/120',
      specs: {
        'Display': '6.8" AMOLED',
        'Processor': 'Snapdragon 8 Gen 3',
        'Camera': '200MP Quad',
        'Battery': '5000mAh',
        'Storage': '256GB'
      }
    }
  ]);

  const popularProducts = [
    {
      id: '3',
      name: 'Google Pixel 8 Pro',
      brand: 'Google',
      price: 18999000,
      image: '/api/placeholder/80/80',
      specs: {
        'Display': '6.7" LTPO OLED',
        'Processor': 'Google Tensor G3',
        'Camera': '50MP Triple',
        'Battery': '5050mAh',
        'Storage': '128GB'
      }
    },
    {
      id: '4',
      name: 'MacBook Pro 14"',
      brand: 'Apple',
      price: 45999000,
      image: '/api/placeholder/80/80',
      specs: {
        'Display': '14.2" Liquid Retina XDR',
        'Processor': 'M3 Pro',
        'Camera': '1080P FaceTime',
        'Battery': '70Wh',
        'Storage': '512GB SSD'
      }
    },
    {
      id: '5',
      name: 'Xiaomi 14 Pro',
      brand: 'Xiaomi',
      price: 12999000,
      image: '/api/placeholder/80/80',
      specs: {
        'Display': '6.73" AMOLED',
        'Processor': 'Snapdragon 8 Gen 3',
        'Camera': '50MP Leica Triple',
        'Battery': '4880mAh',
        'Storage': '256GB'
      }
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const addProduct = (product: {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    specs: {
      [key: string]: string;
    };
  }) => {
    if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, product]);
    }
  };

  const removeProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  const getWinner = (key: string) => {
    if (selectedProducts.length < 2) return null;
    
    if (key === 'price') {
      const minPrice = Math.min(...selectedProducts.map(p => p.price));
      return selectedProducts.findIndex(p => p.price === minPrice);
    }
    
    // For other specs, you'd need more complex logic
    return 0; // Default to first product
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Bandingkan Produk
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bandingkan spesifikasi dan harga produk teknologi side-by-side untuk membuat keputusan terbaik
          </p>
        </div>

        {/* Comparison Table */}
        {selectedProducts.length > 0 && (
          <Card className="mb-8 overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="text-left p-4 font-semibold text-gray-900">
                        Spesifikasi
                      </th>
                      {selectedProducts.map(product => (
                        <th key={product.id} className="p-4 text-center">
                          <div className="relative">
                            <button
                              onClick={() => removeProduct(product.id)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            <div className="w-20 h-20 mx-auto mb-2 bg-gray-200 rounded-lg overflow-hidden">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <h4 className="font-semibold text-sm text-gray-900 mb-1">
                              {product.name}
                            </h4>
                            <p className="text-xs text-gray-500 mb-2">{product.brand}</p>
                            <p className="font-bold text-blue-600">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                        </th>
                      ))}
                      {selectedProducts.length < 3 && (
                        <th className="p-4">
                          <div className="w-20 h-20 mx-auto mb-2 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                            <Plus className="w-6 h-6 text-gray-400" />
                          </div>
                          <p className="text-sm text-gray-500">Tambah Produk</p>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">Harga</td>
                      {selectedProducts.map((product, index) => (
                        <td key={product.id} className="p-4 text-center">
                          <div className={`font-semibold ${
                            getWinner('price') === index ? 'text-green-600' : 'text-gray-900'
                          }`}>
                            {formatPrice(product.price)}
                            {getWinner('price') === index && (
                              <Check className="w-4 h-4 inline ml-1" />
                            )}
                          </div>
                        </td>
                      ))}
                      {selectedProducts.length < 3 && <td className="p-4"></td>}
                    </tr>
                    
                    {selectedProducts.length > 0 && selectedProducts[0] && selectedProducts[0].specs && 
                      Object.keys(selectedProducts[0].specs).map((key) => (
                        <tr key={key} className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium text-gray-900">{key}</td>
                          {selectedProducts.map((product, index) => (
                            <td key={product.id} className="p-4 text-center">
                              <span className={`${
                                getWinner(key) === index ? 'text-green-600 font-semibold' : 'text-gray-700'
                              }`}>
                                {product.specs && product.specs[key as keyof typeof product.specs]}
                                {getWinner(key) === index && (
                                  <Check className="w-4 h-4 inline ml-1" />
                                )}
                              </span>
                            </td>
                          ))}
                          {selectedProducts.length < 3 && <td className="p-4"></td>}
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add Products Section */}
        {selectedProducts.length < 3 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Tambah Produk untuk Dibandingkan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {popularProducts.map((product) => (
                <Card key={product.id} className="group cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="relative">
                      <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-3">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      
                      <Button
                        size="icon"
                        variant="secondary"
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                        onClick={() => addProduct(product)}
                        disabled={selectedProducts.some(p => p.id === product.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <h4 className="font-medium text-sm text-gray-900 mb-1 line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">{product.brand}</p>
                    <p className="font-bold text-sm text-blue-600">
                      {formatPrice(product.price)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Quick Compare Templates */}
        <div className="bg-gray-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Perbandingan Populer
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/perbandingan/iphone-vs-samsung">
              <Card className="group cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-blue-600" />
                    <div>
                      <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                        iPhone 15 Pro vs Galaxy S24
                      </h4>
                      <p className="text-sm text-gray-500">Flagship comparison</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/perbandingan/laptop-gaming">
              <Card className="group cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-purple-600" />
                    <div>
                      <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                        MacBook vs Gaming Laptop
                      </h4>
                      <p className="text-sm text-gray-500">Productivity vs Gaming</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/perbandingan/kamera-mirrorless">
              <Card className="group cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="w-8 h-8 text-green-600" />
                    <div>
                      <h4 className="font-medium text-gray-900 group-hover:text-blue-600">
                        Sony vs Canon Mirrorless
                      </h4>
                      <p className="text-sm text-gray-500">Photography gear</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <Button size="lg" asChild>
            <Link href="/perbandingan">
              <BarChart3 className="w-5 h-5 mr-2" />
              Buat Perbandingan Lengkap
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ComparisonPreview;
