# Banco Web Tests

Este projeto tem como objetivo demonstrar, para os alunos da Mentoria 2.0, como automatizar testes de interface web com Cypress e JavaScript, utilizando boas práticas de organização com custom commands e geração de relatórios.

## Objetivo do projeto

O repositório de testes automatizados foi criado para validar cenários de login e transferência em uma aplicação bancária web, mostrando como estruturar automações com:

- Cypress para execução de testes end-to-end
- JavaScript para escrita dos cenários
- Custom commands para reutilização de passos
- Cypress Mochawesome Reporter para geração de relatórios em HTML

## Componentes do projeto

### Estrutura principal

- package.json: centraliza as dependências e os scripts de execução
- cypress.config.js: configura o Cypress, a URL base e o reporter de relatórios
- cypress/e2e: contém os cenários de teste
- cypress/support/commands: armazena os custom commands organizados por contexto
- cypress/fixtures: arquivos com dados de teste, como credenciais
- cypress/reports: diretório onde os relatórios HTML são gerados

### Testes automatizados

Os testes atuais cobrem:

- Login com credenciais válidas
- Login com credenciais inválidas
- Transferência com dados válidos
- Bloqueio de transferência acima de R$ 5.000,00 sem token

## Pré-requisitos

Para executar os testes, é necessário que os projetos abaixo estejam disponíveis e rodando localmente:

- API: https://github.com/juliodelimas/banco-api
- Aplicação web: https://github.com/juliodelimas/banco-web

Além disso, a aplicação web deve estar acessível em:

- http://localhost:4000

## Instalação

1. Clone este repositório:

```bash
git clone <url-do-repositorio>
cd banco-web-tests
```

2. Instale as dependências:

```bash
npm install
```

## Execução dos testes

### Executar todos os testes headless

```bash
npm test
```

### Executar os testes em modo headless com outra URL

```bash
npm run test-prod
```

### Executar os testes em modo headed (com interface visual)

```bash
npm run cy:headed
```

### Abrir o Cypress Test Runner

```bash
npm run cy:open
```

## Relatórios

Os relatórios são gerados automaticamente com Cypress Mochawesome Reporter e ficam salvos em:

- cypress/reports/html/index.html

## Documentação dos testes

### Cenário: Login

Arquivo: cypress/e2e/login.cy.js

Cenários cobertos:
- Login com dados válidos
- Login com dados inválidos

### Cenário: Transferências

Arquivo: cypress/e2e/transferencia.cy.js

Cenários cobertos:
- Transferência válida
- Bloqueio de transferência acima de R$ 5.000,00 sem token

## Custom commands

Os custom commands foram organizados em arquivos separados para melhorar a manutenção e a legibilidade do código.

### common.js

Contém comandos reutilizáveis para validações de interface, como:

- verificarMensagemNoToast
- selecionarOpcaoCombobox

### login.js

Contém comandos específicos para autenticação, como:

- fazerLoginComCredenciaisValidas
- fazerLoginComCredenciaisInvalidas

### transferencias.js

Contém comandos específicos para o fluxo de transferência, como:

- realizarTransferencia

## Observações

Este projeto é uma base prática para ensinar automação de testes com Cypress, destacando a importância de:

- organização do código
- reutilização de comandos
- manutenção de cenários
- geração de evidências para validação de funcionalidades
