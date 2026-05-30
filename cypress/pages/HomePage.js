class HomePage {
  visit() {
    cy.visit('/')
  }

  get titulo() {
    return cy.title()
  }

  get menuPrincipal() {
    return cy.get('nav, [role="navigation"], .menu, header')
  }

  get linkServidores() {
    return cy.contains('a', /servidores/i)
  }

  get linkLicitacoes() {
    return cy.contains('a', /licita/i)
  }

  navegarParaServidores() {
    cy.visit('/servidores/consulta')
  }

  navegarParaLicitacoes() {
    cy.visit('/licitacoes/consulta')
  }
}

export default new HomePage()
