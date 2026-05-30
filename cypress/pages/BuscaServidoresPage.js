class BuscaServidoresPage {
  get url() {
    return '/servidores/consulta'
  }

  visit() {
    cy.visit(this.url)
    cy.fecharCookies()
  }

  get campoBusca() {
    return cy.get('#palavraChave, input[name="palavraChave"]').first()
  }

  get botaoPesquisar() {
    return cy.get('button[type="submit"]').not('#main-searchbox *').first()
  }

  get listaResultados() {
    return cy.get('table tbody tr')
  }

  get mensagemSemResultado() {
    return cy.get('body').contains(/nenhum resultado|não encontrado|sem resultado|0 resultado/i)
  }

  buscar(nome) {
    this.campoBusca.clear({ force: true }).type(nome + '{enter}', { force: true })
  }

  submeter() {
    this.campoBusca.type('{enter}', { force: true })
  }

  filtrarPorOrgao(orgao) {
    cy.get('select').first().select(orgao, { force: true })
  }
}

export default new BuscaServidoresPage()
