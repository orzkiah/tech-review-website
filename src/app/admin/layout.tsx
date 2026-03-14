'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  Tags, 
  Building2, 
  Star, 
  FileText, 
  MessageSquare, 
  Users, 
  Megaphone, 
  Settings,
  Menu,
  X,
  LogOut,
  Bell,
  Search,
  TrendingUp,
  Activity,
  Shield,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AdminLayoutProps {
  children: React.ReactNode;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at?: string;
}

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/admin/dashboard',
    icon: LayoutDashboard,
    badge: null,
    description: 'Overview & Analytics'
  },
  {
    title: 'Produk',
    href: '/admin/produk',
    icon: Package,
    badge: '24',
    description: 'Product Management'
  },
  {
    title: 'Kategori',
    href: '/admin/kategori',
    icon: Tags,
    badge: null,
    description: 'Categories & Tags'
  },
  {
    title: 'Brand',
    href: '/admin/brand',
    icon: Building2,
    badge: null,
    description: 'Brand Management'
  },
  {
    title: 'Review',
    href: '/admin/review',
    icon: Star,
    badge: '8',
    description: 'Product Reviews'
  },
  {
    title: 'Artikel',
    href: '/admin/artikel',
    icon: FileText,
    badge: '12',
    description: 'Content Management'
  },
  {
    title: 'Komentar',
    href: '/admin/komentar',
    icon: MessageSquare,
    badge: '3',
    description: 'User Comments'
  },
  {
    title: 'User',
    href: '/admin/user',
    icon: Users,
    badge: null,
    description: 'User Management'
  },
  {
    title: 'Iklan',
    href: '/admin/iklan',
    icon: Megaphone,
    badge: null,
    description: 'Advertisement'
  },
  {
    title: 'Pengaturan Website',
    href: '/admin/pengaturan',
    icon: Settings,
    badge: null,
    description: 'Site Settings'
  },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check authentication on component mount
    const checkAuth = () => {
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
        // Don't redirect here, let the component handle it
        setIsLoading(false);
        return false;
      }

      try {
        const parsedUser: User = JSON.parse(userData);
        setUser(parsedUser);
        setIsLoading(false);
        return true;
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Clear invalid data
        document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
        localStorage.removeItem('admin_user');
        setIsLoading(false);
        if (pathname !== '/admin/login') {
          router.push('/admin/login');
        }
        return false;
      }
    };

    const timer = setTimeout(() => {
      const isAuth = checkAuth();
      if (!isAuth && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleLogout = () => {
    // Clear token from cookie
    document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    
    // Clear user data from localStorage
    localStorage.removeItem('admin_user');
    
    router.push('/admin/login');
  };

  // Don't render layout if loading or not authenticated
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

  // If not authenticated and not on login page, we wait for useEffect to either authenticate or redirect
  if (!user && pathname !== '/admin/login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying session...</p>
        </div>
      </div>
    );
  }

  // Don't render layout for login page
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl transform transition-all duration-300 ease-in-out lg:relative lg:translate-x-0 lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-20 items-center justify-between px-6 border-b bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Admin Panel</span>
                <p className="text-xs text-blue-100">Tech Review Platform</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-white hover:bg-white/20"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="px-6 py-4 border-b bg-gray-50">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">+12%</span>
                </div>
                <p className="text-lg font-bold text-gray-900">1,234</p>
                <p className="text-xs text-gray-500">Total Views</p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <Activity className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-blue-600 font-medium">+8%</span>
                </div>
                <p className="text-lg font-bold text-gray-900">89</p>
                <p className="text-xs text-gray-500">Active Users</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-4 py-4 overflow-y-auto">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    group relative flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }
                  `}
                >
                  <div className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-white/20' 
                      : 'bg-gray-100 group-hover:bg-gray-200'
                  }`}>
                    <item.icon className={`w-5 h-5 ${
                      isActive ? 'text-white' : 'text-gray-600 group-hover:text-gray-900'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{item.title}</p>
                    <p className={`text-xs ${
                      isActive ? 'text-blue-100' : 'text-gray-500'
                    }`}>{item.description}</p>
                  </div>
                  {item.badge && (
                    <Badge className={`ml-auto ${
                      isActive 
                        ? 'bg-white/20 text-white border-white/30' 
                        : 'bg-red-100 text-red-600 border-red-200'
                    }`}>
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t bg-gray-50 p-4">
            <div className="flex items-center space-x-3 mb-3 p-3 bg-white rounded-lg border border-gray-200">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-30">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden hover:bg-gray-100"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              {/* Page Title - Only show on desktop to avoid duplication */}
              <div className="hidden lg:block">
                <h1 className="text-xl font-bold text-gray-900">
                  {sidebarItems.find(item => item.href === pathname)?.title || 'Admin Dashboard'}
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Enhanced Search */}
              <div className={`relative transition-all duration-300 hidden sm:block ${
                searchFocused ? 'w-80' : 'w-64'
              }`}>
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors ${
                  searchFocused ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <Input
                  type="search"
                  placeholder="Search products, users, articles..."
                  className={`pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500 transition-all duration-300 ${
                    searchFocused ? 'ring-2 ring-blue-500/20' : ''
                  }`}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative hover:bg-gray-100">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">3</span>
              </Button>

              {/* User avatar with status and dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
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
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 bg-gray-50 overflow-auto">
          <div className="w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
