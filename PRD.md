# PRD — Projeto de Automação BDD: Cypress + Cucumber + Gherkin

**Versão:** 1.0  
**Data:** 2026-05-30  
**Disciplina:** Qualidade de Software (QA)  
**Tipo:** Projeto Acadêmico — VA02  

---

## 1. Visão Geral

Este projeto consiste na automação de testes end-to-end (E2E) sobre o **Portal da Transparência do Governo Federal** (`transparencia.gov.br`), utilizando a abordagem **BDD (Behavior-Driven Development)** com as ferramentas **Cypress**, **Cucumber** e **Gherkin**.

O objetivo central é garantir que funcionalidades críticas do portal se comportem conforme o esperado, expressando cada cenário de teste em linguagem natural estruturada (Gherkin), permitindo que tanto técnicos quanto não-técnicos compreendam os testes.

---

## 2. Objetivo do Projeto

| Item | Descrição |
|------|-----------|
| **O quê** | Automatizar testes E2E em um portal público governamental |
| **Por quê** | Demonstrar domínio de BDD + Cypress em contexto real |
| **Como** | Cenários Gherkin → Steps Cypress → Assertions sobre o site |
| **Para quem** | Avaliação acadêmica da disciplina de QA |

---

## 3. Site Alvo

**Portal da Transparência do Governo Federal**  
URL base: `https://portaldatransparencia.gov.br`

### Justificativa da escolha

- Site público, sem necessidade de autenticação para consultas
- Funcionalidades estáveis e bem definidas (busca, filtros, resultados)
- Dados reais e verificáveis (servidores, licitações, gastos)
- Estrutura HTML acessível para seleção de elementos
- Representativo de sistemas governamentais reais usados por cidadãos

---

## 4. Escopo

### 4.1 Funcionalidades cobertas (in scope)

| # | Funcionalidade | Descrição |
|---|---------------|-----------|
| F01 | Busca de Servidores | Pesquisar por nome de servidor público federal |
| F02 | Busca de Licitações | Consultar licitações por órgão ou palavra-chave |
| F03 | Navegação Principal | Validar links e menus do portal |
| F04 | Filtros de Resultado | Aplicar e validar filtros em listagens |
| F05 | Responsividade de Erros | Comportamento com buscas sem resultado |

### 4.2 Fora do escopo (out of scope)

- Testes de performance/carga
- Testes de acessibilidade (WCAG)
- Autenticação / área logada
- APIs internas do portal
- Testes em mobile (apenas desktop)

---

## 5. Estrutura do Projeto

```
PROJETO-VA02-DE-QA---P5/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── navegacao.feature
│   │   │   ├── buscaServidores.feature
│   │   │   └── buscaLicitacoes.feature
│   │   └── steps/
│   │       ├── navegacaoSteps.js
│   │       ├── buscaServidoresSteps.js
│   │       └── buscaLicitacoesSteps.js
│   ├── fixtures/
│   │   ├── servidores.json
│   │   └── licitacoes.json
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── BuscaServidoresPage.js
│   │   └── BuscaLicitacoesPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── PRD.md
```

---

## 6. Cenários de Teste (Gherkin)

### 6.1 Feature: Navegação Principal (`navegacao.feature`)

```gherkin
# language: pt

Funcionalidade: Navegação no Portal da Transparência
  Como cidadão
  Quero navegar pelo Portal da Transparência
  Para acessar informações públicas do governo federal

  Cenário: Acessar a página inicial do portal
    Dado que o usuário acessa o Portal da Transparência
    Então o título da página deve conter "Portal da Transparência"
    E o menu principal deve estar visível

  Cenário: Navegar para a seção de Servidores
    Dado que o usuário acessa o Portal da Transparência
    Quando o usuário clica no menu "Servidores"
    Então a página de busca de servidores deve ser exibida

  Cenário: Navegar para a seção de Licitações
    Dado que o usuário acessa o Portal da Transparência
    Quando o usuário clica no menu "Licitações e Contratos"
    Então a página de licitações deve ser exibida
```

### 6.2 Feature: Busca de Servidores (`buscaServidores.feature`)

