'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  MessageSquare,
  Star,
  Activity,
  LogOut,
  User,
  Users,
  Settings,
  Plus
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AddProductModal from '@/components/admin/AddProductModal';

interface DashboardStats {
  totalArticles: number;
  totalReviews: number;
  totalComments: number;
  totalUsers: number;
  totalViews: number;
  publishedArticles: number;
  pendingComments: number;
  activeUsers: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at?: string;
}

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
}

interface RecentActivity {
  id: string;
  type: 'article' | 'review' | 'comment' | 'user';
  title: string;
  user: string;
  timestamp: string;
  status: 'published' | 'pending' | 'draft';
}

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Add loading state
  const [stats, setStats] = useState<DashboardStats>({
    totalArticles: 0,
    totalReviews: 0,
    totalComments: 0,
    totalUsers: 0,
    totalViews: 0,
    publishedArticles: 0,
    pendingComments: 0,
    activeUsers: 0
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([]);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);

  const handleDeleteProduct = async (productId: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        // Refresh dashboard data
        await loadDashboardData();
        alert('Produk berhasil dihapus');
      } else {
        alert('Gagal menghapus produk: ' + result.message);
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Terjadi kesalahan saat menghapus produk');
    }
  };

  const loadDashboardData = async () => {
    try {
      // Load products from API
      const productsResponse = await fetch('/api/products');
      const productsData = await productsResponse.json();
      
      if (productsData.success) {
        const products = productsData.data;
        
        // Calculate real stats from products
        const stats: DashboardStats = {
          totalArticles: products.length,
          totalReviews: Math.floor(Math.random() * 50) + 10, // Mock data for reviews
          totalComments: Math.floor(Math.random() * 200) + 50, // Mock data for comments
          totalUsers: Math.floor(Math.random() * 1000) + 500, // Mock data for users
          totalViews: products.reduce((sum: number, p: Product) => sum + p.views, 0),
          publishedArticles: products.filter((p: Product) => p.status === 'published').length,
          pendingComments: Math.floor(Math.random() * 20) + 5, // Mock data
          activeUsers: Math.floor(Math.random() * 200) + 100, // Mock data
        };
        
        setStats(stats);
        setProducts(products);
        
        // Get recent activities from products
        const activities = products.slice(0, 5).map((product: Product) => ({
          id: product.id,
          type: 'product_created' as const,
          title: `Produk "${product.name}" ditambahkan`,
          description: `Kategori: ${product.category}`,
          timestamp: product.created_at,
        }));
        
        setRecentActivities(activities);
      } else {
        console.error('Failed to load products:', productsData.message);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Fallback to mock data
      setStats({
        totalArticles: 10,
        totalReviews: 45,
        totalComments: 128,
        totalUsers: 1234,
        totalViews: 1000,
        publishedArticles: 5,
        pendingComments: 12,
        activeUsers: 234,
      });
      setProducts([
        {
          id: 1,
          name: 'Product 1',
          brand: 'Brand 1',
          category: 'Category 1',
          price: 100,
          rating: 4,
          description: 'Description 1',
          status: 'published',
          release_date: '2022-01-01',
          views: 100,
          created_at: '2022-01-01',
          updated_at: '2022-01-01',
        },
        {
          id: 2,
          name: 'Product 2',
          brand: 'Brand 2',
          category: 'Category 2',
          price: 200,
          rating: 5,
          description: 'Description 2',
          status: 'published',
          release_date: '2022-01-02',
          views: 200,
          created_at: '2022-01-02',
          updated_at: '2022-01-02',
        },
      ]);
      setRecentActivities([
        {
          id: 1,
          type: 'product_created',
          title: 'Produk baru ditambahkan',
          description: 'iPhone 15 Pro Max telah ditambahkan',
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  };

  useEffect(() => {
    // Check authentication and get user data
    const timer = setTimeout(() => {
      // Get token from cookie
      const getCookie = (name: string) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop()?.split(';').shift();
        return null;
      };
      
      const token = getCookie('admin_token');
      const userData = localStorage.getItem('admin_user');
      
      if (!token || !userData) {
        setIsLoading(false); // Stop loading
        router.push('/admin/login');
        return;
      }

      try {
        const parsedUser: User = JSON.parse(userData);
        setUser(parsedUser);
        setIsLoading(false); // Stop loading after user is set
        // Load dashboard data after user is set
        loadDashboardData();
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Clear invalid data
        document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
        localStorage.removeItem('admin_user');
        setIsLoading(false); // Stop loading on error
        router.push('/admin/login');
        return;
      }
    }, 0);
    
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleLogout = () => {
    // Clear token from cookie
    document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    
    // Clear user data from localStorage
    localStorage.removeItem('admin_user');
    
    router.push('/admin/login');
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'article':
        return <FileText className="w-4 h-4" />;
      case 'review':
        return <Star className="w-4 h-4" />;
      case 'comment':
        return <MessageSquare className="w-4 h-4" />;
      case 'user':
        return <Users className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      published: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      draft: 'bg-gray-100 text-gray-800'
    };
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Dashboard Admin</h1>
            </div>
            
            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setIsAddProductModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Produk
              </Button>
              
              <span className="text-sm text-gray-700">
                Welcome, <span className="font-medium">{user.name}</span>
              </span>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <User className="h-4 w-4 text-white" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user.name}</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Selamat Datang di Dashboard</h2>
          <p className="text-gray-600">Kelola konten dan monitor performa website TechReview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Artikel</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalArticles}</div>
              <p className="text-xs text-muted-foreground">
                {stats.publishedArticles} published
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Review</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalReviews}</div>
              <p className="text-xs text-muted-foreground">
                +12% dari bulan lalu
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Komentar</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalComments}</div>
              <p className="text-xs text-muted-foreground">
                {stats.pendingComments} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeUsers} active
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products Management */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Produk Terbaru</CardTitle>
                <Button 
                  onClick={() => setIsAddProductModalOpen(true)}
                  size="sm"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Produk
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Produk</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Kategori</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Harga</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Views</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 5).map((product) => (
                      <tr key={product.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.brand}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="secondary" className="text-xs">
                            {product.category}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          Rp {product.price.toLocaleString('id-ID')}
                        </td>
                        <td className="py-3 px-4">
                          {getStatusBadge(product.status)}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {product.views}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => router.push(`/produk/${product.id}`)}
                            >
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {products.length > 5 && (
                <div className="mt-4 text-center">
                  <Button 
                    variant="outline" 
                    onClick={() => router.push('/produk')}
                  >
                    Lihat Semua Produk
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatDate(activity.timestamp)}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      {getStatusBadge(activity.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => router.push('/admin/artikel')}
              >
                <FileText className="mr-2 h-4 w-4" />
                Tambah Artikel
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => router.push('/admin/komentar')}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Review Komentar
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => router.push('/admin/user')}
              >
                <Users className="mr-2 h-4 w-4" />
                Kelola User
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => router.push('/admin/pengaturan')}
              >
                <Settings className="mr-2 h-4 w-4" />
                Pengaturan
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
        onSuccess={() => {
          setIsAddProductModalOpen(false);
          loadDashboardData(); // Refresh data after adding product
        }}
      />
    </div>
  );
}
