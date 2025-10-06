describe("template spec", () => {});
it("Validar formulários", () => {
  cy.formularios();
});
it("Validar alerts", () => {
  cy.alerts();
});

it("Validar elements", () => {
  cy.elements();
});

it("Validar parada antes de 25%, depois completar até 100% e resetar", () => {
  cy.widgets();
  function pararAoAtingir20() {
    cy.wait(100);
    cy.get("#progressBar")
      .invoke("text")
      .then((text) => {
        const valor = parseInt(text.trim());

        if (valor < 20) {
          pararAoAtingir20();
        } else {
          cy.get("#startStopButton").click();

          cy.get("#progressBar")
            .invoke("text")
            .then((final) => {
              const porcentagemFinal = parseInt(final.trim());
              expect(porcentagemFinal).to.be.lessThan(25);
            });

          cy.get("#startStopButton").click();

          esperarAte100();
        }
      });
  }

  function esperarAte100() {
    cy.wait(200);
    cy.get("#progressBar")
      .invoke("text")
      .then((text) => {
        const valor = parseInt(text.trim());

        if (valor < 100) {
          esperarAte100();
        } else {
          cy.get("#resetButton").click();
          cy.get("#progressBar").invoke("text").should("eq", "0%");
        }
      });
  }

  pararAoAtingir20();
});

it("Validar ordenação de lista", () => {
  cy.interactions();
});
