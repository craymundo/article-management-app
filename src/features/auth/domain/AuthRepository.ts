import type { User, LoginRequest, LoginResponse, RegisterRequest } from './User';

export interface AuthRepository {
  login(request: LoginRequest): Promise<LoginResponse>;
  register(request: RegisterRequest): Promise<LoginResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  refreshToken(): Promise<string>;
}
