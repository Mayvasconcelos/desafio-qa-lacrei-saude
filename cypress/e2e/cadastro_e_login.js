import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const gerarEmailDinamico = () => {
  const timestamp = Date.now();
  return `qa.teste.${timestamp}@exemplo.com`;
};

Given("que acesso a página inicial da plataforma Lacrei Saúde", () => {
  cy.visit("/");
});

When("navego para a tela de criação de conta", () => {
  cy.contains(/criar conta|cadastr/i).first().click({ force: true });
});

When("preencho os dados obrigatórios de cadastro com um e-mail válido dinâmico", () => {
  const emailDinamico = gerarEmailDinamico();

  cy.env(["USER_PASSWORD"]).then(({ USER_PASSWORD }) => {
    const senhaTeste = USER_PASSWORD || "Desafio@2026";

    cy.get('input[name*="first"], input[placeholder*="Nome"]').first().type("Maria");
    cy.get('input[name*="last"], input[placeholder*="Sobrenome"]').first().type("Silva Teste");
    cy.get('input[type="email"]').first().type(emailDinamico);
    cy.get('input[type="email"]').eq(1).type(emailDinamico);
    cy.get('input[type="password"]').first().type(senhaTeste);
    cy.get('input[type="password"]').eq(1).type(senhaTeste);
  });
});

When("aceito os termos de uso e política de privacidade", () => {
  cy.get('input[type="checkbox"]').check({ force: true });
});

When("submeto o formulário de cadastro", () => {
  cy.get('button[type="submit"]').first().click();
});

Then("devo visualizar a confirmação de envio do código de verificação ou criação de conta", () => {
  cy.url().should("not.eq", `${Cypress.config("baseUrl")}/`);
  cy.contains(/código|verificação|quase lá|bem-vind/i).should("be.visible");
});

Given("que estou autenticada na plataforma com minhas credenciais de teste", () => {
  cy.env(["USER_EMAIL", "USER_PASSWORD"]).then(({ USER_EMAIL, USER_PASSWORD }) => {
    cy.session(
      ["sessao-paciente-lacrei", USER_EMAIL],
      () => {
        cy.visit("/");
        cy.get('input[type="email"]').first().type(USER_EMAIL);
        cy.get('input[type="password"]').first().type(USER_PASSWORD, { log: false });
        cy.get('button[type="submit"]').first().click();
        cy.url().should("not.include", "/login");
      },
      {
        cacheAcrossSpecs: true,
      }
    );
  });
});

When("acesso a área logada da pessoa paciente", () => {
  cy.visit("/");
});

Then("devo visualizar o painel principal sem precisar refazer o login", () => {
  cy.get("body").should("be.visible");
  cy.url().should("include", "lacreisaude");
});