```gherkin
# language: pt

Funcionalidade: Busca de Servidores Públicos
  Como cidadão
  Quero buscar informações sobre servidores públicos federais
  Para exercer o controle social sobre os gastos públicos

  Cenário: Buscar servidor com nome válido
    Dado que o usuário está na página de busca de servidores
    Quando o usuário digita "JOSE" no campo de busca
    E o usuário clica no botão de pesquisar
    Então a lista de servidores deve ser exibida
    E os resultados devem conter servidores com nome "JOSE"

  Cenário: Buscar servidor com nome inexistente
    Dado que o usuário está na página de busca de servidores
    Quando o usuário digita "XYZABCDEF123" no campo de busca
    E o usuário clica no botão de pesquisar
    Então uma mensagem de nenhum resultado deve ser exibida

  Cenário: Tentar buscar sem preencher o campo
    Dado que o usuário está na página de busca de servidores
    Quando o usuário clica no botão de pesquisar sem preencher o campo
    Então o sistema deve indicar que o campo é obrigatório ou não deve exibir resultados

  Esquema do Cenário: Buscar servidores por diferentes órgãos
    Dado que o usuário está na página de busca de servidores
    Quando o usuário filtra pelo órgão "<orgao>"
    E o usuário clica no botão de pesquisar
    Então os resultados devem pertencer ao órgão "<orgao>"

    Exemplos:
      | orgao              |
      | Ministério da Saúde |
      | Ministério da Educação |
```

### 6.3 Feature: Busca de Licitações (`buscaLicitacoes.feature`)

```gherkin
# language: pt

Funcionalidade: Busca de Licitações e Contratos
  Como cidadão
  Quero consultar licitações públicas
  Para acompanhar os processos de compras do governo

  Cenário: Acessar a página de licitações
    Dado que o usuário está na página inicial do portal
    Quando o usuário navega para a seção de licitações
    Então a página de licitações deve carregar corretamente
    E o formulário de busca deve estar disponível

  Cenário: Buscar licitações por palavra-chave
    Dado que o usuário está na página de busca de licitações
    Quando o usuário digita "material de escritório" no campo de busca
    E o usuário submete a pesquisa
    Então os resultados de licitações devem ser exibidos

  Cenário: Aplicar filtro por ano
    Dado que o usuário está na página de busca de licitações com resultados
    Quando o usuário aplica o filtro de ano "2024"
    Então todos os resultados devem ser do ano "2024"

  Cenário: Visualizar detalhes de uma licitação
    Dado que o usuário está na página de resultados de licitações
    Quando o usuário clica no primeiro resultado da lista
    Então a página de detalhes da licitação deve ser exibida
    E as informações do processo devem estar visíveis
```

---

## 7. Padrão de Automação

### 7.1 Modelo Elemento → Ação → Resultado

Cada step de teste segue o padrão:

| Camada | Responsabilidade | Exemplo |
|--------|-----------------|---------|
| **Elemento** | Page Object localiza o elemento | `cy.get('[data-cy="search-input"]')` |
| **Ação** | Step executa a interação | `.type("JOSE")` |
| **Resultado** | Assertion valida o comportamento | `.should('be.visible')` |

### 7.2 Page Objects

Cada Page Object encapsula os seletores e ações de uma página:

```js
// cypress/pages/BuscaServidoresPage.js
class BuscaServidoresPage {
  get campoBusca()     { return cy.get('#nomeServidorBusca') }
  get botaoPesquisar() { return cy.get('[data-cy="btn-pesquisar"]') }
  get listaResultados(){ return cy.get('.resultado-servidor') }
  get msgSemResultado(){ return cy.get('.sem-resultado') }

  buscar(nome) {
    this.campoBusca.type(nome)
    this.botaoPesquisar.click()
  }
}
export default new BuscaServidoresPage()
```

### 7.3 Fixtures

Dados de teste são externalizados em JSON para desacoplar dados da lógica:

```json
// cypress/fixtures/servidores.json
{
  "nomeValido": "JOSE",
  "nomeInexistente": "XYZABCDEF123",
  "orgaoExemplo": "Ministério da Saúde"
}
```

---

## 8. Requisitos Técnicos

