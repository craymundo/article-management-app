
import { UserRole } from '../../../shared/presentation/slices/authSlice';
import type { AuthRepository } from './AuthRepository';
import type { User, LoginRequest, RegisterRequest } from './User';


export class AuthService {

  constructor(authRepository: AuthRepository) {
    this.authRepository = authRepository;
  }
  private authRepository;

  async login(request: LoginRequest): Promise<User> {
    if (!request.email || !request.password) {
      throw new Error('Email and password are required');
    }

    const response = await this.authRepository.login(request);
    return response.user;
  }

  async register(request: RegisterRequest): Promise<User> {
    if (!request.email || !request.password || !request.name) {
      throw new Error('Email, password, and name are required');
    }

    if (request.password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    const response = await this.authRepository.register(request);
    return response.user;
  }

  async logout(): Promise<void> {
    return this.authRepository.logout();
  }

  async getCurrentUser(): Promise<User | null> {
    return this.authRepository.getCurrentUser();
  }

  canEditArticles(user: User | null): boolean {
    return Boolean(user?.isAuthenticated && (user.role === UserRole.ADMIN || user.role === UserRole.EDITOR));
  }

  canDeleteArticles(user: User | null): boolean {
    return Boolean(user?.isAuthenticated && user.role === UserRole.ADMIN);
  }
}
