import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ProtectedRoute from '../ProtectedRoute';
import authSlice from '../../slices/authSlice';

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authSlice,
    },
    preloadedState: {
      auth: {
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        ...initialState,
      },
    },
  });
};

const renderWithProviders = (component: React.ReactElement, initialState = {}) => {
  const store = createMockStore(initialState);
  return render(
    <Provider store={store}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </Provider>
  );
};

describe('ProtectedRoute', () => {
  it('renders children when user is authenticated', () => {
    renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { isAuthenticated: true }
    );
    
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('shows unauthorized page when user is not authenticated and showUnauthorizedPage is true', () => {
    renderWithProviders(
      <ProtectedRoute showUnauthorizedPage={true}>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { isAuthenticated: false }
    );
    
    expect(screen.getByText('401')).toBeInTheDocument();
    expect(screen.getByText('Access Denied')).toBeInTheDocument();
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  it('redirects to login when user is not authenticated and showUnauthorizedPage is false', () => {
    renderWithProviders(
      <ProtectedRoute showUnauthorizedPage={false}>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { isAuthenticated: false }
    );
    
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  it('defaults to redirecting when showUnauthorizedPage is not specified', () => {
    renderWithProviders(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      { isAuthenticated: false }
    );
    
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });
});
