import type { Article, ArticleFilters, ArticleListResponse, CreateArticleRequest, UpdateArticleRequest, RateArticleRequest, ToggleFavoriteRequest, Category, Subcategory } from '../domain/ArticleRepository';

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Technology',
    description: 'Articles about technology and programming',
    subcategories: [
      { id: '1-1', name: 'Web Development', description: 'Frontend and backend web development', categoryId: '1' },
      { id: '1-2', name: 'Mobile Development', description: 'iOS and Android development', categoryId: '1' },
      { id: '1-3', name: 'DevOps', description: 'Infrastructure and deployment', categoryId: '1' }
    ]
  },
  {
    id: '2',
    name: 'Science',
    description: 'Scientific articles and research',
    subcategories: [
      { id: '2-1', name: 'Physics', description: 'Physics and quantum mechanics', categoryId: '2' },
      { id: '2-2', name: 'Biology', description: 'Life sciences and biology', categoryId: '2' }
    ]
  },
  {
    id: '3',
    name: 'Business',
    description: 'Business and entrepreneurship articles'
  }
];

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Introduction to React Hooks',
    content: '<p>React Hooks are a powerful feature that allows you to use state and other React features in functional components...</p>',
    excerpt: 'Learn about React Hooks and how to use them effectively in your applications.',
    author: 'John Doe',
    category: mockCategories[0],
    subcategory: mockCategories[0].subcategories![0],
    rating: 4.5,
    isFavorite: false,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    publishedAt: new Date('2024-01-15'),
    tags: ['react', 'hooks', 'javascript']
  },
  {
    id: '2',
    title: 'Understanding Quantum Computing',
    content: '<p>Quantum computing represents a paradigm shift in computational power...</p>',
    excerpt: 'An introduction to quantum computing principles and applications.',
    author: 'Jane Smith',
    category: mockCategories[1],
    subcategory: mockCategories[1].subcategories![0],
    rating: 4.8,
    isFavorite: true,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    publishedAt: new Date('2024-01-20'),
    tags: ['quantum', 'computing', 'physics']
  },
  {
    id: '3',
    title: 'Startup Funding Strategies',
    content: '<p>Raising capital for your startup requires careful planning and strategy...</p>',
    excerpt: 'Essential strategies for securing funding for your startup.',
    author: 'Mike Johnson',
    category: mockCategories[2],
    rating: 4.2,
    isFavorite: false,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25'),
    publishedAt: new Date('2024-01-25'),
    tags: ['startup', 'funding', 'business']
  },
  {
    id: '4',
    title: 'Advanced TypeScript Patterns',
    content: '<p>TypeScript offers powerful type system features that can significantly improve your code quality...</p>',
    excerpt: 'Explore advanced TypeScript patterns and best practices for large-scale applications.',
    author: 'Sarah Wilson',
    category: mockCategories[0],
    subcategory: mockCategories[0].subcategories![0],
    rating: 4.7,
    isFavorite: true,
    createdAt: new Date('2024-01-30'),
    updatedAt: new Date('2024-01-30'),
    publishedAt: new Date('2024-01-30'),
    tags: ['typescript', 'patterns', 'programming']
  },
  {
    id: '5',
    title: 'Machine Learning Fundamentals',
    content: '<p>Machine learning is transforming industries and creating new opportunities...</p>',
    excerpt: 'A comprehensive guide to machine learning concepts and applications.',
    author: 'David Chen',
    category: mockCategories[1],
    subcategory: mockCategories[1].subcategories![1],
    rating: 4.6,
    isFavorite: false,
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-05'),
    publishedAt: new Date('2024-02-05'),
    tags: ['machine-learning', 'ai', 'data-science']
  },
  {
    id: '6',
    title: 'Building Scalable Web Applications',
    content: '<p>Scalability is crucial for modern web applications that need to handle millions of users...</p>',
    excerpt: 'Learn how to design and build web applications that can scale effectively.',
    author: 'Alex Rodriguez',
    category: mockCategories[0],
    subcategory: mockCategories[0].subcategories![2],
    rating: 4.4,
    isFavorite: false,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    publishedAt: new Date('2024-02-10'),
    tags: ['scalability', 'web-development', 'architecture']
  },
  {
    id: '7',
    title: 'Digital Marketing Strategies',
    content: '<p>Digital marketing has revolutionized how businesses reach their customers...</p>',
    excerpt: 'Effective digital marketing strategies for modern businesses.',
    author: 'Lisa Thompson',
    category: mockCategories[2],
    rating: 4.3,
    isFavorite: true,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15'),
    publishedAt: new Date('2024-02-15'),
    tags: ['marketing', 'digital', 'business']
  },
  {
    id: '8',
    title: 'Vue.js vs React: A Comprehensive Comparison',
    content: '<p>Both Vue.js and React are popular frontend frameworks with their own strengths...</p>',
    excerpt: 'A detailed comparison of Vue.js and React to help you choose the right framework.',
    author: 'Tom Anderson',
    category: mockCategories[0],
    subcategory: mockCategories[0].subcategories![0],
    rating: 4.1,
    isFavorite: false,
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-20'),
    publishedAt: new Date('2024-02-20'),
    tags: ['vue', 'react', 'frontend', 'comparison']
  },
  {
    id: '9',
    title: 'Climate Change and Renewable Energy',
    content: '<p>Climate change is one of the most pressing issues of our time...</p>',
    excerpt: 'Understanding climate change and the role of renewable energy solutions.',
    author: 'Emma Green',
    category: mockCategories[1],
    subcategory: mockCategories[1].subcategories![1],
    rating: 4.9,
    isFavorite: true,
    createdAt: new Date('2024-02-25'),
    updatedAt: new Date('2024-02-25'),
    publishedAt: new Date('2024-02-25'),
    tags: ['climate', 'renewable-energy', 'environment']
  },
  {
    id: '10',
    title: 'E-commerce Growth Strategies',
    content: '<p>E-commerce has experienced explosive growth in recent years...</p>',
    excerpt: 'Proven strategies to grow your e-commerce business in competitive markets.',
    author: 'Robert Kim',
    category: mockCategories[2],
    rating: 4.0,
    isFavorite: false,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01'),
    publishedAt: new Date('2024-03-01'),
    tags: ['e-commerce', 'growth', 'business']
  },
  {
    id: '11',
    title: 'Node.js Performance Optimization',
    content: '<p>Node.js applications can benefit greatly from proper performance optimization...</p>',
    excerpt: 'Best practices for optimizing Node.js applications for better performance.',
    author: 'Maria Garcia',
    category: mockCategories[0],
    subcategory: mockCategories[0].subcategories![2],
    rating: 4.5,
    isFavorite: false,
    createdAt: new Date('2024-03-05'),
    updatedAt: new Date('2024-03-05'),
    publishedAt: new Date('2024-03-05'),
    tags: ['nodejs', 'performance', 'optimization']
  },
  {
    id: '12',
    title: 'The Future of Artificial Intelligence',
    content: '<p>Artificial Intelligence is rapidly evolving and reshaping various industries...</p>',
    excerpt: 'Exploring the current state and future potential of artificial intelligence.',
    author: 'Dr. James Lee',
    category: mockCategories[1],
    subcategory: mockCategories[1].subcategories![0],
    rating: 4.7,
    isFavorite: true,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10'),
    publishedAt: new Date('2024-03-10'),
    tags: ['artificial-intelligence', 'future', 'technology']
  }
];

