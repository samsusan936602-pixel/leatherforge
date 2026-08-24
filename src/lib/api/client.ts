import type { CartItem, Address, User } from '@/lib/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '/api';

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('lf_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Auth
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(data: { email: string; password: string; firstName: string; lastName: string }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async logout() {
    return this.request('/auth/logout', { method: 'POST' });
  }

  async refreshToken() {
    return this.request('/auth/refresh', { method: 'POST' });
  }

  // Products
  async getProducts(params?: { category?: string; subcategory?: string; page?: number; sort?: string; limit?: number }) {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) query.append(key, String(value));
      });
    }
    return this.request(`/products?${query.toString()}`);
  }

  async getProductBySlug(slug: string) {
    return this.request(`/products/${slug}`);
  }

  async searchProducts(query: string) {
    return this.request(`/products/search?q=${encodeURIComponent(query)}`);
  }

  // Cart
  async getCart() {
    return this.request('/cart');
  }

  async addToCart(productId: string, quantity: number, variant?: string) {
    return this.request('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity, variant }),
    });
  }

  async updateCartItem(itemId: string, quantity: number) {
    return this.request(`/cart/items/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeCartItem(itemId: string) {
    return this.request(`/cart/items/${itemId}`, { method: 'DELETE' });
  }

  // Orders
  async createOrder(data: {
    items: CartItem[];
    shippingAddress: Address;
    paymentMethod: string;
    email: string;
  }) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createCheckoutSession(data: {
    items: CartItem[];
  }): Promise<{ clientSecret: string }> {
    return this.request('/checkout/session', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getOrderById(id: string) {
    return this.request(`/orders/${id}`);
  }

  async getOrders() {
    return this.request('/orders');
  }

  // User
  async getProfile() {
    return this.request('/user/profile');
  }

  async updateProfile(data: Partial<User>) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getAddresses() {
    return this.request('/user/addresses');
  }

  async addAddress(data: Omit<Address, 'id'>) {
    return this.request('/user/addresses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateAddress(id: string, data: Partial<Address>) {
    return this.request(`/user/addresses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteAddress(id: string) {
    return this.request(`/user/addresses/${id}`, { method: 'DELETE' });
  }

  // Newsletter
  async subscribeNewsletter(email: string): Promise<{ message?: string }> {
    return this.request('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
  }
}

export const apiClient = new ApiClient();
