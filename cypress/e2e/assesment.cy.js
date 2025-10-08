
/// <reference types="cypress" />

describe('EIGHT25Media Website Automation Suite', () => {

  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.visit('https://www.eight25media.com/');
  })

  it('Home Page Test', () => {

    cy.title().should( 'contain', 'eight25');
  })

  it('Navigation Test', () => {

    cy.get('a.mega-menu-link', { timeout: 10000 }).should('be.visible').click();
    cy.url().should('include', '/work')
    cy.contains('Our Work', { matchCase: false }).should('be.visible');
  })

  it('Form Interaction', () => {

    cy.contains('a', 'Let’s talk').click({ force: true })
    cy.url().should('include', '/lets-talk')

cy.get('input[name="your-name"]').clear().type('Test User')
cy.get('input[name="your-email"]').clear().type('testuser@example.com')
cy.get('textarea[name="your-message"]').clear().type('This is a test message')

cy.get('input[name="your-name"]').should('have.value', 'Test User')
cy.get('input[name="your-email"]').should('have.value', 'testuser@example.com')
cy.get('textarea[name="your-message"]').should('have.value', 'This is a test message')
  })

  it('Responsiec check', () => {
    cy.viewport(375, 667);
    cy.get('button.navbar-toggler').should('be.visible');
  })

})
