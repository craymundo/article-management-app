import type { User, LoginRequest, LoginResponse, RegisterRequest } from '../domain/User';

import type { AuthRepository } from '../domain/AuthRepository';
import { UserRole } from '../../../shared/presentation/slices/authSlice';

const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: UserRole.ADMIN,
    isAuthenticated: true,
    createdAt: new Date('2024-01-01'),
    lastLoginAt: new Date()
  },
  {
    id: '2',
    email: 'editor@example.com',
    name: 'Editor User',
    role: UserRole.EDITOR,
    isAuthenticated: true,
    createdAt: new Date('2024-01-01'),
    lastLoginAt: new Date()
  },
  {
    id: '3',
    email: 'reader@example.com',
    name: 'Reader User',
    role: UserRole.READER,
    isAuthenticated: true,
    createdAt: new Date('2024-01-01'),
    lastLoginAt: new Date()
  }
];

export class MockAuthRepository implements AuthRepository {
  private currentUser: User | null = null;

  async login(request: LoginRequest): Promise<LoginResponse> {

    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = mockUsers.find(u => u.email === request.email) || {
      id: Date.now().toString(),
      email: request.email,
      name: request.email.split('@')[0],
      role: UserRole.READER,
      isAuthenticated: true,
      createdAt: new Date(),
      lastLoginAt: new Date()
    };

    this.currentUser = user;
    const token = `mock-token-${Date.now()}`;

    return { user, token };
  }

  async register(request: RegisterRequest): Promise<LoginResponse> {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user: User = {
      id: Date.now().toString(),
      email: request.email,
      name: request.name,
      role: UserRole.READER,
      isAuthenticated: true,
      createdAt: new Date(),
      lastLoginAt: new Date()
    };

    this.currentUser = user;
    const token = `mock-token-${Date.now()}`;

    return { user, token };
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('auth-token');
  }

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      return null;
    }

    return this.currentUser;
  }

  async refreshToken(): Promise<string> {
    if (!this.currentUser) {
      throw new Error('No authenticated user');
    }

    const newToken = `mock-token-${Date.now()}`;
    localStorage.setItem('auth-token', newToken);
    return newToken;
  }
}
