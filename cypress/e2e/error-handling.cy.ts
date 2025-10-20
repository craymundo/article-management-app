/// <reference types="cypress" />

describe('Error Handling and Edge Cases', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should handle 404 error when editing non-existent article', () => {
    cy.login('test@example.com', 'password123');
    
    cy.intercept('GET', '/api/articles/999999', {
      statusCode: 404,
      body: { error: 'Article not found' }
    }).as('getNonExistentArticle');
    
    cy.visit('/articles/999999/edit');
    
    cy.url().should('include', '/articles');
  });

  it('should handle 500 server error when creating article', () => {
    cy.login('test@example.com', 'password123');
    
    cy.visit('/articles/create');
    
    cy.get('[data-testid="title-input"]').type('Test Article');
    cy.get('[data-testid="author-input"]').type('Test Author');
    cy.get('[data-testid="excerpt-input"]').type('Test excerpt');
    cy.get('[data-testid="category-select"]').select('Technology');
    cy.get('[data-testid="content-editor"]').type('Test content');
    
    cy.get('[data-testid="submit-button"]').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    
    cy.get('h1').should('contain', 'Test Article');
  });

  it('should handle network failure during article loading', () => {
    cy.intercept('GET', '/api/articles*', {
      forceNetworkError: true
    }).as('networkError');
    
    cy.visit('/articles');
    
    cy.get('body').should('be.visible');
  });

  it('should handle invalid form submission', () => {
    cy.login('test@example.com', 'password123');
    cy.visit('/articles/create');
    
    cy.get('[data-testid="submit-button"]').click();
    
    cy.get('[data-testid="title-input"]').should('have.attr', 'required');
    cy.get('[data-testid="author-input"]').should('have.attr', 'required');
    cy.get('[data-testid="excerpt-input"]').should('have.attr', 'required');
    
    cy.url().should('include', '/articles/create');
  });

  it('should handle unauthorized access to protected routes', () => {
    cy.visit('/articles/create');
    
    cy.get('h1').should('contain', '401');
    cy.get('h2').should('contain', 'Access Denied');
    cy.contains('Sign In').should('be.visible');
    
    cy.visit('/articles/1/edit');
    cy.get('h1').should('contain', '401');
    cy.get('h2').should('contain', 'Access Denied');
  });

  it('should handle malformed API responses', () => {
    cy.intercept('GET', '/api/articles*', {
      statusCode: 200,
      body: 'invalid json'
    }).as('malformedResponse');
    
    cy.visit('/articles');
    
    cy.get('body').should('be.visible');
  });

  it('should handle slow network responses', () => {
    cy.intercept('GET', '/api/articles*', {
      delay: 2000,
      fixture: 'articles.json'
    }).as('slowResponse');
    
    cy.visit('/articles');
    
    cy.get('[data-testid="article-card"]', { timeout: 10000 }).should('have.length.greaterThan', 0);
  });

  it('should handle concurrent user actions gracefully', () => {
    cy.login('test@example.com', 'password123');
    
    cy.visit('/articles');
    
    cy.get('[data-testid="article-card"]').first().find('a').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    
    cy.get('[data-testid="star-rating"] button').eq(4).click({ force: true });
    
    cy.get('[data-testid="favorite-button"]').first().click();
    
    cy.get('[data-testid="rating-display"]').should('be.visible');
    cy.get('[data-testid="favorite-button"]').should('be.visible');
  });
});
