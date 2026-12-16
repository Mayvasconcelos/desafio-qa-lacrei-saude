# language: pt
Funcionalidade: Cadastro e Autenticação de Pessoa Paciente na Lacrei Saúde

  Cenário: Realizar cadastro completo com sucesso utilizando e-mail dinâmico
    Dado que acesso a página inicial da plataforma Lacrei Saúde
    Quando navego para a tela de criação de conta
    E preencho os dados obrigatórios de cadastro com um e-mail válido dinâmico
    E aceito os termos de uso e política de privacidade
    E submeto o formulário de cadastro
    Então devo visualizar a confirmação de envio do código de verificação ou criação de conta

  Cenário: Realizar login com sucesso utilizando sessão autenticada (cy.session)
    Dado que estou autenticada na plataforma com minhas credenciais de teste
    Quando acesso a área logada da pessoa paciente
    Então devo visualizar o painel principal sem precisar refazer o login
