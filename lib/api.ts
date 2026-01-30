// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

// Types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  timestamp: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  profileImage?: string;
  role: 'USER' | 'ADMIN' | 'TECHNICIAN';
  emailVerified: boolean;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  model: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  imageUrl: string;
  additionalImages: string[];
  technology: string;
  filtrationStages: string;
  capacity: string;
  tankCapacity: string;
  tdsCapacity: string;
  powerConsumption: string;
  warranty: string;
  dimensions?: string;
  weight?: string;
  features: string[];
  category: 'HOME' | 'COMMERCIAL' | 'INDUSTRIAL' | 'PORTABLE';
  featured: boolean;
  bestSeller: boolean;
  stockQuantity: number;
  rating: number;
  reviewCount: number;
}

export interface SignUpRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  acceptTerms: boolean;
}

export interface SignInRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

// Token management
const TOKEN_KEY = 'oxipure_access_token';
const REFRESH_TOKEN_KEY = 'oxipure_refresh_token';

export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

export const setTokens = (accessToken: string, refreshToken: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  }
};

export const clearTokens = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
};

// API Client
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = getToken();

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    try {
      console.log('[v0] API Request:', { url, method: options.method || 'GET' });
      
      const response = await fetch(url, {
        ...options,
        headers,
      });

      console.log('[v0] API Response Status:', response.status);

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error('Invalid response from server');
      }

      if (!response.ok) {
        throw new Error(data.message || `Server error: ${response.status}`);
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        console.error('[v0] API Error:', error.message);
        // Check if it's a network error
        if (error.message === 'Failed to fetch') {
          throw new Error(
            `Cannot connect to backend at ${this.baseUrl}. ` +
            'Make sure the backend server is running at ' + 
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}`
          );
        }
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  }

  // Auth endpoints
  async signUp(data: SignUpRequest): Promise<ApiResponse<AuthResponse>> {
    const response = await this.request<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (response.data) {
      setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response;
  }

  async signIn(data: SignInRequest): Promise<ApiResponse<AuthResponse>> {
    const response = await this.request<AuthResponse>('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (response.data) {
      setTokens(response.data.accessToken, response.data.refreshToken);
    }
    return response;
  }

  async signOut(): Promise<void> {
    clearTokens();
  }

  async forgotPassword(email: string): Promise<ApiResponse<void>> {
    return this.request<void>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token: string, newPassword: string): Promise<ApiResponse<void>> {
    return this.request<void>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  }

  // User endpoints
  async getCurrentUser(): Promise<ApiResponse<User>> {
    return this.request<User>('/users/me');
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<void>> {
    return this.request<void>('/users/me/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  // Product endpoints
  async getProducts(page = 0, size = 12): Promise<ApiResponse<{ content: Product[]; totalPages: number; totalElements: number }>> {
    return this.request(`/products?page=${page}&size=${size}`);
  }

  async getProduct(id: number): Promise<ApiResponse<Product>> {
    return this.request(`/products/${id}`);
  }

  async getFeaturedProducts(): Promise<ApiResponse<Product[]>> {
    return this.request('/products/featured');
  }

  async getBestSellerProducts(): Promise<ApiResponse<Product[]>> {
    return this.request('/products/bestsellers');
  }

  async searchProducts(query: string, page = 0, size = 12): Promise<ApiResponse<{ content: Product[]; totalPages: number }>> {
    return this.request(`/products/search?q=${encodeURIComponent(query)}&page=${page}&size=${size}`);
  }

  // Contact endpoints
  async submitContactInquiry(data: ContactInquiry): Promise<ApiResponse<void>> {
    return this.request<void>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export const api = new ApiClient(API_BASE_URL);
export default api;
