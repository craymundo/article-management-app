import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useArticles, useCategories } from '../application/articleQueries';
import type { ArticleFilters } from '../domain/ArticleRepository';
import ArticleCard from './ArticleCard';
import Pagination from './Pagination';
import LoadingSpinner from '../../../shared/presentation/components/LoadingSpinner';

const CategoryView: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [page, setPage] = useState(1);
  const limit = 6;

  const filters: ArticleFilters = {
    category: categoryId,
  };

  const { data: articlesData, isLoading: articlesLoading } = useArticles(filters, page, limit);
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  const currentCategory = categories?.find(c => c.id === categoryId);

  if (articlesLoading || categoriesLoading) {
    return <LoadingSpinner />;
  }

  if (!currentCategory) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 dark:text-red-400">
          Category not found
        </div>
      </div>
    );
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {currentCategory.name}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {currentCategory.description}
        </p>
        
        {currentCategory.subcategories && currentCategory.subcategories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {currentCategory.subcategories.map((subcategory) => (
              <span
                key={subcategory.id}
                className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
              >
                {subcategory.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {articlesData?.articles.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400 text-lg">
            No articles found in this category
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {articlesData?.articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {articlesData?.pagination && articlesData.pagination.totalPages > 1 && (
            <Pagination
              currentPage={articlesData.pagination.page}
              totalPages={articlesData.pagination.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default CategoryView;
