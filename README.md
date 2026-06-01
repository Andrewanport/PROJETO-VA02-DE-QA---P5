# Projeto VA02 — Automação BDD com Cypress + Cucumber + Gherkin

Projeto acadêmico de QA (Qualidade de Software) que automatiza testes E2E no **Portal da Transparência do Governo Federal** utilizando a abordagem BDD.

## Breve Apresentação: https://youtu.be/ayhhtZDJ2D0
---

## Tecnologias

| Ferramenta                              | Versão |
| --------------------------------------- | ------ |
| Node.js                                 | 18+    |
| Cypress                                 | 13.x   |
| @badeball/cypress-cucumber-preprocessor | 20.x   |
| @bahmutov/cypress-esbuild-preprocessor  | 2.x    |

---

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── features/          # Cenários em Gherkin (.feature)
│   │   ├── navegacao.feature
│   │   ├── buscaServidores.feature
│   │   └── buscaLicitacoes.feature
│   └── steps/             # Implementação dos passos
│       ├── navegacaoSteps.js
│       ├── buscaServidoresSteps.js
│       └── buscaLicitacoesSteps.js
├── pages/                 # Page Objects
│   ├── HomePage.js
│   ├── BuscaServidoresPage.js
│   └── BuscaLicitacoesPage.js
├── fixtures/              # Dados de teste
│   ├── servidores.json
│   └── licitacoes.json
└── support/
    ├── commands.js
    └── e2e.js
```

---

## Como Rodar

**1. Instalar dependências**

```bash
npm install
```

**2. Abrir interface gráfica do Cypress**

```bash
npx cypress open
```

> Selecione **E2E Testing** → **Electron** → clique na feature desejada.

**3. Rodar todos os testes via terminal (headless)**

```bash
npx cypress run --spec "cypress/e2e/features/**/*.feature"
```

---

## Cenários de Teste

### navegacao.feature

- Acessar a página inicial do portal
- Navegar para a seção de Servidores
- Navegar para a seção de Licitações

### buscaServidores.feature

- Buscar servidor com nome válido
- Buscar servidor com nome inexistente
- Página de servidores carrega corretamente
- Esquema do Cenário: buscar por diferentes nomes (MARIA, CARLOS, ANA)

### buscaLicitacoes.feature

- Acessar a página de licitações
- Página de licitações carrega com título correto
- Buscar licitações por palavra-chave
- Visualizar detalhes de uma licitação

---

## Evidências de Execução

### navegacao — 3/3 passando

![alt text](img/navegacao.png)

---

### buscaServidores — 4/4 passando

![alt text](img/buscaServidores.png)

---

### buscaLicitacoes — 4/4 passando

![alt text](img/buscaLicitacoes.png)

---

## Site Testado

**Portal da Transparência do Governo Federal**
`https://portaldatransparencia.gov.br`
