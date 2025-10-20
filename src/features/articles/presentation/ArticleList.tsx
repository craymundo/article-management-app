import React, { useState } from 'react';
import { useArticles } from '../application/articleQueries';
import type { ArticleFilters } from '../domain/ArticleRepository';

import LoadingSpinner from '../../../shared/presentation/components/LoadingSpinner';
import ArticleFiltersComponent from './ArticleFilters';
import ArticleCard from './ArticleCard';
import Pagination from './Pagination';

const ArticleList: React.FC = () => {
  const [filters, setFilters] = useState<ArticleFilters>({});
  const [page, setPage] = useState(1);
  const limit = 6;

  const { data, isLoading, error } = useArticles(filters, page, limit);

  const handleFiltersChange = (newFilters: ArticleFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 dark:text-red-400">
          Error loading articles: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Articles
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Discover and explore our collection of articles
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        <div className="lg:col-span-1">
          <ArticleFiltersComponent
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />
        </div>

        <div className="lg:col-span-3">
          {data?.articles.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-gray-400 text-lg">
                No articles found matching your criteria
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {data?.articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {data?.pagination && data.pagination.totalPages > 1 && (
                <Pagination
                  currentPage={data.pagination.page}
                  totalPages={data.pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArticleList;
