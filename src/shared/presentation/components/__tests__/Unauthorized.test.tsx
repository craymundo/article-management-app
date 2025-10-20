import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Unauthorized from '../Unauthorized';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Unauthorized', () => {
  it('renders unauthorized page correctly', () => {
    renderWithRouter(<Unauthorized />);
    
    expect(screen.getByText('401')).toBeInTheDocument();
    expect(screen.getByText('Access Denied')).toBeInTheDocument();
    expect(screen.getByText(/You need to be signed in/)).toBeInTheDocument();
  });

  it('has navigation links', () => {
    renderWithRouter(<Unauthorized />);
    
    expect(screen.getByText('Sign In')).toBeInTheDocument();
    expect(screen.getByText('View Articles')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('has sign up link', () => {
    renderWithRouter(<Unauthorized />);
    
    expect(screen.getByText(/Don't have an account/)).toBeInTheDocument();
    expect(screen.getByText('Sign up here')).toBeInTheDocument();
  });
});
