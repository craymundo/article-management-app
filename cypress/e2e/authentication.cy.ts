/// <reference types="cypress" />

describe('Authentication E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should allow user to login', () => {
    cy.get('[data-testid="login-button"]').click();
    
    cy.url().should('include', '/login');
    
    cy.get('h1').should('contain', 'Article Manager');
    cy.get('button').contains('Sign In').should('have.class', 'bg-white');
    
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    
    cy.get('[data-testid="login-submit"]').click();
    
    cy.url().should('include', '/articles');
    
    cy.get('[data-testid="user-name"]').should('contain', 'test');
  });

  it('should allow user to register', () => {

    cy.get('[data-testid="login-button"]').click();
    
    cy.get('button').contains('Sign Up').click();
    
    cy.get('button').contains('Sign Up').should('have.class', 'bg-white');
    
    cy.get('[data-testid="name-input"]').type('Test User');
    cy.get('[data-testid="email-input"]').type('newuser@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    
    cy.get('[data-testid="register-submit"]').click();
    
    cy.url().should('include', '/articles');
    
    cy.get('[data-testid="user-name"]').should('contain', 'Test User');
  });

  it('should protect create article route', () => {
    cy.visit('/articles/create');
    
    cy.get('h1').should('contain', '401');
    cy.get('h2').should('contain', 'Access Denied');
    cy.contains('Sign In').should('be.visible');
  });

  it('should allow authenticated user to create article', () => {
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-submit"]').click();
    
    cy.get('[data-testid="create-article-link"]').click();
    
    cy.url().should('include', '/articles/create');
    cy.get('h1').should('contain', 'Create New Article');
  });

  it('should allow user to logout', () => {
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-submit"]').click();
    
    cy.get('[data-testid="logout-button"]').click();
    
    cy.url().should('include', '/articles');
    
    cy.get('[data-testid="login-button"]').should('be.visible');
  });

  it('should handle login errors', () => {
    cy.get('[data-testid="login-button"]').click();
    
    cy.get('[data-testid="email-input"]').clear();
    cy.get('[data-testid="password-input"]').clear();
    
    cy.get('[data-testid="login-submit"]').click();
    
    cy.url().should('include', '/login');
  });
});
