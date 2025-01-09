describe("LoginPage", () => {
    it("should display the login form", () => {
      cy.visit("/login");
  
      cy.get("input#email").should("be.visible");
      cy.get("input#password").should("be.visible");
      cy.get("button").contains("Se connecter").should("be.visible");
    });
  
    it("should show error message for empty fields", () => {
      cy.visit("/login");
  
      cy.get("button").contains("Se connecter").click();
      cy.get(".errorMessage").should("contain", "Veuillez remplir tous les champs.");
    });
  
    it("should show error message for short password", () => {
      cy.visit("/login");
  
      cy.get("input#email").type("test@example.com");
      cy.get("input#password").type("123");
      cy.get("button").contains("Se connecter").click();
  
      cy.get(".errorMessage").should("contain", "Le mot de passe doit contenir au moins 6 caractères.");
    });
  
    it("should successfully log in the user", () => {
      cy.visit("/login");
  
      cy.get("input#email").type("test@example.com");
      cy.get("input#password").type("password123");
      cy.get("button").contains("Se connecter").click();
  
      // Assume redirection after login
      cy.url().should("eq", "http://localhost:3000/home");
      cy.get(".toast").should("contain", "Vous êtes connecté.");
    });
  
    it("should redirect to the registration page when clicking the 'S'inscrire ici' link", () => {
      cy.visit("/login");
  
      cy.get("a").contains("S'inscrire ici").click();
      cy.url().should("eq", "http://localhost:3000/register");
    });
  });
  