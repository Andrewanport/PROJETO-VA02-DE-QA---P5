# language: pt

Funcionalidade: Busca de Servidores Públicos
  Como cidadão
  Quero buscar informações sobre servidores públicos federais
  Para exercer o controle social sobre os gastos públicos

  Cenário: Buscar servidor com nome válido
    Dado que o usuário está na página de busca de servidores
    Quando o usuário digita "JOSE" no campo de busca de servidores
    E o usuário submete a busca de servidores
    Então a lista de servidores deve ser exibida

  Cenário: Buscar servidor com nome inexistente
    Dado que o usuário está na página de busca de servidores
    Quando o usuário digita "XYZABCDEF123" no campo de busca de servidores
    E o usuário submete a busca de servidores
    Então uma mensagem indicando nenhum resultado deve ser exibida

  Cenário: Página de servidores carrega corretamente
    Dado que o usuário está na página de busca de servidores
    Então o formulário de busca de servidores deve estar visível

  Esquema do Cenário: Buscar servidores por diferentes nomes
    Dado que o usuário está na página de busca de servidores
    Quando o usuário digita "<nome>" no campo de busca de servidores
    E o usuário submete a busca de servidores
    Então a página de resultados deve ser carregada

    Exemplos:
      | nome   |
      | MARIA  |
      | CARLOS |
      | ANA    |
