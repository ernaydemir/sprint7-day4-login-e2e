describe('Login Form E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should allow a user to login', () => {
    cy.get('[data-cy="form-submit"]').should('be.disabled');
    cy.get('[data-cy="form-email"]').type('user@example.com');
    cy.get('[data-cy="form-password"]').type('StrongPass1!');
    cy.get('[data-cy="form-terms"]').check();
    cy.get('[role="alert"]').should('not.exist');
    cy.get('[data-cy="form-submit"]').should('be.enabled').click();
    cy.location('pathname').should('eq', '/success');
    cy.get('[data-cy="success-page"]').should('be.visible');
    cy.contains('You have successfully signed in.').should('be.visible');
  });

  it('should display validation errors and keep the submit button disabled', () => {
    cy.get('[data-cy="form-email"]').type('invalid-email');
    cy.get('[role="alert"]').should('have.length', 1);
    cy.get('[data-cy="email-error"]').should('be.visible')
      .and('have.text', 'Please enter a valid email address.');
    cy.get('[data-cy="form-submit"]').should('be.disabled');

    cy.get('[data-cy="form-password"]').type('weak');
    cy.get('[role="alert"]').should('have.length', 2);
    cy.get('[data-cy="password-error"]').should('be.visible')
      .and('contain.text', 'Password must be at least 8 characters long');
    cy.get('[data-cy="form-submit"]').should('be.disabled');

    cy.get('[data-cy="form-email"]').clear().type('user@example.com');
    cy.get('[data-cy="form-password"]').clear().type('StrongPass1!');
    cy.get('[role="alert"]').should('not.exist');
    cy.get('[data-cy="form-terms"]').should('not.be.checked');
    cy.get('[data-cy="form-submit"]').should('be.disabled');
    cy.get('[data-cy="form-terms"]').check();
    cy.get('[data-cy="form-submit"]').should('be.enabled');
    cy.get('[data-cy="form-terms"]').uncheck();
    cy.get('[data-cy="form-submit"]').should('be.disabled');
  });
});
