'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Search, Filter, MessageSquare, CheckCircle, XCircle, Eye, EyeOff, MoreHorizontal, Calendar } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Comment {
  id: string;
  userName: string;
  userEmail: string;
  content: string;
  type: 'product' | 'article';
  relatedTitle: string;
  status: 'pending' | 'approved' | 'rejected' | 'hidden';
  isVisible: boolean;
  createdAt: string;
}

const CommentsPage = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Dummy data
  useEffect(() => {
    const dummyComments: Comment[] = [
      {
        id: '1',
        userName: 'Ahmad Rizki',
        userEmail: 'ahmad@email.com',
        content: 'Artikelnya sangat membantu! Saya jadi tahu smartphone mana yang cocok untuk kebutuhan saya.',
        type: 'article',
        relatedTitle: '10 Smartphone Terbaik 2024',
        status: 'approved',
        isVisible: true,
        createdAt: '2024-03-15'
      },
      {
        id: '2',
        userName: 'Siti Nurhaliza',
        userEmail: 'siti@email.com',
        content: 'Review iPhone 15 Pro Max sangat detail. Tapi harga memang terlalu mahal untuk kantong saya.',
        type: 'product',
        relatedTitle: 'iPhone 15 Pro Max',
        status: 'approved',
        isVisible: true,
        createdAt: '2024-03-14'
      },
      {
        id: '3',
        userName: 'Budi Santoso',
        userEmail: 'budi@email.com',
        content: 'Minta rekomendasi laptop gaming dengan budget 15 juta dong.',
        type: 'article',
        relatedTitle: 'Laptop Terbaik untuk Mahasiswa',
        status: 'pending',
        isVisible: true,
        createdAt: '2024-03-13'
      },
      {
        id: '4',
        userName: 'Dewi Lestari',
        userEmail: 'dewi@email.com',
        content: 'Spam comment: Klik link ini untuk dapat hadiah!',
        type: 'product',
        relatedTitle: 'Samsung Galaxy S24 Ultra',
        status: 'rejected',
        isVisible: false,
        createdAt: '2024-03-12'
      },
      {
        id: '5',
        userName: 'Rizky Pratama',
        userEmail: 'rizky@email.com',
        content: 'Kamera Sony A7R V memang top untuk fotografi profesional. Worth the price!',
        type: 'product',
        relatedTitle: 'Sony A7R V',
        status: 'approved',
        isVisible: true,
        createdAt: '2024-03-11'
      },
      {
        id: '6',
        userName: 'Maya Putri',
        userEmail: 'maya@email.com',
        content: 'Tambahan informasi: MacBook Pro M3 juga bagus untuk video editing.',
        type: 'article',
        relatedTitle: 'Laptop Terbaik untuk Mahasiswa',
        status: 'approved',
        isVisible: true,
        createdAt: '2024-03-10'
      }
    ];
    setComments(dummyComments);
  }, []);

  const updateStatus = (id: string, status: 'pending' | 'approved' | 'rejected' | 'hidden') => {
    setComments(prev => prev.map(comment => 
      comment.id === id ? { ...comment, status } : comment
    ));
  };

  const toggleVisible = (id: string) => {
    setComments(prev => prev.map(comment => 
      comment.id === id ? { ...comment, isVisible: !comment.isVisible } : comment
    ));
  };

  const deleteComment = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus komentar ini?')) {
      setComments(prev => prev.filter(comment => comment.id !== id));
    }
  };

  const filteredComments = comments.filter(comment => {
    const matchesSearch = comment.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.relatedTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || comment.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || comment.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      hidden: 'bg-gray-100 text-gray-800'
    };
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      product: 'bg-blue-100 text-blue-800',
      article: 'bg-purple-100 text-purple-800'
    };
    return (
      <Badge className={variants[type as keyof typeof variants]}>
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Komentar</h1>
        <p className="text-gray-600">Kelola komentar pengguna pada produk dan artikel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Komentar</p>
                <p className="text-2xl font-bold text-gray-900">{comments.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Disetujui</p>
                <p className="text-2xl font-bold text-green-600">
                  {comments.filter(comment => comment.status === 'approved').length}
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
                <p className="text-sm font-medium text-gray-600">Menunggu</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {comments.filter(comment => comment.status === 'pending').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ditolak</p>
                <p className="text-2xl font-bold text-red-600">
                  {comments.filter(comment => comment.status === 'rejected').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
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
            placeholder="Cari komentar berdasarkan nama, konten, atau produk/artikel..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-full sm:w-40">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Tipe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Tipe</SelectItem>
            <SelectItem value="product">Produk</SelectItem>
            <SelectItem value="article">Artikel</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="pending">Menunggu</SelectItem>
            <SelectItem value="approved">Disetujui</SelectItem>
            <SelectItem value="rejected">Ditolak</SelectItem>
            <SelectItem value="hidden">Tersembunyi</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Comments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Komentar</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Komentar</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Terhubung ke</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Visible</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredComments.map((comment) => (
                <TableRow key={comment.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{comment.userName}</p>
                      <p className="text-sm text-gray-500">{comment.userEmail}</p>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-xs">
                    <p className="truncate">{comment.content}</p>
                  </TableCell>
                  <TableCell>
                    {getTypeBadge(comment.type)}
                  </TableCell>
                  <TableCell>
                    <p className="font-medium text-sm">{comment.relatedTitle}</p>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(comment.status)}
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={comment.isVisible}
                      onCheckedChange={() => toggleVisible(comment.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      {comment.createdAt}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {comment.status !== 'approved' && (
                          <DropdownMenuItem onClick={() => updateStatus(comment.id, 'approved')}>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Setujui
                          </DropdownMenuItem>
                        )}
                        {comment.status === 'approved' && (
                          <DropdownMenuItem onClick={() => updateStatus(comment.id, 'pending')}>
                            <Calendar className="w-4 h-4 mr-2" />
                            Set ke Pending
                          </DropdownMenuItem>
                        )}
                        {comment.status !== 'rejected' && (
                          <DropdownMenuItem onClick={() => updateStatus(comment.id, 'rejected')}>
                            <XCircle className="w-4 h-4 mr-2" />
                            Tolak
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => toggleVisible(comment.id)}>
                          {comment.isVisible ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                          {comment.isVisible ? 'Sembunyikan' : 'Tampilkan'}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => deleteComment(comment.id)}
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

export default CommentsPage;
