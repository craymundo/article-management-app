import type { Article, ArticleFilters, ArticleListResponse, CreateArticleRequest, UpdateArticleRequest, RateArticleRequest, ToggleFavoriteRequest, ArticleRepository } from './ArticleRepository';

export class ArticleService {
  constructor(articleRepository: ArticleRepository) {
    this.articleRepository = articleRepository;
  }
  private articleRepository;

  async getArticles(filters: ArticleFilters, page: number = 1, limit: number = 10): Promise<ArticleListResponse> {
    return this.articleRepository.getArticles(filters, page, limit);
  }

  async getArticleById(id: string): Promise<Article | null> {
    return this.articleRepository.getArticleById(id);
  }

  async createArticle(article: CreateArticleRequest): Promise<Article> {

    if (!article.title.trim()) {
      throw new Error('Article title is required');
    }
    if (!article.content.trim()) {
      throw new Error('Article content is required');
    }
    if (!article.author.trim()) {
      throw new Error('Article author is required');
    }

    return this.articleRepository.createArticle(article);
  }

  async updateArticle(article: UpdateArticleRequest): Promise<Article> {
    if (!article.id) {
      throw new Error('Article ID is required for update');
    }

    return this.articleRepository.updateArticle(article);
  }

  async deleteArticle(id: string): Promise<void> {
    if (!id) {
      throw new Error('Article ID is required for deletion');
    }

    return this.articleRepository.deleteArticle(id);
  }

  async rateArticle(request: RateArticleRequest): Promise<Article> {
    if (request.rating < 1 || request.rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }

    return this.articleRepository.rateArticle(request);
  }

  async toggleFavorite(request: ToggleFavoriteRequest): Promise<Article> {
    return this.articleRepository.toggleFavorite(request);
  }

  async getCategories() {
    return this.articleRepository.getCategories();
  }

  async getSubcategories(categoryId: string) {
    return this.articleRepository.getSubcategories(categoryId);
  }
}
