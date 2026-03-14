export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  rating: number;
  images: ProductImage[];
  specifications: Specification[];
  description: string;
  affiliateLinks: AffiliateLink[];
  releaseDate: string;
  createdAt: string;
  updatedAt: string;
  status?: string;
  views?: number;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt: string;
  isMain: boolean;
  order: number;
}

export interface Specification {
  id: string;
  name: string;
  value: string;
  category: string;
}

export interface AffiliateLink {
  id: string;
  productId: string;
  store: string;
  url: string;
  price: number;
  availability: 'in_stock' | 'out_of_stock' | 'limited';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  parentId?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  website: string;
}

export interface Review {
  id: string;
  productId: string;
  title: string;
  content: string;
  rating: number;
  pros: string[];
  cons: string[];
  conclusion: string;
  authorId: string;
  author: User;
  publishedAt: string;
  updatedAt: string;
  isPublished: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  authorId: string;
  author: User;
  categoryId: string;
  category: Category;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  isPublished: boolean;
  viewCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  bio?: string;
  website?: string;
  socialLinks?: SocialLink[];
  createdAt: string;
  updatedAt: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export type UserRole = 'admin' | 'editor' | 'user';

export interface Comment {
  id: string;
  productId?: string;
  articleId?: string;
  content: string;
  authorId: string;
  author: User;
  parentId?: string;
  replies?: Comment[];
  rating?: number;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Advertisement {
  id: string;
  name: string;
  type: 'banner' | 'sidebar' | 'in_content' | 'footer';
  imageUrl: string;
  linkUrl: string;
  position: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number;
  createdAt: string;
  updatedAt: string;
}

export interface Wishlist {
  id: string;
  userId: string;
  productId: string;
  product: Product;
  createdAt: string;
}

export interface Comparison {
  id: string;
  name: string;
  slug: string;
  productIds: string[];
  products: Product[];
  authorId: string;
  author: User;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  maxRating?: number;
  sortBy?: 'relevance' | 'price_low' | 'price_high' | 'rating' | 'newest' | 'oldest';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalReviews: number;
  totalUsers: number;
  totalComments: number;
  totalArticles: number;
  totalViews: number;
  popularProducts: Product[];
  recentReviews: Review[];
  userGrowth: {
    month: string;
    users: number;
  }[];
  viewStats: {
    date: string;
    views: number;
  }[];
}
