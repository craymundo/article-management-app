import React from 'react';
import { Link } from 'react-router-dom';
import type { Article } from '../domain/ArticleRepository';
import FavoriteButton from './FavoriteButton';
import StarRating from './StarRating';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div data-testid="article-card" className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="p-6">

        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <Link
              to={`/articles/${article.id}`}
              className="text-xl font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
            >
              {article.title}
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              by {article.author}
            </p>
          </div>
          <FavoriteButton articleId={article.id} isFavorite={article.isFavorite} />
        </div>

        <div className="mb-3">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
            {article.category.name}
            {article.subcategory && (
              <span className="ml-1">• {article.subcategory.name}</span>
            )}
          </span>
        </div>

        <p data-testid="article-excerpt" className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
          {article.excerpt}
        </p>

        {article.tags.length > 0 && (
          <div data-testid="article-tags" className="flex flex-wrap gap-1 mb-4">
            {article.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
              >
                #{tag}
              </span>
            ))}
            {article.tags.length > 3 && (
              <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                +{article.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <StarRating rating={article.rating} readOnly />
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {article.rating.toFixed(1)}
            </span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {formatDate(article.createdAt)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
