import { describe, it, expect, beforeEach } from 'vitest';
import { MockArticleRepository } from '../MockArticleRepository';

describe('MockArticleRepository - Pagination Tests', () => {
  let repository: MockArticleRepository;

  beforeEach(() => {
    repository = new MockArticleRepository();
  });

  describe('getArticles pagination', () => {
    it('should return first page with default limit', async () => {
      const result = await repository.getArticles({}, 1, 5);
      
      expect(result.articles).toHaveLength(5);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.limit).toBe(5);
      expect(result.pagination.total).toBe(12);
      expect(result.pagination.totalPages).toBe(3);
    });

    it('should return second page', async () => {
      const result = await repository.getArticles({}, 2, 5);
      
      expect(result.articles).toHaveLength(5);
      expect(result.pagination.page).toBe(2);
      expect(result.pagination.limit).toBe(5);
      expect(result.pagination.total).toBe(12);
      expect(result.pagination.totalPages).toBe(3);
    });

    it('should return last page with remaining articles', async () => {
      const result = await repository.getArticles({}, 3, 5);
      
      expect(result.articles).toHaveLength(2);
      expect(result.pagination.page).toBe(3);
      expect(result.pagination.limit).toBe(5);
      expect(result.pagination.total).toBe(12);
      expect(result.pagination.totalPages).toBe(3);
    });

    it('should return empty array for page beyond total pages', async () => {
      const result = await repository.getArticles({}, 10, 5);
      
      expect(result.articles).toHaveLength(0);
      expect(result.pagination.page).toBe(10);
      expect(result.pagination.total).toBe(12);
      expect(result.pagination.totalPages).toBe(3);
    });

    it('should handle different page sizes', async () => {
      const result = await repository.getArticles({}, 1, 3);
      
      expect(result.articles).toHaveLength(3);
      expect(result.pagination.page).toBe(1);
      expect(result.pagination.limit).toBe(3);
      expect(result.pagination.total).toBe(12);
      expect(result.pagination.totalPages).toBe(4);
    });
  });

  describe('getPaginationStats', () => {
    it('should return correct stats for all articles', async () => {
      const stats = await repository.getPaginationStats({}, 5);
      
      expect(stats.total).toBe(12);
      expect(stats.totalPages).toBe(3);
    });

    it('should return correct stats for filtered articles', async () => {
      const stats = await repository.getPaginationStats({ category: '1' }, 5);
      
      expect(stats.total).toBe(5);
      expect(stats.totalPages).toBe(1);
    });

    it('should return correct stats for search results', async () => {
      const stats = await repository.getPaginationStats({ search: 'React' }, 5);
      
      expect(stats.total).toBe(2);
      expect(stats.totalPages).toBe(1);
    });
  });

  describe('getArticlesByDateRange', () => {
    it('should return articles within date range', async () => {
      const startDate = new Date('2024-01-01');
      const endDate = new Date('2024-01-31');
      
      const result = await repository.getArticlesByDateRange(startDate, endDate, 1, 5);
      
      expect(result.articles.length).toBeGreaterThan(0);
      expect(result.pagination.total).toBeGreaterThan(0);
    });

    it('should return empty for date range with no articles', async () => {
      const startDate = new Date('2025-01-01');
      const endDate = new Date('2025-01-31');
      
      const result = await repository.getArticlesByDateRange(startDate, endDate, 1, 5);
      
      expect(result.articles).toHaveLength(0);
      expect(result.pagination.total).toBe(0);
    });
  });

  describe('getPopularArticles', () => {
    it('should return articles sorted by rating', async () => {
      const popularArticles = await repository.getPopularArticles(3);
      
      expect(popularArticles).toHaveLength(3);
      expect(popularArticles[0].rating).toBeGreaterThanOrEqual(popularArticles[1].rating);
      expect(popularArticles[1].rating).toBeGreaterThanOrEqual(popularArticles[2].rating);
    });

    it('should return limited number of articles', async () => {
      const popularArticles = await repository.getPopularArticles(2);
      
      expect(popularArticles).toHaveLength(2);
    });
  });

  describe('getRecentArticles', () => {
    it('should return articles sorted by creation date', async () => {
      const recentArticles = await repository.getRecentArticles(3);
      
      expect(recentArticles).toHaveLength(3);
      expect(recentArticles[0].createdAt.getTime()).toBeGreaterThanOrEqual(recentArticles[1].createdAt.getTime());
      expect(recentArticles[1].createdAt.getTime()).toBeGreaterThanOrEqual(recentArticles[2].createdAt.getTime());
    });

    it('should return limited number of articles', async () => {
      const recentArticles = await repository.getRecentArticles(2);
      
      expect(recentArticles).toHaveLength(2);
    });
  });

  describe('pagination with filters', () => {
    it('should paginate filtered results by category', async () => {
      const result = await repository.getArticles({ category: '1' }, 1, 3);
      
      expect(result.articles).toHaveLength(3);
      expect(result.pagination.total).toBe(5);
      expect(result.pagination.totalPages).toBe(2);
      
      result.articles.forEach(article => {
        expect(article.category.id).toBe('1');
      });
    });

    it('should paginate filtered results by search', async () => {
      const result = await repository.getArticles({ search: 'React' }, 1, 1);
      
      expect(result.articles).toHaveLength(1);
      expect(result.pagination.total).toBe(2);
      expect(result.pagination.totalPages).toBe(2);
    });

    it('should paginate filtered results by rating', async () => {
      const result = await repository.getArticles({ rating: 4.5 }, 1, 3);
      
      expect(result.articles.length).toBeLessThanOrEqual(3);
      expect(result.pagination.total).toBeGreaterThan(0);
      
      result.articles.forEach(article => {
        expect(article.rating).toBeGreaterThanOrEqual(4.5);
      });
    });

    it('should paginate filtered results by favorites', async () => {
      const result = await repository.getArticles({ isFavorite: true }, 1, 3);
      
      expect(result.articles.length).toBeLessThanOrEqual(3);
      expect(result.pagination.total).toBeGreaterThan(0);
      
      result.articles.forEach(article => {
        expect(article.isFavorite).toBe(true);
      });
    });
  });
});
