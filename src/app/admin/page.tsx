'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  TrendingUp, 
  Users, 
  Package, 
  Eye, 
  Star, 
  DollarSign,
  Activity,
  PieChart,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PopularProduct {
  id: number;
  name: string;
  views: number;
  rating: number;
}

interface RecentReview {
  id: number;
  title: string;
  author: string;
  rating: number;
  date: string;
}

interface DashboardStats {
  totalProducts: number;
  totalReviews: number;
  totalUsers: number;
  totalComments: number;
  totalArticles: number;
  totalViews: number;
  totalRevenue: number;
  growthRate: number;
  activeNow: number;
  popularProducts: PopularProduct[];
  recentReviews: RecentReview[];
  userGrowth: { month: string; users: number }[];
  viewStats: { date: string; views: number }[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalReviews: 0,
    totalUsers: 0,
    totalComments: 0,
    totalArticles: 0,
    totalViews: 0,
    totalRevenue: 0,
    growthRate: 0,
    activeNow: 0,
    popularProducts: [],
    recentReviews: [],
    userGrowth: [],
    viewStats: []
  });
  const [popularProducts, setPopularProducts] = useState<PopularProduct[]>([]);
  const [recentReviews, setRecentReviews] = useState<RecentReview[]>([]);
  const [loading, setLoading] = useState(true);

  // Check authentication on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const token = localStorage.getItem('admin_token');
      if (!token) {
        router.push('/admin/login');
      }
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalProducts: 156,
        totalReviews: 89,
        totalUsers: 2341,
        totalComments: 456,
        totalArticles: 67,
        totalViews: 125430,
        totalRevenue: 89450000,
        growthRate: 12.5,
        activeNow: 89,
        popularProducts: [
          { id: 1, name: 'iPhone 15 Pro', views: 15420, rating: 4.8 },
          { id: 2, name: 'Samsung Galaxy S24', views: 12350, rating: 4.6 },
          { id: 3, name: 'MacBook Pro M3', views: 10230, rating: 4.9 },
        ],
        recentReviews: [
          { id: 1, title: 'iPhone 15 Pro Review', author: 'John Doe', rating: 5, date: '2024-01-15' },
          { id: 2, title: 'Samsung Galaxy S24 Analysis', author: 'Jane Smith', rating: 4, date: '2024-01-14' },
        ],
        userGrowth: [
          { month: 'Jan', users: 1800 },
          { month: 'Feb', users: 1950 },
          { month: 'Mar', users: 2100 },
          { month: 'Apr', users: 2341 },
        ],
        viewStats: [
          { date: '2024-01-01', views: 3200 },
          { date: '2024-01-02', views: 3800 },
        ]
      });

      setPopularProducts([
        { id: '1', name: 'iPhone 15 Pro Max', views: 5420, rating: 4.8, trend: 'up', trendValue: 15 },
        { id: '2', name: 'Samsung Galaxy S24 Ultra', views: 3890, rating: 4.6, trend: 'up', trendValue: 8 },
        { id: '3', name: 'MacBook Pro 14" M3', views: 3210, rating: 4.9, trend: 'down', trendValue: 3 },
        { id: '4', name: 'Sony A7R V', views: 2890, rating: 4.7, trend: 'up', trendValue: 12 },
        { id: '5', name: 'AirPods Pro 2', views: 2340, rating: 4.5, trend: 'up', trendValue: 6 }
      ]);

      setRecentReviews([
        { id: '1', productName: 'iPhone 15 Pro Max', author: 'John Doe', rating: 5, date: '2024-03-10', status: 'approved' },
        { id: '2', productName: 'Samsung Galaxy S24 Ultra', author: 'Jane Smith', rating: 4, date: '2024-03-10', status: 'pending' },
        { id: '3', productName: 'MacBook Pro 14" M3', author: 'Bob Johnson', rating: 5, date: '2024-03-09', status: 'approved' },
        { id: '4', productName: 'Sony A7R V', author: 'Alice Brown', rating: 3, date: '2024-03-09', status: 'pending' }
      ]);

      setLoading(false);
    }, 1500);
  }, []);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('id-ID').format(num);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-8 bg-gray-200 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16" />
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                +8.2%
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Products</p>
              <p className="text-3xl font-bold text-gray-900">{formatNumber(stats.totalProducts)}</p>
              <p className="text-sm text-gray-500 mt-1">12 added this month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -mr-16 -mt-16" />
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-purple-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                +15.3%
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Views</p>
              <p className="text-3xl font-bold text-gray-900">{formatNumber(stats.totalViews)}</p>
              <p className="text-sm text-gray-500 mt-1">2.3k avg per day</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -mr-16 -mt-16" />
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                +{stats.growthRate}%
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{formatNumber(stats.totalUsers)}</p>
              <p className="text-sm text-gray-500 mt-1">{stats.activeNow} active now</p>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16" />
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                +23.1%
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">Revenue</p>
              <p className="text-3xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
              <p className="text-sm text-gray-500 mt-1">From affiliate links</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">User Growth</CardTitle>
              <p className="text-sm text-gray-500">Monthly active users over time</p>
            </div>
            <Button variant="outline" size="sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Chart Visualization</p>
                <p className="text-sm text-gray-500">User growth analytics would be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">Traffic Sources</CardTitle>
              <p className="text-sm text-gray-500">Where users come from</p>
            </div>
            <Button variant="outline" size="sm">
              <PieChart className="w-4 h-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full" />
                  <span className="text-sm font-medium">Google</span>
                </div>
                <span className="text-sm font-bold">45%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-600 rounded-full" />
                  <span className="text-sm font-medium">Social Media</span>
                </div>
                <span className="text-sm font-bold">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                  <span className="text-sm font-medium">Direct</span>
                </div>
                <span className="text-sm font-bold">15%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-600 rounded-full" />
                  <span className="text-sm font-medium">Referral</span>
                </div>
                <span className="text-sm font-bold">10%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Popular Products & Recent Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">Popular Products</CardTitle>
              <p className="text-sm text-gray-500">Most viewed products this week</p>
            </div>
            <Button variant="outline" size="sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {popularProducts.map((product: PopularProduct, index: number) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(product.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{formatNumber(product.views)}</p>
                    <p className="text-xs text-gray-500">views</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">Recent Reviews</CardTitle>
              <p className="text-sm text-gray-500">Latest user reviews</p>
            </div>
            <Button variant="outline" size="sm">
              <Activity className="w-4 h-4 mr-2" />
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReviews.map((review: RecentReview) => (
                <div key={review.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{review.productName}</p>
                    <p className="text-sm text-gray-500">by {review.author}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(review.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">{review.date}</span>
                    </div>
                  </div>
                  <Badge className={
                    review.status === 'approved' 
                      ? 'bg-green-100 text-green-700 border-green-200' 
                      : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                  }>
                    {review.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
