import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import BuscaServidoresPage from '../../pages/BuscaServidoresPage'

Given('que o usuário está na página de busca de servidores', () => {
  BuscaServidoresPage.visit()
})

When('o usuário digita {string} no campo de busca de servidores', (nome) => {
  BuscaServidoresPage.campoBusca.clear({ force: true }).type(nome, { force: true })
})

When('o usuário submete a busca de servidores', () => {
  BuscaServidoresPage.submeter()
})

Then('a lista de servidores deve ser exibida', () => {
  cy.get('body').should('not.contain.text', 'Erro')
  BuscaServidoresPage.listaResultados.should('have.length.greaterThan', 0)
})

Then('uma mensagem indicando nenhum resultado deve ser exibida', () => {
  cy.get('body').should(($body) => {
    const texto = $body.text().toLowerCase()
    expect(
      texto.includes('nenhum') ||
      texto.includes('não encontrado') ||
      texto.includes('sem resultado') ||
      texto.includes('0 resultado') ||
      texto.includes('nao encontrado')
    ).to.be.true
  })
})

Then('o formulário de busca de servidores deve estar visível', () => {
  cy.get('form').should('exist')
  cy.get('input').should('exist')
})

Then('a página de resultados deve ser carregada', () => {
  cy.get('body').should('be.visible')
  cy.url().should('include', 'servidor')
})
