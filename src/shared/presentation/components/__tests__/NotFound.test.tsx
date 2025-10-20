import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import NotFound from '../NotFound';

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('NotFound', () => {
  it('renders 404 page correctly', () => {
    renderWithRouter(<NotFound />);
    
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
    expect(screen.getByText(/Sorry, we couldn't find the page/)).toBeInTheDocument();
  });

  it('has navigation links', () => {
    renderWithRouter(<NotFound />);
    
    expect(screen.getByText('Back to Articles')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Go Back')).toBeInTheDocument();
  });

  it('has help text', () => {
    renderWithRouter(<NotFound />);
    
    expect(screen.getByText(/If you believe this is an error/)).toBeInTheDocument();
  });
});
