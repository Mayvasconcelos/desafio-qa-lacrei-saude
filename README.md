# Desafio Técnico — Quality Assurance (QA) | Lacrei Saúde

Repositório contendo a automação de testes End-to-End (E2E) com **Cypress + Cucumber (BDD)** e pipeline de integração contínua (**GitHub Actions**) desenvolvida para o processo seletivo de voluntariado na **Lacrei Saúde**.

🔗 **Documentação Completa dos Testes Manuais, Evidências e Bugs (Notion):**  
[Acesse aqui o Plano de Testes e Evidências no Notion](https://grove-wall-0ff.notion.site/Desafio-T-cnico-QA-Lacrei-Sa-de-43615634197380a7bc3bde8c9e87aa27?source=copy_link)

---

## 🛠️ Tecnologias Utilizadas
* **Node.js** (`v26.x`)
* **Cypress** (`v16.x`)
* **Cucumber Preprocessor** (`@badeball/cypress-cucumber-preprocessor` + `esbuild`)
* **GitHub Actions** (CI/CD e armazenamento de artefatos)

---

## 📂 Estrutura do Projeto

```text
desafio-qa-lacrei-saude/
├── .github/
│   └── workflows/
│       └── cypress.yml              # Pipeline de CI/CD no GitHub Actions
├── cypress/
│   └── e2e/
│       ├── cadastro_e_login.feature # Cenários escritos em Gherkin (PT-BR)
│       └── cadastro_e_login.js      # Step definitions e encapsulamento com cy.session()
├── .gitignore                       # Proteção de arquivos sensíveis e pastas temporárias
├── cypress.config.js                # Configuração do Cypress e integrador Cucumber
├── cypress.env.example.json         # Modelo público de variáveis de ambiente (sem dados reais)
└── package.json                     # Dependências e scripts de execução
```

---

## 🚀 Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Mayvasconcelos/desafio-qa-lacrei-saude.git
   cd desafio-qa-lacrei-saude
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente locais:**
   * Copie o arquivo `cypress.env.example.json` e renomeie a cópia para `cypress.env.json`.
   * Preencha com credenciais fictícias válidas do ambiente de staging (`USER_EMAIL` e `USER_PASSWORD`). *(O arquivo `cypress.env.json` está listado no `.gitignore` e nunca é versionado).*

4. **Execute os testes:**
   * **Modo interativo (interface visual):**
     ```bash
     npm run cy:open
     ```
   * **Modo headless (terminal / CI):**
     ```bash
     npm run cy:run
     ```

---

## 📊 Resumo das Auditorias Técnicas (Detalhadas no Notion)

* **Testes Funcionais (Desktop & Mobile):** 12 cenários Gherkin executados (`CT01`–`CT09` e `CTM01`–`CTM03`), cobrindo cadastro, validações de obrigatoriedade, login, persistência de sessão e busca de profissionais.
* **Desempenho & Carga:** Auditorias Lighthouse (Mobile: `43` | Desktop: `64`), análise de Core Web Vitals (FCP, LCP, TBT, CLS), identificação de falha intermitente `HTTP 503` em API de busca e plano de teste de carga teórico com **k6** (30 VUs).
* **Acessibilidade:** Pontuação Lighthouse de **96/100** (acima da meta de 90), testes de navegação exclusiva por teclado (`Tab` / `Shift+Tab`) e leitura semântica com **NVDA**.
* **Responsividade:** Validação cruzada entre Desktop (`>1024px`) e Mobile (`390x844px`), verificando ausência de quebra de layout e áreas de toque adequadas.
* **Bugs & Melhorias:** 5 bugs catalogados (`BUG-01` a `BUG-05`) e 2 propostas de melhoria (`MELHORIA-01` e `MELHORIA-02`) com impacto, passos de reprodução e sugestões técnicas de correção.

---

## 🔒 Checklist de Segurança e Conformidade LGPD
* [x] **Dados Fictícios:** Todos os testes manuais e automatizados utilizam exclusivamente nomes e e-mails fictícios/dinâmicos (`qa.teste.<timestamp>@exemplo.com`).
* [x] **Proteção de Credenciais Locais:** O arquivo `cypress.env.json` está bloqueado no `.gitignore`, impedindo o vazamento de credenciais no histórico do Git.
* [x] **Template Público Seguro:** Disponibilizado apenas o arquivo `cypress.env.example.json` com valores ilustrativos (*placeholders*).
* [x] **GitHub Secrets no CI/CD:** Credenciais de execução na nuvem são injetadas de forma criptografada via `secrets.CYPRESS_USER_EMAIL` e `secrets.CYPRESS_USER_PASSWORD`.
* [x] **Ocultação em Logs:** Comandos sensíveis de senha utilizam `{ log: false }` para não expor senhas nos vídeos ou prints gerados.

---

## 🔄 Processo de Rollback (Reversão Segura no Git)
Caso uma alteração introduza falhas na suíte de testes ou no pipeline, o procedimento adotado para reversão segura sem perder o histórico de auditoria é:

1. **Identificar o commit problemático:**
   ```bash
   git log --oneline -n 5
   ```
2. **Reverter o commit criando um novo commit de desfazer (preservando a rastreabilidade):**
   ```bash
   git revert <hash-do-commit>
   ```
3. **Publicar a reversão e validar o pipeline:**
   ```bash
   git push origin main
   ```
   O GitHub Actions será acionado automaticamente para confirmar que a suíte voltou ao estado verde.

---

## 🤖 Uso de IA e Refatoração
Durante o desenvolvimento deste desafio, ferramentas de Inteligência Artificial foram utilizadas como apoio técnico para:
* Estruturação da configuração inicial integrando Cypress v16 ao `@badeball/cypress-cucumber-preprocessor` com `esbuild`.
* Refatoração da leitura de variáveis de ambiente de `Cypress.env()` para a API assíncrona `cy.env()` introduzida no Cypress 16.
* Revisão da padronização dos cenários Gherkin e boas práticas de encapsulamento de sessão com `cy.session()`.
* Apoio na estruturação e padronização textual dos cenários Gherkin, relatórios de bugs e sugestões de melhoria documentados no Notion.

Todos os seletores, fluxos de navegação, validações de regras de negócio e execuções foram testados e validados manualmente no ambiente de staging da Lacrei Saúde.