### 8.1 Stack

| Tecnologia | Versão mínima | Finalidade |
|-----------|--------------|-----------|
| Node.js | 18.x | Runtime JavaScript |
| Cypress | 13.x | Framework E2E |
| @badeball/cypress-cucumber-preprocessor | 20.x | Integração Cucumber |
| @bahmutov/cypress-esbuild-preprocessor | 2.x | Bundler para steps |
| Cucumber / Gherkin | — | Linguagem BDD |

### 8.2 Configuração do Cypress (`cypress.config.js`)

```js
const { defineConfig } = require('cypress')
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor')
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://portaldatransparencia.gov.br',
    specPattern: 'cypress/e2e/features/**/*.feature',
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config)
      on('file:preprocessor', createBundler({
        plugins: [createEsbuildPlugin(config)]
      }))
      return config
    }
  }
})
```

### 8.3 Scripts (`package.json`)

```json
"scripts": {
  "cy:open":    "cypress open",
  "cy:run":     "cypress run",
  "cy:run:e2e": "cypress run --spec 'cypress/e2e/features/**/*.feature'"
}
```

---

## 9. Critérios de Aceitação

| ID | Critério | Prioridade |
|----|---------|-----------|
| CA01 | Todos os arquivos `.feature` escritos em Gherkin válido | Alta |
| CA02 | Todos os steps implementados sem erro de "undefined step" | Alta |
| CA03 | Mínimo de 3 features com 2+ cenários cada | Alta |
| CA04 | Page Objects utilizados para pelo menos 2 páginas | Média |
| CA05 | Fixtures utilizadas em pelo menos 1 feature | Média |
| CA06 | Todos os testes executam sem erro de configuração | Alta |
| CA07 | Pelo menos 1 cenário com `Esquema do Cenário` (Examples) | Média |
| CA08 | Projeto executa com `npx cypress open` sem configuração adicional | Alta |

---

## 10. Estratégia de Execução

### 10.1 Fluxo de desenvolvimento

```
1. Escrever .feature (Gherkin)
      ↓
2. Criar Page Object da página
      ↓
3. Implementar Steps (.js)
      ↓
4. Adicionar Fixtures se necessário
      ↓
5. Executar e validar
      ↓
6. Refatorar se necessário
```

### 10.2 Comandos de execução

```bash
# Instalar dependências
npm install

# Abrir Cypress em modo interativo
npx cypress open

# Executar todos os testes em modo headless
npx cypress run

# Executar apenas as features E2E
npx cypress run --spec "cypress/e2e/features/**/*.feature"
```

---

## 11. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|-----------|
| Mudança no HTML do site-alvo quebrando seletores | Média | Alto | Usar atributos estáveis (`id`, `name`); documentar seletores usados |
| Instabilidade de rede durante testes | Baixa | Médio | Usar `cy.intercept()` para stubbar respostas críticas |
| Site fora do ar durante avaliação | Baixa | Alto | Ter prints/videos dos testes como evidência |
| Incompatibilidade de versões do Cucumber | Média | Alto | Fixar versões exatas no `package.json` |

---

## 12. Entregáveis

| Entregável | Descrição |
|-----------|-----------|
| `package.json` | Projeto Node com todas as dependências |
| `cypress.config.js` | Configuração do Cypress + Cucumber |
| `cypress/e2e/features/*.feature` | Mínimo 3 arquivos de features em Gherkin |
| `cypress/e2e/steps/*.js` | Implementação dos steps de cada feature |
| `cypress/pages/*.js` | Page Objects das páginas testadas |
| `cypress/fixtures/*.json` | Dados de teste externalizados |
| `cypress/support/commands.js` | Comandos Cypress customizados (se houver) |
| Evidências de execução | Screenshots ou vídeo dos testes passando |

---

## 13. Referências

- [Cypress Docs — Install](https://docs.cypress.io/app/get-started/install-cypress)
- [cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
- [Portal da Transparência](https://portaldatransparencia.gov.br)
- [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/)
- [Page Object Pattern — Cypress](https://docs.cypress.io/guides/references/best-practices#Organizing-Tests-Logging-In-Controlling-State)
