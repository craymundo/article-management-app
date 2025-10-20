import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ArticleCard from '../ArticleCard';

const mockArticle = {
  id: '1',
  title: 'Test Article',
  content: '<p>Test content</p>',
  excerpt: 'Test excerpt',
  author: 'Test Author',
  category: {
    id: '1',
    name: 'Technology',
    description: 'Tech articles'
  },
  subcategory: {
    id: '1-1',
    name: 'Web Development',
    description: 'Web dev articles',
    categoryId: '1'
  },
  rating: 4.5,
  isFavorite: false,
  createdAt: new Date('2024-01-15'),
  updatedAt: new Date('2024-01-15'),
  publishedAt: new Date('2024-01-15'),
  tags: ['react', 'javascript']
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('ArticleCard', () => {
  it('renders article information correctly', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    
    expect(screen.getByText('Test Article')).toBeInTheDocument();
    expect(screen.getByText('Test Author')).toBeInTheDocument();
    expect(screen.getByText('Test excerpt')).toBeInTheDocument();
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.getByText('Web Development')).toBeInTheDocument();
  });

  it('displays rating correctly', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    
    expect(screen.getByText('4.5')).toBeInTheDocument();
  });

  it('displays tags correctly', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('#javascript')).toBeInTheDocument();
  });

  it('shows favorite button', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    
    expect(screen.getByTestId('favorite-button')).toBeInTheDocument();
  });

  it('formats date correctly', () => {
    renderWithRouter(<ArticleCard article={mockArticle} />);
    
    expect(screen.getByText('Jan 15, 2024')).toBeInTheDocument();
  });

  it('handles article without subcategory', () => {
    const articleWithoutSubcategory = {
      ...mockArticle,
      subcategory: undefined
    };
    
    renderWithRouter(<ArticleCard article={articleWithoutSubcategory} />);
    
    expect(screen.getByText('Technology')).toBeInTheDocument();
    expect(screen.queryByText('Web Development')).not.toBeInTheDocument();
  });

  it('handles article without tags', () => {
    const articleWithoutTags = {
      ...mockArticle,
      tags: []
    };
    
    renderWithRouter(<ArticleCard article={articleWithoutTags} />);
    
    expect(screen.queryByText('#react')).not.toBeInTheDocument();
  });

  it('shows more tags indicator when there are more than 3 tags', () => {
    const articleWithManyTags = {
      ...mockArticle,
      tags: ['react', 'javascript', 'typescript', 'nodejs', 'express']
    };
    
    renderWithRouter(<ArticleCard article={articleWithManyTags} />);
    
    expect(screen.getByText('+2 more')).toBeInTheDocument();
  });
});