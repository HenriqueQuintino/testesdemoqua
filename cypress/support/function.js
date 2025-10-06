export function getPayload(method, url, body, contentType) {
  const headers = {
    accept: "application/json",
    "Content-Type": "application/json",
  };

  return cy.request({
    method,
    url,
    headers,
    body,
    contentType,
    failOnStatusCode: true,
  });
}

export function getdataBody(dataBody = "body") {
  return cy.fixture(dataBody);
}