export class MockArticleRepository  {
  private articles: Article[] = [...mockArticles];

  constructor() {
    this.loadFavorites();
  }

  async getArticles(filters: ArticleFilters, page: number = 1, limit: number = 10): Promise<ArticleListResponse> {
    let filteredArticles = [...this.articles];

    if (filters.category) {
      filteredArticles = filteredArticles.filter(article => article.category.id === filters.category);
    }
    if (filters.subcategory) {
      filteredArticles = filteredArticles.filter(article => article.subcategory?.id === filters.subcategory);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchLower) ||
        article.content.toLowerCase().includes(searchLower) ||
        article.excerpt.toLowerCase().includes(searchLower)
      );
    }
    if (filters.rating) {
      filteredArticles = filteredArticles.filter(article => article.rating >= filters.rating!);
    }
    if (filters.isFavorite !== undefined) {
      filteredArticles = filteredArticles.filter(article => article.isFavorite === filters.isFavorite);
    }
    if (filters.author) {
      filteredArticles = filteredArticles.filter(article => 
        article.author.toLowerCase().includes(filters.author!.toLowerCase())
      );
    }

    const total = filteredArticles.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

    return {
      articles: paginatedArticles,
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    };
  }

  async getArticleById(id: string): Promise<Article | null> {
    return this.articles.find(article => article.id === id) || null;
  }

  async createArticle(article: CreateArticleRequest): Promise<Article> {
    const category = mockCategories.find(c => c.id === article.categoryId);
    const subcategory = category?.subcategories?.find(s => s.id === article.subcategoryId);

    const newArticle: Article = {
      id: Date.now().toString(),
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      author: article.author,
      category: category!,
      subcategory,
      rating: 0,
      isFavorite: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      publishedAt: new Date(),
      tags: article.tags
    };

    this.articles.push(newArticle);
    return newArticle;
  }

  async updateArticle(article: UpdateArticleRequest): Promise<Article> {
    const index = this.articles.findIndex(a => a.id === article.id);
    if (index === -1) {
      throw new Error('Article not found');
    }

    const existingArticle = this.articles[index];
    const updatedArticle: Article = {
      ...existingArticle,
      ...article,
      updatedAt: new Date()
    };

    this.articles[index] = updatedArticle;
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<void> {
    const index = this.articles.findIndex(article => article.id === id);
    if (index === -1) {
      throw new Error('Article not found');
    }
    this.articles.splice(index, 1);
  }

  async rateArticle(request: RateArticleRequest): Promise<Article> {
    const article = this.articles.find(a => a.id === request.articleId);
    if (!article) {
      throw new Error('Article not found');
    }

    article.rating = request.rating;
    article.updatedAt = new Date();
    return article;
  }

  async toggleFavorite(request: ToggleFavoriteRequest): Promise<Article> {
    const article = this.articles.find(a => a.id === request.articleId);
    if (!article) {
      throw new Error('Article not found');
    }

    article.isFavorite = request.isFavorite;
    article.updatedAt = new Date();
    
    this.persistFavorites();
    
    return article;
  }

  private persistFavorites() {
    const favorites = this.articles
      .filter(article => article.isFavorite)
      .map(article => article.id);
    localStorage.setItem('article-favorites', JSON.stringify(favorites));
  }

  private loadFavorites() {
    try {
      const favorites = JSON.parse(localStorage.getItem('article-favorites') || '[]');
      this.articles.forEach(article => {
        article.isFavorite = favorites.includes(article.id);
      });
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }

  async getCategories(): Promise<Category[]> {
    return mockCategories;
  }

  async getSubcategories(categoryId: string): Promise<Subcategory[]> {
    const category = mockCategories.find(c => c.id === categoryId);
    return category?.subcategories || [];
  }

  // Método para obtener estadísticas de paginación
  async getPaginationStats(filters: ArticleFilters, limit: number = 10): Promise<{ total: number; totalPages: number }> {
    let filteredArticles = [...this.articles];

    if (filters.category) {
      filteredArticles = filteredArticles.filter(article => article.category.id === filters.category);
    }
    if (filters.subcategory) {
      filteredArticles = filteredArticles.filter(article => article.subcategory?.id === filters.subcategory);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchLower) ||
        article.content.toLowerCase().includes(searchLower) ||
        article.excerpt.toLowerCase().includes(searchLower)
      );
    }
    if (filters.rating) {
      filteredArticles = filteredArticles.filter(article => article.rating >= filters.rating!);
    }
    if (filters.isFavorite !== undefined) {
      filteredArticles = filteredArticles.filter(article => article.isFavorite === filters.isFavorite);
    }
    if (filters.author) {
      filteredArticles = filteredArticles.filter(article => 
        article.author.toLowerCase().includes(filters.author!.toLowerCase())
      );
    }

    const total = filteredArticles.length;
    const totalPages = Math.ceil(total / limit);

    return { total, totalPages };
  }

  // Método para obtener artículos por rango de fechas
  async getArticlesByDateRange(startDate: Date, endDate: Date, page: number = 1, limit: number = 10): Promise<ArticleListResponse> {
    const filteredArticles = this.articles.filter(article => 
      article.createdAt >= startDate && article.createdAt <= endDate
    );

    const total = filteredArticles.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

    return {
      articles: paginatedArticles,
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    };
  }

  // Método para obtener artículos más populares (por rating)
  async getPopularArticles(limit: number = 5): Promise<Article[]> {
    return this.articles
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  }

  // Método para obtener artículos recientes
  async getRecentArticles(limit: number = 5): Promise<Article[]> {
    return this.articles
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }
}
