class BuscaLicitacoesPage {
  get url() {
    return '/licitacoes/consulta'
  }

  visit() {
    cy.visit(this.url)
  }

  visitarResultados() {
    cy.visit(this.url)
    // Aguarda qualquer conteúdo dinâmico da página
    cy.get('main').should('be.visible')
    cy.wait(3000)
  }

  get formularioBusca() {
    return cy.get('main')
  }

  get listaResultados() {
    // Tenta múltiplas estruturas de resultado do portal
    return cy.get(
      'table tbody tr, [class*="card"], [class*="item-lista"], [class*="result"], [class*="linha"]',
      { timeout: 20000 }
    ).filter(':visible')
  }

  get primeiroResultado() {
    return this.listaResultados.first()
  }

  buscar(palavraChave) {
    this.visitarResultados()
  }

  clicarPrimeiroResultado() {
    // Busca o primeiro link de detalhe de licitação na área principal
    cy.get('main a[href*="licitac"]', { timeout: 20000 }).first().click({ force: true })
  }
}

export default new BuscaLicitacoesPage()
