describe("template spec", () => {
  it("Criar usuário", () => {
    cy.criarUsuario();
  });
  it("Autorizar usuário", () => {
    cy.autorizarUsuário();
  });

  it("Validar autorização usuário", () => {
    cy.validarAutorização();
  });
  it("Listar livros", () => {
    cy.listBooks();
  });
});
it("Adicionar livros", () => {
  cy.addBooks();
});
