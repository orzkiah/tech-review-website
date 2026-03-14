'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Search, Filter, Star, Eye, EyeOff, CheckCircle, XCircle, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Review {
  id: string;
  userName: string;
  productName: string;
  rating: number;
  comment: string;
  isVerified: boolean;
  isVisible: boolean;
  createdAt: string;
}

const ReviewsPage = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');

  // Dummy data
  useEffect(() => {
    const dummyReviews: Review[] = [
      {
        id: '1',
        userName: 'Ahmad Rizki',
        productName: 'iPhone 15 Pro Max',
        rating: 5,
        comment: 'Sangat puas dengan kualitas kamera dan performanya. Harga memang mahal tapi sebanding dengan fitur yang didapat.',
        isVerified: true,
        isVisible: true,
        createdAt: '2024-03-15'
      },
      {
        id: '2',
        userName: 'Siti Nurhaliza',
        productName: 'Samsung Galaxy S24 Ultra',
        rating: 4,
        comment: 'Bagus, fitur S Pen sangat membantu untuk produktivitas. Battery tahan lama.',
        isVerified: true,
        isVisible: true,
        createdAt: '2024-03-14'
      },
      {
        id: '3',
        userName: 'Budi Santoso',
        productName: 'MacBook Pro 14"',
        rating: 5,
        comment: 'Performa luar biasa untuk video editing. M3 Pro chip sangat powerful.',
        isVerified: false,
        isVisible: true,
        createdAt: '2024-03-13'
      },
      {
        id: '4',
        userName: 'Dewi Lestari',
        productName: 'Sony A7R V',
        rating: 3,
        comment: 'Kualitas foto bagus tapi harga terlalu mahal untuk pemula.',
        isVerified: true,
        isVisible: false,
        createdAt: '2024-03-12'
      },
      {
        id: '5',
        userName: 'Rizky Pratama',
        productName: 'AirPods Pro 2',
        rating: 4,
        comment: 'Noise cancellation sangat baik, tapi harga masih tergolong tinggi.',
        isVerified: false,
        isVisible: true,
        createdAt: '2024-03-11'
      },
      {
        id: '6',
        userName: 'Maya Putri',
        productName: 'PlayStation 5',
        rating: 5,
        comment: 'Gaming experience yang luar biasa! Graphics dan loading time sangat memuaskan.',
        isVerified: true,
        isVisible: true,
        createdAt: '2024-03-10'
      }
    ];
    setReviews(dummyReviews);
  }, []);

  const toggleVerified = (id: string) => {
    setReviews(prev => prev.map(review => 
      review.id === id ? { ...review, isVerified: !review.isVerified } : review
    ));
  };

  const toggleVisible = (id: string) => {
    setReviews(prev => prev.map(review => 
      review.id === id ? { ...review, isVisible: !review.isVisible } : review
    ));
  };

  const deleteReview = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus review ini?')) {
      setReviews(prev => prev.filter(review => review.id !== id));
    }
  };

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.comment.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesProduct = selectedProduct === 'all' || review.productName === selectedProduct;
    const matchesRating = selectedRating === 'all' || review.rating.toString() === selectedRating;
    
    return matchesSearch && matchesProduct && matchesRating;
  });

  const products = [...new Set(reviews.map(review => review.productName))];
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : '0';

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm font-medium">{rating}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Review</h1>
        <p className="text-gray-600">Kelola review produk dari pengguna</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Review</p>
                <p className="text-2xl font-bold text-gray-900">{reviews.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rating Rata-rata</p>
                <p className="text-2xl font-bold text-yellow-600">{averageRating}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-600 fill-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Terverifikasi</p>
                <p className="text-2xl font-bold text-green-600">
                  {reviews.filter(review => review.isVerified).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tersembunyi</p>
                <p className="text-2xl font-bold text-red-600">
                  {reviews.filter(review => !review.isVisible).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <EyeOff className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Cari review berdasarkan nama user, produk, atau komentar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedProduct} onValueChange={setSelectedProduct}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter Produk" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Produk</SelectItem>
            {products.map(product => (
              <SelectItem key={product} value={product}>{product}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select value={selectedRating} onValueChange={setSelectedRating}>
          <SelectTrigger className="w-full sm:w-32">
            <Star className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="5">5 Bintang</SelectItem>
            <SelectItem value="4">4 Bintang</SelectItem>
            <SelectItem value="3">3 Bintang</SelectItem>
            <SelectItem value="2">2 Bintang</SelectItem>
            <SelectItem value="1">1 Bintang</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Review</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Produk</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Komentar</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{review.userName}</p>
                      {review.isVerified && (
                        <Badge className="bg-green-100 text-green-800 text-xs mt-1">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{review.productName}</TableCell>
                  <TableCell>{renderStars(review.rating)}</TableCell>
                  <TableCell className="max-w-xs">
                    <p className="truncate">{review.comment}</p>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={review.isVerified}
                          onCheckedChange={() => toggleVerified(review.id)}
                        />
                        <Label className="text-xs">Verified</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={review.isVisible}
                          onCheckedChange={() => toggleVisible(review.id)}
                        />
                        <Label className="text-xs">Visible</Label>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{review.createdAt}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toggleVerified(review.id)}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {review.isVerified ? 'Unverify' : 'Verify'}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toggleVisible(review.id)}>
                          {review.isVisible ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                          {review.isVisible ? 'Hide' : 'Show'}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => deleteReview(review.id)}
                          className="text-red-600"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReviewsPage;
