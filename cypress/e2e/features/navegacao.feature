# language: pt

Funcionalidade: Navegação no Portal da Transparência
  Como cidadão
  Quero navegar pelo Portal da Transparência
  Para acessar informações públicas do governo federal

  Cenário: Acessar a página inicial do portal
    Dado que o usuário acessa o Portal da Transparência
    Então o título da página deve conter "Transparência"
    E o menu principal deve estar visível

  Cenário: Navegar para a seção de Servidores
    Dado que o usuário acessa o Portal da Transparência
    Quando o usuário clica no link de servidores
    Então a URL deve conter "servidores"

  Cenário: Navegar para a seção de Licitações
    Dado que o usuário acessa o Portal da Transparência
    Quando o usuário clica no link de licitações
    Então a URL deve conter "licita"
