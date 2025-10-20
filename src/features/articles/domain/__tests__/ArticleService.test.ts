import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ArticleService } from '../ArticleService';
import type { Article, ArticleRepository } from '../ArticleRepository';

const mockRepository: Partial<ArticleRepository> = {
  getArticles: vi.fn(),
  getArticleById: vi.fn(),
  createArticle: vi.fn(),
  updateArticle: vi.fn(),
  deleteArticle: vi.fn(),
  toggleFavorite: vi.fn(),
  rateArticle: vi.fn(),
  getCategories: vi.fn(),
  getSubcategories: vi.fn(),
};

describe('ArticleService', () => {
  let articleService: ArticleService;

  beforeEach(() => {
    vi.clearAllMocks();
    articleService = new ArticleService(mockRepository as ArticleRepository);
  });

  describe('getArticles', () => {
    it('should return articles with filters', async () => {
      const mockResponse = {
        articles: [
          {
            id: '1',
            title: 'Test Article 1',
            content: '<p>Content 1</p>',
            excerpt: 'Excerpt 1',
            author: 'Author 1',
            category: { id: '1', name: 'Tech', description: 'Technology' },
            subcategory: undefined,
            rating: 4.5,
            isFavorite: false,
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01'),
            publishedAt: new Date('2024-01-01'),
            tags: ['react', 'javascript']
          }
        ],
        totalCount: 1,
        totalPages: 1,
        currentPage: 1,
        pagination: {
          page: 1,
          limit: 10,
          totalPages: 1,
          total: 1
        }
      };

      vi.mocked(mockRepository.getArticles!).mockResolvedValue(mockResponse);

      const result = await articleService.getArticles({}, 1, 10);

      expect(result).toEqual(mockResponse);
      expect(mockRepository.getArticles).toHaveBeenCalledWith({}, 1, 10);
    });
  });

  describe('getArticleById', () => {
    it('should return article by id', async () => {
      const mockArticle: Article = {
        id: '1',
        title: 'Test Article',
        content: '<p>Content</p>',
        excerpt: 'Excerpt',
        author: 'Author',
        category: { id: '1', name: 'Tech', description: 'Technology' },
        subcategory: undefined,
        rating: 4.5,
        isFavorite: false,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
        publishedAt: new Date('2024-01-01'),
        tags: ['react']
      };

      vi.mocked(mockRepository.getArticleById!).mockResolvedValue(mockArticle);

      const result = await articleService.getArticleById('1');

      expect(result).toEqual(mockArticle);
      expect(mockRepository.getArticleById).toHaveBeenCalledWith('1');
    });
  });

  describe('createArticle', () => {
    it('should create new article', async () => {
      const articleData = {
        title: 'New Article',
        content: '<p>New content</p>',
        excerpt: 'New excerpt',
        author: 'New Author',
        categoryId: '1',
        subcategoryId: undefined,
        tags: ['new', 'article']
      };

      const createdArticle: Article = {
        id: '2',
        ...articleData,
        category: { id: '1', name: 'Tech', description: 'Technology' },
        subcategory: undefined,
        rating: 0,
        isFavorite: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        publishedAt: new Date(),
      };

      vi.mocked(mockRepository.createArticle!).mockResolvedValue(createdArticle);

      const result = await articleService.createArticle(articleData);

      expect(result).toEqual(createdArticle);
      expect(mockRepository.createArticle).toHaveBeenCalledWith(articleData);
    });
  });

  describe('updateArticle', () => {
    it('should update existing article', async () => {
      const articleData = {
        title: 'Updated Article',
        content: '<p>Updated content</p>',
        excerpt: 'Updated excerpt',
        author: 'Updated Author',
        categoryId: '1',
        subcategoryId: undefined,
        tags: ['updated', 'article']
      };

      const updatedArticle: Article = {
        id: '1',
        ...articleData,
        category: { id: '1', name: 'Tech', description: 'Technology' },
        subcategory: undefined,
        rating: 4.5,
        isFavorite: false,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date(),
        publishedAt: new Date('2024-01-01'),
      };

      vi.mocked(mockRepository.updateArticle!).mockResolvedValue(updatedArticle);

      const result = await articleService.updateArticle({ id: '1', ...articleData });

      expect(result).toEqual(updatedArticle);
      expect(mockRepository.updateArticle).toHaveBeenCalledWith({ id: '1', ...articleData });
    });
  });

  describe('deleteArticle', () => {
    it('should delete article', async () => {
      vi.mocked(mockRepository.deleteArticle!).mockResolvedValue(undefined);

      await articleService.deleteArticle('1');

      expect(mockRepository.deleteArticle).toHaveBeenCalledWith('1');
    });
  });

  describe('toggleFavorite', () => {
    it('should toggle favorite status', async () => {
      const toggledArticle: Article = {
        id: '1',
        title: 'Test Article',
        content: '<p>Content</p>',
        excerpt: 'Excerpt',
        author: 'Author',
        category: { id: '1', name: 'Tech', description: 'Technology' },
        subcategory: undefined,
        rating: 4.5,
        isFavorite: true,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date(),
        publishedAt: new Date('2024-01-01'),
        tags: ['react']
      };

      vi.mocked(mockRepository.toggleFavorite!).mockResolvedValue(toggledArticle);

      const result = await articleService.toggleFavorite({ articleId: '1', isFavorite: true });

      expect(result).toEqual(toggledArticle);
      expect(mockRepository.toggleFavorite).toHaveBeenCalledWith({ articleId: '1', isFavorite: true });
    });
  });

  describe('rateArticle', () => {
    it('should rate article', async () => {
      const ratedArticle: Article = {
        id: '1',
        title: 'Test Article',
        content: '<p>Content</p>',
        excerpt: 'Excerpt',
        author: 'Author',
        category: { id: '1', name: 'Tech', description: 'Technology' },
        subcategory: undefined,
        rating: 4.8,
        isFavorite: false,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date(),
        publishedAt: new Date('2024-01-01'),
        tags: ['react']
      };

      vi.mocked(mockRepository.rateArticle!).mockResolvedValue(ratedArticle);

      const result = await articleService.rateArticle({ articleId: '1', rating: 4.8 });

      expect(result).toEqual(ratedArticle);
      expect(mockRepository.rateArticle).toHaveBeenCalledWith({ articleId: '1', rating: 4.8 });
    });
  });

  describe('getCategories', () => {
    it('should return categories', async () => {
      const mockCategories = [
        { id: '1', name: 'Technology', description: 'Tech articles' },
        { id: '2', name: 'Science', description: 'Science articles' }
      ];

      vi.mocked(mockRepository.getCategories!).mockResolvedValue(mockCategories);

      const result = await articleService.getCategories();

      expect(result).toEqual(mockCategories);
      expect(mockRepository.getCategories).toHaveBeenCalled();
    });
  });

  describe('getSubcategories', () => {
    it('should return subcategories for a category', async () => {
      const mockSubcategories = [
        { id: '1-1', name: 'Web Development', description: 'Web dev articles', categoryId: '1' },
        { id: '1-2', name: 'Mobile Development', description: 'Mobile dev articles', categoryId: '1' }
      ];

      vi.mocked(mockRepository.getSubcategories!).mockResolvedValue(mockSubcategories);

      const result = await articleService.getSubcategories('1');

      expect(result).toEqual(mockSubcategories);
      expect(mockRepository.getSubcategories).toHaveBeenCalledWith('1');
    });
  });
});
