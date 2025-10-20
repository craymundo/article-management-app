/// <reference types="cypress" />

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

interface Article {
  title: string;
  author: string;
  excerpt: string;
  categoryId: string;
}

// eslint-disable-next-line @typescript-eslint/no-namespace
declare namespace Cypress {
  interface Chainable {
    login(email: string, password: string): Chainable<Element>;
    createArticle(article: Article): Chainable<Element>;
  }
}

Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="password-input"]').type(password);
  cy.get('[data-testid="login-submit"]').click();
  
  // Wait for login to complete and redirect
  cy.url().should('not.include', '/login');
  cy.url().should('include', '/articles');
});

Cypress.Commands.add('createArticle', (article: Article) => {
  cy.visit('/articles/create');
  cy.get('[data-testid="title-input"]').type(article.title);
  cy.get('[data-testid="author-input"]').type(article.author);
  cy.get('[data-testid="excerpt-input"]').type(article.excerpt);
  cy.get('[data-testid="category-select"]').select(article.categoryId);
  cy.get('[data-testid="submit-button"]').click();
});
