import "cypress-file-upload";
import "@4tw/cypress-drag-drop";

const urlDemoqua = Cypress.env("urlBase");

Cypress.Commands.add("formularios", () => {
  cy.fixture("testesCypress.txt").then((conteudo) => {

    cy.visit(urlDemoqua);
    cy.get(".card.mt-4.top-card").contains("Forms").click();
    cy.get(".element-list.collapse.show").contains("Practice Form").click();
    cy.wait(30000);
    cy.get('div.col-md-4.col-sm-6 input[placeholder="First Name"]')
      .click()
      .type("nome");
    cy.get("#lastName").click().type("Sobrenome");
    cy.get("#userEmail").click().type("email.testes@gmail.com");
    cy.get(".custom-control.custom-radio.custom-control-inline")
      .contains("Male")
      .click();
    cy.get("#userNumber").click().type("2299999999");
    cy.get(".subjects-auto-complete__value-container").click().type("Testes");
    cy.get(
      "#hobbiesWrapper > .col-md-9 > :nth-child(3) > .custom-control-label",
    ).click();
    cy.get("#uploadPicture").attachFile("testesCypress.txt");
    cy.get("#currentAddress").click().type("Rio de Janeiro, rua 34");
    cy.get(
      ".css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer",
    )
      .first()
      .click();
    cy.get("#state").click();
    cy.get(".css-26l3qy-menu div").first().click();
    cy.get("#city").click();
    cy.get(".css-26l3qy-menu .css-yt9ioa-option").first().click();
    cy.get("#submit").click();
    cy.get(".modal-header").contains("Thanks for submitting the form");
    cy.get("#closeLargeModal").click();
  });
});

Cypress.on("uncaught:exception", (err, runnable) => {
  return false;
});

Cypress.Commands.add("alerts", () => {
  cy.visit(urlDemoqua);
  cy.get(".card.mt-4.top-card").contains("Alerts, Frame & Windows").click();
  cy.get(".element-list.collapse.show").contains("Browser Windows").click();
  cy.get("#windowButton").click();
  cy.wait(30000);
  cy.window().then((win) => {
    cy.stub(win, "open")
      .as("windowOpen")
      .callsFake((url) => {
        cy.visit(url);
        cy.get("#sampleHeading")
          .contains("This is a sample page")
          .should("be.visible");
      });
  });
});

Cypress.Commands.add("elements", () => {
  cy.visit(urlDemoqua);
  cy.get(".card.mt-4.top-card").contains("Elements").click();
  cy.get(".element-list.collapse.show").contains("Web Tables").click();
  cy.get("#addNewRecordButton").click();
  cy.wait(30000);
  cy.get("#firstName-wrapper").click().type("Eduardo");
  cy.get("#lastName-wrapper").click().type("junior");
  cy.get("#userEmail-wrapper").click().type("email@email.com.br");
  cy.get("#age").type("30");
  cy.get("#salary-wrapper").type("9000");
  cy.get("#department-wrapper").click().type("TI");
  cy.get("#submit").click();
  cy.wait(30000);
  cy.get(".rt-tbody .rt-tr-group")
    .contains("Eduardo")
    .parents(".rt-tr-group")
    .within(() => {
      cy.get("#edit-record-4").click(); // ícone de lápis
    });
  cy.get("#age").clear().type("40");
  cy.get("#submit").click();
  cy.get(".rt-tbody .rt-tr-group")
    .contains("Kierra")
    .parents(".rt-tr-group")
    .within(() => {
      cy.get('[title="Delete"]').click();
    });
});
Cypress.Commands.add("widgets", () => {
  cy.visit(urlDemoqua);
  cy.get(".card.mt-4.top-card").contains("Widgets").click();
  cy.get(".element-list.collapse.show").contains("Progress Bar").click();
  cy.get("#startStopButton").click();
});
Cypress.Commands.add("interactions", () => {
  cy.visit(urlDemoqua);
  cy.get(".card.mt-4.top-card").contains("Interactions").click();
  cy.get(".element-list.collapse.show").contains("Sortable").click();
  cy.get("#demo-tabpane-list").should("be.visible");

  const ordemCorreta = ["One", "Two", "Three", "Four", "Five", "Six"];
  ordemCorreta.forEach((item, index) => {
    cy.get(".vertical-list-container .list-group-item")
      .contains(item)
      .then((el) => {
        cy.get(".vertical-list-container .list-group-item")
          .eq(index)
          .then((target) => {
            if (!el.is(target)) {
              cy.wrap(el).drag(target);
            }
          });
      });
  });
  cy.get(".vertical-list-container .list-group-item").then((items) => {
    const textos = [...items].map((el) => el.textContent.trim());
    expect(textos).to.deep.equal(ordemCorreta);
  });
});
