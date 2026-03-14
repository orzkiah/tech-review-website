'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Edit, Trash2, Search, Megaphone, Eye, EyeOff, MoreHorizontal, ExternalLink } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface Ad {
  id: string;
  name: string;
  banner: string;
  link: string;
  position: 'homepage' | 'sidebar' | 'article';
  isActive: boolean;
  clicks: number;
  impressions: number;
  createdAt: string;
}

const AdsPage = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    banner: '',
    link: '',
    position: 'homepage' as 'homepage' | 'sidebar' | 'article',
    isActive: true
  });

  // Dummy data
  useEffect(() => {
    const dummyAds: Ad[] = [
      {
        id: '1',
        name: 'iPhone 15 Pro Launch',
        banner: 'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=300&h=200&fit=crop',
        link: 'https://www.apple.com/iphone-15-pro',
        position: 'homepage',
        isActive: true,
        clicks: 1234,
        impressions: 15678,
        createdAt: '2024-03-15'
      },
      {
        id: '2',
        name: 'Samsung Galaxy S24',
        banner: 'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=300&h=200&fit=crop',
        link: 'https://www.samsung.com/galaxy-s24',
        position: 'sidebar',
        isActive: true,
        clicks: 567,
        impressions: 8923,
        createdAt: '2024-03-14'
      },
      {
        id: '3',
        name: 'MacBook Pro M3',
        banner: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
        link: 'https://www.apple.com/macbook-pro',
        position: 'article',
        isActive: false,
        clicks: 234,
        impressions: 4567,
        createdAt: '2024-03-13'
      },
      {
        id: '4',
        name: 'Sony A7R V Camera',
        banner: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop',
        link: 'https://www.sony.com/a7rv',
        position: 'homepage',
        isActive: true,
        clicks: 890,
        impressions: 12345,
        createdAt: '2024-03-12'
      },
      {
        id: '5',
        name: 'Gaming Headset Deal',
        banner: 'https://images.unsplash.com/photo-1605236453806-b25ea718bb1b?w=300&h=200&fit=crop',
        link: 'https://www.example.com/headset',
        position: 'sidebar',
        isActive: true,
        clicks: 445,
        impressions: 6789,
        createdAt: '2024-03-11'
      }
    ];
    setAds(dummyAds);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingAd) {
      // Edit existing ad
      setAds(prev => prev.map(ad => 
        ad.id === editingAd.id 
          ? { ...ad, ...formData }
          : ad
      ));
    } else {
      // Add new ad
      const newAd: Ad = {
        id: Date.now().toString(),
        ...formData,
        clicks: 0,
        impressions: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setAds(prev => [...prev, newAd]);
    }

    // Reset form
    setFormData({
      name: '',
      banner: '',
      link: '',
      position: 'homepage',
      isActive: true
    });
    setEditingAd(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (ad: Ad) => {
    setEditingAd(ad);
    setFormData({
      name: ad.name,
      banner: ad.banner,
      link: ad.link,
      position: ad.position,
      isActive: ad.isActive
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus iklan ini?')) {
      setAds(prev => prev.filter(ad => ad.id !== id));
    }
  };

  const toggleStatus = (id: string) => {
    setAds(prev => prev.map(ad => 
      ad.id === id ? { ...ad, isActive: !ad.isActive } : ad
    ));
  };

  const filteredAds = ads.filter(ad => {
    const matchesSearch = ad.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ad.link.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = selectedPosition === 'all' || ad.position === selectedPosition;
    return matchesSearch && matchesPosition;
  });

  const getPositionBadge = (position: string) => {
    const variants = {
      homepage: 'bg-blue-100 text-blue-800',
      sidebar: 'bg-green-100 text-green-800',
      article: 'bg-purple-100 text-purple-800'
    };
    return (
      <Badge className={variants[position as keyof typeof variants]}>
        {position.charAt(0).toUpperCase() + position.slice(1)}
      </Badge>
    );
  };

  const totalClicks = ads.reduce((sum, ad) => sum + ad.clicks, 0);
  const totalImpressions = ads.reduce((sum, ad) => sum + ad.impressions, 0);
  const averageCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manajemen Iklan</h1>
          <p className="text-gray-600">Kelola banner iklan dan kampanye promosi</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Iklan
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingAd ? 'Edit Iklan' : 'Tambah Iklan Baru'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nama Iklan</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Contoh: iPhone 15 Pro Launch"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="banner">URL Banner</Label>
                <Input
                  id="banner"
                  name="banner"
                  value={formData.banner}
                  onChange={handleInputChange}
                  placeholder="https://example.com/banner.jpg"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="link">Link Tujuan</Label>
                <Input
                  id="link"
                  name="link"
                  type="url"
                  value={formData.link}
                  onChange={handleInputChange}
                  placeholder="https://www.example.com"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="position">Posisi Iklan</Label>
                <Select value={formData.position} onValueChange={(value: 'homepage' | 'sidebar' | 'article') => setFormData(prev => ({ ...prev, position: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="homepage">Homepage</SelectItem>
                    <SelectItem value="sidebar">Sidebar</SelectItem>
                    <SelectItem value="article">Article</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    setEditingAd(null);
                    setFormData({
                      name: '',
                      banner: '',
                      link: '',
                      position: 'homepage',
                      isActive: true
                    });
                  }}
                >
                  Batal
                </Button>
                <Button type="submit">
                  {editingAd ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Iklan</p>
                <p className="text-2xl font-bold text-gray-900">{ads.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Megaphone className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Clicks</p>
                <p className="text-2xl font-bold text-green-600">{totalClicks.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <ExternalLink className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Impressions</p>
                <p className="text-2xl font-bold text-purple-600">{totalImpressions.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg CTR</p>
                <p className="text-2xl font-bold text-yellow-600">{averageCTR}%</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Edit className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Cari iklan berdasarkan nama atau link..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedPosition} onValueChange={setSelectedPosition}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Posisi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Posisi</SelectItem>
            <SelectItem value="homepage">Homepage</SelectItem>
            <SelectItem value="sidebar">Sidebar</SelectItem>
            <SelectItem value="article">Article</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Ads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Iklan</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Banner</TableHead>
                <TableHead>Nama Iklan</TableHead>
                <TableHead>Posisi</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Clicks</TableHead>
                <TableHead>Impressions</TableHead>
                <TableHead>CTR</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAds.map((ad) => {
                const ctr = ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(2) : '0';
                return (
                  <TableRow key={ad.id}>
                    <TableCell>
                      <div className="w-24 h-16 rounded-lg overflow-hidden bg-gray-100">
                        <img 
                          src={ad.banner} 
                          alt={ad.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/96x64?text=Ad';
                          }}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{ad.name}</p>
                        <a 
                          href={ad.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {ad.link.replace('https://www.', '')}
                        </a>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getPositionBadge(ad.position)}
                    </TableCell>
                    <TableCell>
                      <Badge className={ad.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {ad.isActive ? 'Aktif' : 'Tidak Aktif'}
                      </Badge>
                    </TableCell>
                    <TableCell>{ad.clicks.toLocaleString()}</TableCell>
                    <TableCell>{ad.impressions.toLocaleString()}</TableCell>
                    <TableCell>{ctr}%</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(ad)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toggleStatus(ad.id)}>
                            {ad.isActive ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                            {ad.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDelete(ad.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Hapus
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdsPage;
