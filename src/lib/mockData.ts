// Product interface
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
  images: Array<{ id: number; image_url: string; alt_text: string }>;
  specs: Array<{ id: number; spec_name: string; spec_value: string }>;
}

// Global mock data storage (truly shared across all imports)
declare global {
  var __MOCK_PRODUCTS__: Product[] | undefined;
}

// Initialize global products if not exists
if (!global.__MOCK_PRODUCTS__) {
  global.__MOCK_PRODUCTS__ = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      category: 'Smartphone',
      price: 19999000,
      rating: 4.8,
      description: 'iPhone 15 Pro Max dengan chip A17 Pro dan kamera 48MP',
      status: 'published',
      release_date: '2023-09-22',
      views: 1250,
      created_at: '2023-09-22T10:00:00Z',
      updated_at: '2023-09-22T10:00:00Z',
      images: [
        { id: 1, image_url: 'https://via.placeholder.com/300x300', alt_text: 'iPhone 15 Pro Max' }
      ],
      specs: [
        { id: 1, spec_name: 'Chipset', spec_value: 'A17 Pro' },
        { id: 2, spec_name: 'RAM', spec_value: '8GB' },
        { id: 3, spec_name: 'Storage', spec_value: '256GB' }
      ]
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      category: 'Smartphone',
      price: 18999000,
      rating: 4.7,
      description: 'Samsung Galaxy S24 Ultra dengan S Pen dan kamera 200MP',
      status: 'published',
      release_date: '2024-01-31',
      views: 980,
      created_at: '2024-01-31T10:00:00Z',
      updated_at: '2024-01-31T10:00:00Z',
      images: [
        { id: 2, image_url: 'https://via.placeholder.com/300x300', alt_text: 'Samsung Galaxy S24 Ultra' }
      ],
      specs: [
        { id: 4, spec_name: 'Chipset', spec_value: 'Snapdragon 8 Gen 3' },
        { id: 5, spec_name: 'RAM', spec_value: '12GB' },
        { id: 6, spec_name: 'Storage', spec_value: '512GB' }
      ]
    }
  ];
}

// Mock data manager using global storage
class MockDataManager {
  private get products(): Product[] {
    return global.__MOCK_PRODUCTS__!;
  }

  private set products(value: Product[]) {
    global.__MOCK_PRODUCTS__ = value;
  }

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(productData: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'views'>): Product {
    const newProduct: Product = {
      ...productData,
      id: this.products.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      views: 0
    };
    this.products.push(newProduct);
    return newProduct;
  }

  findProduct(id: string): Product | undefined {
    return this.products.find(p => p.id.toString() === id);
  }

  updateProduct(id: string, updateData: Partial<Omit<Product, 'id' | 'created_at'>>): Product | null {
    const productIndex = this.products.findIndex(p => p.id.toString() === id);
    if (productIndex === -1) return null;
    
    this.products[productIndex] = {
      ...this.products[productIndex],
      ...updateData,
      updated_at: new Date().toISOString()
    };
    return this.products[productIndex];
  }

  deleteProduct(id: string): boolean {
    const productIndex = this.products.findIndex(p => p.id.toString() === id);
    if (productIndex === -1) return false;
    
    this.products.splice(productIndex, 1);
    return true;
  }
}

// Export singleton instance
export const mockDataManager = new MockDataManager();

// Export convenience functions
export const getMockProducts = () => mockDataManager.getProducts();
export const mockProducts = mockDataManager.getProducts();
export const addMockProduct = (productData: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'views'>) => 
  mockDataManager.addProduct(productData);
