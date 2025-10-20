/// <reference types="cypress" />

describe('Error Pages E2E Tests', () => {
  it('should display 404 page for non-existent routes', () => {
    cy.visit('/non-existent-page');
    
    cy.get('h1').should('contain', '404');
    cy.get('h2').should('contain', 'Page Not Found');
    
    cy.contains('Back to Articles').should('be.visible');
    cy.contains('Home').should('be.visible');
    cy.contains('Go Back').should('be.visible');
  });

  it('should display unauthorized page for protected routes when not authenticated', () => {
    cy.visit('/articles/create');
    
    cy.get('h1').should('contain', '401');
    cy.get('h2').should('contain', 'Access Denied');
    
    cy.contains('Sign In').should('be.visible');
    cy.contains('View Articles').should('be.visible');
  });

  it('should display unauthorized page for edit route when not authenticated', () => {
    cy.visit('/articles/1/edit');
    
    cy.get('h1').should('contain', '401');
    cy.get('h2').should('contain', 'Access Denied');
  });

  it('should navigate back to articles from 404 page', () => {
    cy.visit('/non-existent-page');
    
    cy.contains('Back to Articles').click();
    
    cy.url().should('include', '/articles');
    cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
  });

  it('should navigate to login from unauthorized page', () => {
    cy.visit('/unauthorized');
    
    cy.contains('Sign In').click();
    
    cy.url().should('include', '/login');
    cy.get('h1').should('contain', 'Article Manager');
  });

  it('should handle browser back button on error pages', () => {
    cy.visit('/articles');
    
    cy.visit('/non-existent-page');
    
    cy.go('back');
    
    cy.url().should('include', '/articles');
  });
});
