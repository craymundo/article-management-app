import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Login from '../Login';
import authSlice from '../../../../shared/presentation/slices/authSlice';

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

describe('Login', () => {
  it('renders login form with new design', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText('Article Manager')).toBeInTheDocument();
    expect(screen.getByText('Welcome back! Please sign in to your account')).toBeInTheDocument();
    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('Sign Up')).toBeInTheDocument();
  });

  it('switches between login and register modes', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText('Sign In')).toHaveClass('bg-white');
    
    fireEvent.click(screen.getByText('Sign Up'));
    expect(screen.getByText('Sign Up')).toHaveClass('bg-white');
    expect(screen.getByText('Create your account to get started')).toBeInTheDocument();
  });

  it('shows name input in register mode', () => {
    renderWithProviders(<Login />);
    
    fireEvent.click(screen.getByText('Sign Up'));
    
    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your full name')).toBeInTheDocument();
  });

  it('displays error message with new styling', () => {
    renderWithProviders(<Login />, {
      error: 'Invalid credentials',
    });
    
    expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    expect(screen.getByTestId('error-message')).toHaveClass('bg-red-50');
  });

  it('shows loading state with spinner', () => {
    renderWithProviders(<Login />, {
      isLoading: true,
    });
    
    expect(screen.getByText('Signing In...')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('has proper form labels and placeholders', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument();
  });

  it('has footer text', () => {
    renderWithProviders(<Login />);
    
    expect(screen.getByText(/By signing in, you agree to our Terms/)).toBeInTheDocument();
  });
});
