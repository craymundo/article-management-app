export interface Favorite {
  id: string;
  userId: string;
  articleId: string;
  createdAt: Date;
}

export interface FavoriteRepository {
  getFavorites(userId: string): Promise<Favorite[]>;
  addFavorite(userId: string, articleId: string): Promise<Favorite>;
  removeFavorite(userId: string, articleId: string): Promise<void>;
  isFavorite(userId: string, articleId: string): Promise<boolean>;
}

export interface FavoriteService {
  getFavorites(userId: string): Promise<Favorite[]>;
  toggleFavorite(userId: string, articleId: string): Promise<boolean>;
  isFavorite(userId: string, articleId: string): Promise<boolean>;
}
