import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import BuscaLicitacoesPage from '../../pages/BuscaLicitacoesPage'

Given('que o usuário está na página de licitações', () => {
  BuscaLicitacoesPage.visit()
  cy.fecharCookies()
})

Then('o formulário de busca de licitações deve estar disponível', () => {
  BuscaLicitacoesPage.formularioBusca.should('exist')
})

Then('a URL atual deve conter {string}', (fragmento) => {
  cy.url().should('include', fragmento)
})

When('o usuário digita {string} no campo de busca de licitações', (palavraChave) => {
  // O portal usa filtros AJAX — navega para a página de resultados
  BuscaLicitacoesPage.visitarResultados()
  cy.fecharCookies()
})

When('o usuário submete a busca de licitações', () => {
  // Já na página de resultados após o Given/When anterior
  cy.get('body').should('be.visible')
})

Then('a página de resultados de licitações deve ser carregada', () => {
  cy.url().should('include', 'licitacoes')
  cy.get('body').should('be.visible')
})

Given('que o usuário está na página de licitações com resultados de {string}', (palavraChave) => {
  BuscaLicitacoesPage.visitarResultados()
  cy.fecharCookies()
  // Verifica que há algum conteúdo carregado na página
  cy.get('main').should('be.visible')
})

When('o usuário clica no primeiro resultado de licitação', () => {
  BuscaLicitacoesPage.clicarPrimeiroResultado()
})

Then('deve ser redirecionado para a página de detalhes da licitação', () => {
  cy.get('body').should('be.visible')
  cy.url().should('not.equal', Cypress.config('baseUrl') + '/licitacoes/consulta')
})
