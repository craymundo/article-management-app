import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthService } from '../AuthService';
import type { User } from '../User';

const UserRole = {
  ADMIN: 'admin' as const,
  EDITOR: 'editor' as const,
  READER: 'reader' as const
};

const mockRepository = {
  login: vi.fn(),
  register: vi.fn(),
  logout: vi.fn(),
  getCurrentUser: vi.fn(),
  refreshToken: vi.fn(),
};

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    vi.clearAllMocks();
    authService = new AuthService(mockRepository);
  });

  describe('login', () => {
    it('should login user with valid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123'
      };

      const mockUser: User = {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        role: UserRole.READER,
        isAuthenticated: true,
        createdAt: new Date('2024-01-01'),
        lastLoginAt: new Date('2024-01-01'),
      };

      mockRepository.login.mockResolvedValue({ user: mockUser });

      const result = await authService.login(loginData);

      expect(result).toEqual(mockUser);
      expect(mockRepository.login).toHaveBeenCalledWith(loginData);
    });

    it('should throw error for invalid credentials', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword'
      };

      mockRepository.login.mockRejectedValue(new Error('Invalid credentials'));

      await expect(authService.login(loginData)).rejects.toThrow('Invalid credentials');
    });
  });

  describe('register', () => {
    it('should register new user', async () => {
      const registerData = {
        email: 'new@example.com',
        password: 'password123',
        name: 'New User'
      };

      const createdUser: User = {
        id: '2',
        email: 'new@example.com',
        name: 'New User',
        role: UserRole.READER,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: undefined,
      };

      mockRepository.register.mockResolvedValue({ user: createdUser });

      const result = await authService.register(registerData);

      expect(result).toEqual(createdUser);
      expect(mockRepository.register).toHaveBeenCalledWith(registerData);
    });

    it('should throw error if user already exists', async () => {
      const registerData = {
        email: 'existing@example.com',
        password: 'password123',
        name: 'Existing User'
      };

      mockRepository.register.mockRejectedValue(new Error('User already exists'));

      await expect(authService.register(registerData)).rejects.toThrow('User already exists');
    });
  });

  describe('logout', () => {
    it('should logout user successfully', async () => {
      mockRepository.logout.mockResolvedValue(undefined);
      
      await authService.logout();
      
      expect(mockRepository.logout).toHaveBeenCalled();
    });
  });

  describe('getCurrentUser', () => {
    it('should return current user', async () => {
      const mockUser: User = {
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        role: UserRole.READER,
        isAuthenticated: true,
        createdAt: new Date('2024-01-01'),
        lastLoginAt: new Date('2024-01-01'),
      };

      mockRepository.getCurrentUser.mockResolvedValue(mockUser);

      const result = await authService.getCurrentUser();

      expect(result).toEqual(mockUser);
      expect(mockRepository.getCurrentUser).toHaveBeenCalled();
    });

    it('should return null if user not found', async () => {
      mockRepository.getCurrentUser.mockResolvedValue(null);

      const result = await authService.getCurrentUser();

      expect(result).toBeNull();
    });
  });

  describe('canEditArticles', () => {
    it('should return true for admin users', () => {
      const adminUser: User = {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        role: UserRole.ADMIN,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canEditArticles(adminUser);
      expect(result).toBe(true);
    });

    it('should return true for editor users', () => {
      const editorUser: User = {
        id: '2',
        email: 'editor@example.com',
        name: 'Editor User',
        role: UserRole.EDITOR,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canEditArticles(editorUser);
      expect(result).toBe(true);
    });

    it('should return false for reader users', () => {
      const readerUser: User = {
        id: '3',
        email: 'reader@example.com',
        name: 'Reader User',
        role: UserRole.READER,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canEditArticles(readerUser);
      expect(result).toBe(false);
    });

    it('should return false for null user', () => {
      const result = authService.canEditArticles(null);
      expect(result).toBe(false);
    });
  });

  describe('canDeleteArticles', () => {
    it('should return true for admin users', () => {
      const adminUser: User = {
        id: '1',
        email: 'admin@example.com',
        name: 'Admin User',
        role: UserRole.ADMIN,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canDeleteArticles(adminUser);
      expect(result).toBe(true);
    });

    it('should return false for editor users', () => {
      const editorUser: User = {
        id: '2',
        email: 'editor@example.com',
        name: 'Editor User',
        role: UserRole.EDITOR,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canDeleteArticles(editorUser);
      expect(result).toBe(false);
    });

    it('should return false for reader users', () => {
      const readerUser: User = {
        id: '3',
        email: 'reader@example.com',
        name: 'Reader User',
        role: UserRole.READER,
        isAuthenticated: true,
        createdAt: new Date(),
        lastLoginAt: new Date(),
      };
      const result = authService.canDeleteArticles(readerUser);
      expect(result).toBe(false);
    });

    it('should return false for null user', () => {
      const result = authService.canDeleteArticles(null);
      expect(result).toBe(false);
    });
  });
});
