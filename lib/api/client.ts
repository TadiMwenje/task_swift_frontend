// frontend/lib/api/client.ts
import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          this.clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  private setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  private clearToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Auth methods
  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password });
    if (response.data.token) {
      this.setToken(response.data.token);
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    }
    return response.data;
  }

  async logout() {
    this.clearToken();
  }

  async getProfile() {
    const response = await this.client.get('/auth/profile');
    return response.data;
  }

  // Tasks methods
  async getTasks(params?: any) {
    const response = await this.client.get('/tasks', { params });
    return response.data;
  }

  async getTaskById(id: string) {
    const response = await this.client.get(`/tasks/${id}`);
    return response.data;
  }

  async createTask(taskData: any) {
    const response = await this.client.post('/tasks', taskData);
    return response.data;
  }

  async updateTask(id: string, updates: any) {
    const response = await this.client.put(`/tasks/${id}`, updates);
    return response.data;
  }

  async deleteTask(id: string) {
    const response = await this.client.delete(`/tasks/${id}`);
    return response.data;
  }

  async getTaskStats(params?: any) {
    const response = await this.client.get('/tasks/stats', { params });
    return response.data;
  }

  // Branches methods
  async getBranches() {
    const response = await this.client.get('/branches');
    return response.data;
  }

  async getBranchById(id: string) {
    const response = await this.client.get(`/branches/${id}`);
    return response.data;
  }

  async createBranch(branchData: any) {
    const response = await this.client.post('/branches', branchData);
    return response.data;
  }

  async updateBranch(id: string, updates: any) {
    const response = await this.client.put(`/branches/${id}`, updates);
    return response.data;
  }

  // Escalations methods
  async getEscalations(params?: any) {
    const response = await this.client.get('/escalations', { params });
    return response.data;
  }

  async createEscalation(escalationData: any) {
    const response = await this.client.post('/escalations', escalationData);
    return response.data;
  }

  async updateEscalation(id: string, updates: any) {
    const response = await this.client.put(`/escalations/${id}`, updates);
    return response.data;
  }

  // Users methods
  async getUsers(params?: any) {
    const response = await this.client.get('/users', { params });
    return response.data;
  }

  async getUserById(id: string) {
    const response = await this.client.get(`/users/${id}`);
    return response.data;
  }

  async createUser(userData: any) {
    const response = await this.client.post('/users', userData);
    return response.data;
  }

  async updateUser(id: string, updates: any) {
    const response = await this.client.put(`/users/${id}`, updates);
    return response.data;
  }

  // Checklists methods
  async getChecklists(params?: any) {
    const response = await this.client.get('/checklists', { params });
    return response.data;
  }

  async createChecklist(checklistData: any) {
    const response = await this.client.post('/checklists', checklistData);
    return response.data;
  }

  async updateChecklist(id: string, updates: any) {
    const response = await this.client.put(`/checklists/${id}`, updates);
    return response.data;
  }

  // Analytics methods
  async getDashboardAnalytics(params?: any) {
    const response = await this.client.get('/analytics/dashboard', { params });
    return response.data;
  }

  async getTaskTrends(params?: any) {
    const response = await this.client.get('/analytics/tasks/trends', { params });
    return response.data;
  }

  async getBranchPerformance() {
    const response = await this.client.get('/analytics/branches/performance');
    return response.data;
  }

  // Generic axios-like methods for backward compatibility with existing code
  // These support generics and return the Axios promise
  get<T = any>(url: string, config?: any) {
    return this.client.get<T>(url, config);
  }

  post<T = any>(url: string, data?: any, config?: any) {
    return this.client.post<T>(url, data, config);
  }

  put<T = any>(url: string, data?: any, config?: any) {
    return this.client.put<T>(url, data, config);
  }

  delete<T = any>(url: string, config?: any) {
    return this.client.delete<T>(url, config);
  }
}

// Export a singleton instance
export const apiClient = new ApiClient();

// Also export a lightweight `api` alias (Axios-like) for legacy hooks/components that import { api }
export const api = {
  get: (url: string, config?: any) => apiClient.get(url, config),
  post: (url: string, data?: any, config?: any) => apiClient.post(url, data, config),
  put: (url: string, data?: any, config?: any) => apiClient.put(url, data, config),
  delete: (url: string, config?: any) => apiClient.delete(url, config),
  // expose the login helper too
  login: (email: string, password: string) => apiClient.login(email, password),
};

// Export the class for type definitions
export default ApiClient;