describe("Login Form - Cypress E2E Tests", () => {

  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("should allow a user to login", () => {
    cy.get('[data-cy="input-email"]').type("emre@wit.com.tr");
    cy.get('[data-cy="input-password"]').type("12345678A");
    cy.get('[data-cy="input-terms"]').check();

    cy.get('[data-cy="btn-login"]').should("not.be.disabled").click();

    cy.url().should("include", "/success");
    cy.get('[data-cy="success-title"]').should("be.visible");
  });

  it("should show validation errors and keep button disabled in invalid cases", () => {
    // CASE 1: email yanlış
    cy.get('[data-cy="input-email"]').type("emre@wit").blur();
    cy.get('[data-cy="input-password"]').type("12345678A").blur();
    cy.get('[data-cy="input-terms"]').check();

    cy.get('[data-cy="error"]').should("have.length", 1);
    cy.contains("Geçerli bir email giriniz.").should("be.visible");
    cy.get('[data-cy="btn-login"]').should("be.disabled");

    // CASE 2: email + password yanlış
    cy.reload();
    cy.get('[data-cy="input-email"]').type("emre@wit").blur();
    cy.get('[data-cy="input-password"]').type("1234").blur();
    cy.get('[data-cy="input-terms"]').check();

    cy.get('[data-cy="error"]').should("have.length", 2);
    cy.contains(
      "Şifre 8-12 karakter olmalı, en az 1 büyük harf ve 1 rakam içermelidir."
    ).should("be.visible");
    cy.get('[data-cy="btn-login"]').should("be.disabled");

    // CASE 3: terms yok
    cy.reload();
    cy.get('[data-cy="input-email"]').type("emre@wit.com.tr");
    cy.get('[data-cy="input-password"]').type("12345678A");
    cy.get('[data-cy="btn-login"]').should("be.disabled");
  });
});
