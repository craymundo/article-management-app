/// <reference types="cypress" />

describe('Article Creation Success Flow', () => {
  beforeEach(() => {

    cy.intercept('GET', '/api/articles*', { fixture: 'articles.json' }).as('getArticles');
    cy.intercept('GET', '/api/categories*', { fixture: 'categories.json' }).as('getCategories');
    cy.intercept('POST', '/api/articles', { fixture: 'new-article.json' }).as('createArticle');
    
    cy.visit('/');
  });

  it('should successfully create an article with rating', () => {

    cy.login('admin@example.com', 'password123');
    
    cy.url().should('include', '/articles');
    
    cy.get('[data-testid="user-name"]').should('contain', 'Admin User');
    
    cy.visit('/articles/create');
    
    cy.url().then((url) => {
      cy.log('Current URL after visiting /articles/create:', url);
    });
    
    cy.get('body').then(($body) => {
      if ($body.find('[data-testid="email-input"]').length > 0) {
        cy.log('Still on login page - authentication failed');
      } else {
        cy.log('Not on login page - authentication succeeded');
      }
    });
    
    cy.get('[data-testid="article-form"]').should('be.visible');
    
    cy.get('[data-testid="title-input"]').type('My New Article');
    cy.get('[data-testid="author-input"]').type('John Doe');
    cy.get('[data-testid="excerpt-input"]').type('This is a test article excerpt');
    
    cy.get('[data-testid="category-select"]').select('Technology');
    
    cy.get('[data-testid="tag-input"]').type('react');
    cy.get('[data-testid="add-tag-button"]').click();
    cy.get('[data-testid="tag-input"]').type('javascript');
    cy.get('[data-testid="add-tag-button"]').click();
    
    cy.get('[data-testid="content-editor"]').type('This is the main content of the article with some formatting.');
    
    cy.get('[data-testid="submit-button"]').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    
    cy.get('h1').should('contain', 'My New Article');
    cy.get('[data-testid="author-name"]').should('contain', 'John Doe');
    cy.get('[data-testid="article-excerpt"]').should('contain', 'This is a test article excerpt');
    
    cy.get('[data-testid="star-rating"] button').eq(4).click();
    cy.get('[data-testid="rating-display"]').should('contain', '5.0');
    
    cy.get('[data-testid="favorite-button"]').click();
    
    cy.get('[data-testid="favorite-button"]', { timeout: 10000 }).should('have.class', 'text-red-500');
  });

  it('should handle article creation with all fields filled', () => {
    cy.login('admin@example.com', 'password123');
    
    cy.url().should('include', '/articles');
    
    cy.get('[data-testid="user-name"]').should('contain', 'Admin User');
    
    cy.visit('/articles/create');
    
    cy.get('[data-testid="article-form"]').should('be.visible');
    
    cy.get('[data-testid="title-input"]').type('Comprehensive Test Article');
    cy.get('[data-testid="author-input"]').type('Jane Smith');
    cy.get('[data-testid="excerpt-input"]').type('A comprehensive test article with all fields filled out properly.');
    
    cy.get('[data-testid="category-select"]').select('Technology');
    cy.get('[data-testid="subcategory-select"]').select('Web Development');
    
    const tags = ['react', 'typescript', 'testing', 'cypress'];
    tags.forEach(tag => {
      cy.get('[data-testid="tag-input"]').type(tag);
      cy.get('[data-testid="add-tag-button"]').click();
    });
    
    cy.get('[data-testid="content-editor"]').type('This is a comprehensive article with detailed content.');
    
    cy.get('[data-testid="submit-button"]').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    cy.get('h1').should('contain', 'Comprehensive Test Article');
    
    tags.forEach(tag => {
      cy.get('[data-testid="article-tags"]').should('contain', `#${tag}`);
    });
  });
});
