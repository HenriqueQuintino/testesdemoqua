import { getdataBody } from "./function";
import { getPayload } from "./function";

Cypress.Commands.add("criarUsuario", () => {
  getdataBody().then((dataBody) => {
    const urlBase = `${Cypress.env("urlBase")}Account/v1/User`;

    const user = dataBody.bodyUsuario;

    getPayload("POST", urlBase, user).then((response) => {
      expect(response.status).to.eq(201);

      Cypress.env("user", response.body.userID);
    });
  });
});
Cypress.Commands.add("autorizarUsuário", () => {
  getdataBody().then((dataBody) => {
    const urlBaseToken = `${Cypress.env("urlBase")}Account/v1/GenerateToken`;
    const user = dataBody.bodyUsuario;
    getPayload("POST", urlBaseToken, user).then((response) => {
      expect(response.status).to.eq(200);
      //const token = response.body.token;
      //cy.wrap(token).as("accessToken");
    });
  });
});
Cypress.Commands.add("validarAutorização", () => {
  getdataBody().then((dataBody) => {
    const urlBaseAuthorization = `${Cypress.env("urlBase")}Account/v1/Authorized`;
    const user = dataBody.bodyUsuario;
    getPayload("POST", urlBaseAuthorization, user).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.true;
    });
  });
});
Cypress.Commands.add("listBooks", () => {
  const urlBasebooks = `${Cypress.env("urlBase")}/BookStore/v1/Books`;
  getPayload("GET", urlBasebooks).then((response) => {
    expect(response.status).to.eq(200);
  });
});

Cypress.Commands.add("addBooks", () => {
  const id = Cypress.env("user");
  const urlBasebooksId = `${Cypress.env("urlBase")}/BookStore/v1/Books/${id}`;

  getdataBody().then((dataBody) => {
    const payloadBooks = {
      ...dataBody.bodybooks,
      userId: id,
    };

    getPayload("POST", urlBasebooksId, payloadBooks).then((response) => {
      expect(response.status).to.eq(401);
      cy.log(response.body);
    });
  });
});
Cypress.Commands.add("listBooks", () => {
  const id = Cypress.env("user");
  const urlBaselistId = `${Cypress.env("urlBase")}/Account/v1/User/${id}`;

  getPayload("GET", urlBaselistId).then((response) => {
    expect(response.status).to.eq(401);
    cy.log(response.body);
  });
});
