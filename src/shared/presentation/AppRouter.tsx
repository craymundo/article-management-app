import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ArticleList from '../../features/articles/presentation/ArticleList';
import ArticleDetail from '../../features/articles/presentation/ArticleDetail';
import ArticleCreate from '../../features/articles/presentation/ArticleCreate';
import ArticleEdit from '../../features/articles/presentation/ArticleEdit';
import CategoryView from '../../features/articles/presentation/CategoryView';
import Login from '../../features/auth/presentation/Login';
import NotFound from './components/NotFound';
import Unauthorized from './components/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';

const AppRouter: React.FC = () => {
  return (
    <Layout>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/articles" replace />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/categories/:categoryId" element={<CategoryView />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected Routes */}
        <Route
          path="/articles/create"
          element={
            <ProtectedRoute showUnauthorizedPage={true}>
              <ArticleCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/articles/:id/edit"
          element={
            <ProtectedRoute showUnauthorizedPage={true}>
              <ArticleEdit />
            </ProtectedRoute>
          }
        />

        {/* Error Routes */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

export default AppRouter;
