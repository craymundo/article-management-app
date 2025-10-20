import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { ArticleFilters, CreateArticleRequest, UpdateArticleRequest, RateArticleRequest, ToggleFavoriteRequest } from '../domain/ArticleRepository';
import { ArticleService } from '../domain/ArticleService';
import { MockArticleRepository } from '../infrastructure/MockArticleRepository';

const articleService = new ArticleService(new MockArticleRepository());

export const useArticles = (filters: ArticleFilters, page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ['articles', filters, page, limit],
    queryFn: () => articleService.getArticles(filters, page, limit),
  });
};

export const useArticle = (id: string) => {
  return useQuery({
    queryKey: ['article', id],
    queryFn: () => articleService.getArticleById(id),
    enabled: !!id,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => articleService.getCategories(),
  });
};

export const useSubcategories = (categoryId: string) => {
  return useQuery({
    queryKey: ['subcategories', categoryId],
    queryFn: () => articleService.getSubcategories(categoryId),
    enabled: !!categoryId,
  });
};

export const useCreateArticle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (article: CreateArticleRequest) => articleService.createArticle(article),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (article: UpdateArticleRequest) => articleService.updateArticle(article),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', data.id] });
    },
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => articleService.deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
    },
  });
};

export const useRateArticle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (request: RateArticleRequest) => articleService.rateArticle(request),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', data.id] });
    },
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (request: ToggleFavoriteRequest) => articleService.toggleFavorite(request),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      queryClient.invalidateQueries({ queryKey: ['article', data.id] });
    },
  });
};
