/// <reference types="cypress" />

describe('Article Management E2E Tests', () => {
  beforeEach(() => {

    cy.login('admin@example.com', 'password123');
    cy.visit('/articles');
  });

  it('should display articles list and allow navigation', () => {
    
    cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
    
    cy.get('[data-testid="article-card"]').first().find('a').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    cy.get('h1').should('be.visible');
  });

  it('should allow user to rate an article', () => {
  cy.get('[data-testid="article-card"]').first().find('a').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    
    cy.get('[data-testid="star-rating"] button').eq(4).click({ force: true });
    
    cy.get('[data-testid="rating-display"]').should('contain', '5.0');
  });

  it('should allow user to add article to favorites', () => {
    cy.get('[data-testid="article-card"]').first().find('a').click();
    
    cy.url().should('match', /\/articles\/\d+/);
    
    cy.get('[data-testid="favorite-button"]').first().click();
    
    cy.get('[data-testid="favorite-button"]').first().should('have.class', 'text-red-500');
  });

  it('should filter articles by category', () => {
    cy.get('[data-testid="category-filter"]').select('Technology');
    
    cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
    
    cy.get('[data-testid="article-card"]').each(($card) => {
      cy.wrap($card).should('contain', 'Technology');
    });
  });

  it('should search articles by title', () => {
    cy.get('[data-testid="search-input"]').type('React');
    
    cy.wait(500);
    
    cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
    
    cy.get('[data-testid="article-card"]').first().find('a').should('contain', 'React');
  });

  it('should handle pagination', () => {
    cy.get('body').then(($body) => {
      if ($body.find('[data-testid="pagination"]').length > 0) {
        cy.get('[data-testid="pagination"]').should('be.visible');
        
        cy.get('[data-testid="pagination-next"]').click();
        
        cy.url().should('include', 'page=2');
      } else {
        cy.url().should('include', '/articles');
      }
    });
  });
});
