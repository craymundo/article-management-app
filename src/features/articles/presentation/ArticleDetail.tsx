import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useArticle, useRateArticle, useDeleteArticle } from '../application/articleQueries';
import { useAppSelector } from '../../../shared/presentation/hooks';

import LexicalRenderer from '../../../shared/presentation/components/LexicalRenderer';
import LoadingSpinner from '../../../shared/presentation/components/LoadingSpinner';
import FavoriteButton from './FavoriteButton';
import StarRating from './StarRating';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  
  const { data: article, isLoading, error } = useArticle(id!);
  const rateArticleMutation = useRateArticle();
  const deleteArticleMutation = useDeleteArticle();

  const handleRatingChange = (rating: number) => {
    if (article) {
      rateArticleMutation.mutate({
        articleId: article.id,
        rating,
      });
    }
  };


  const handleDelete = async () => {
    if (article && window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteArticleMutation.mutateAsync(article.id);
        navigate('/articles');
      } catch (error) {
        console.error('Failed to delete article:', error);
      }
    }
  };

  const canEdit = isAuthenticated && (user?.role === 'admin' || user?.role === 'editor');
  const canDelete = isAuthenticated && user?.role === 'admin';

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !article) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 dark:text-red-400">
          {error?.message || 'Article not found'}
        </div>
        <Link
          to="/articles"
          className="mt-4 inline-block text-blue-600 dark:text-blue-400 hover:underline"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to="/articles"
        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Articles
      </Link>

      {/* Article Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {article.title}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <span data-testid="author-name" className="text-gray-600 dark:text-gray-400">
                by {article.author}
              </span>
              <span className="text-gray-500 dark:text-gray-500">•</span>
              <span className="text-gray-600 dark:text-gray-400">
                {formatDate(article.createdAt)}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="inline-block px-3 py-1 text-sm font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                {article.category.name}
                {article.subcategory && (
                  <span className="ml-1">• {article.subcategory.name}</span>
                )}
              </span>
            </div>
          </div>
          <FavoriteButton articleId={article.id} isFavorite={article.isFavorite} />
        </div>

        {/* Rating and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <StarRating
              rating={article.rating}
              onRatingChange={handleRatingChange}
              readOnly={!isAuthenticated}
            />
            <span data-testid="rating-display" className="text-sm text-gray-600 dark:text-gray-400">
              {article.rating.toFixed(1)} out of 5 stars
            </span>
          </div>
          
          {canEdit && (
            <div className="flex space-x-2">
              <Link
                to={`/articles/${article.id}/edit`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit Article
              </Link>
              {canDelete && (
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Delete Article
                </button>
              )}
            </div>
          )}
        </div>

        {/* Excerpt */}
        {article.excerpt && (
          <div className="mb-6">
            <p data-testid="article-excerpt" className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        )}

        {/* Tags */}
        {article.tags.length > 0 && (
          <div data-testid="article-tags" className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Article Content */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
        <div className="prose dark:prose-invert max-w-none">
          <LexicalRenderer content={article.content} />
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
