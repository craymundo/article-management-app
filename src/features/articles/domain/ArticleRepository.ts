
export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  category: Category;
  subcategory?: Subcategory;
  rating: number;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  subcategories?: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  description: string;
  categoryId: string;
}

export interface ArticleFilters {
  category?: string;
  subcategory?: string;
  search?: string;
  rating?: number;
  isFavorite?: boolean;
  author?: string;
}

export interface ArticlePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ArticleListResponse {
  articles: Article[];
  pagination: ArticlePagination;
}

export interface CreateArticleRequest {
  title: string;
  content: string;
  excerpt: string;
  author: string;
  categoryId: string;
  subcategoryId?: string;
  tags: string[];
}

export interface UpdateArticleRequest {
  id: string;
  title?: string;
  content?: string;
  excerpt?: string;
  author?: string;
  categoryId?: string;
  subcategoryId?: string;
  tags?: string[];
}

export interface RateArticleRequest {
  articleId: string;
  rating: number;
}

export interface ToggleFavoriteRequest {
  articleId: string;
  isFavorite: boolean;
}

export interface ArticleRepository {
  getArticles(filters: ArticleFilters, page: number, limit: number): Promise<ArticleListResponse>;
  getArticleById(id: string): Promise<Article | null>;
  createArticle(article: CreateArticleRequest): Promise<Article>;
  updateArticle(article: UpdateArticleRequest): Promise<Article>;
  deleteArticle(id: string): Promise<void>;
  rateArticle(request: RateArticleRequest): Promise<Article>;
  toggleFavorite(request: ToggleFavoriteRequest): Promise<Article>;
  getCategories(): Promise<Category[]>;
  getSubcategories(categoryId: string): Promise<Subcategory[]>;
}
