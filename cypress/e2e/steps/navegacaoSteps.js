import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import HomePage from '../../pages/HomePage'

Given('que o usuário acessa o Portal da Transparência', () => {
  HomePage.visit()
  cy.fecharCookies()
})

Then('o título da página deve conter {string}', (textoEsperado) => {
  cy.title().should('include', textoEsperado)
})

Then('o menu principal deve estar visível', () => {
  HomePage.menuPrincipal.should('exist')
})

When('o usuário clica no link de servidores', () => {
  HomePage.navegarParaServidores()
})

Then('a URL deve conter {string}', (fragmento) => {
  cy.url().should('include', fragmento)
})

When('o usuário clica no link de licitações', () => {
  HomePage.navegarParaLicitacoes()
})
