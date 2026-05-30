# language: pt

Funcionalidade: Busca de Licitações e Contratos
  Como cidadão
  Quero consultar licitações públicas
  Para acompanhar os processos de compras do governo

  Cenário: Acessar a página de licitações
    Dado que o usuário está na página de licitações
    Então o formulário de busca de licitações deve estar disponível

  Cenário: Página de licitações carrega com título correto
    Dado que o usuário está na página de licitações
    Então a URL atual deve conter "licita"

  Cenário: Buscar licitações por palavra-chave
    Dado que o usuário está na página de licitações
    Quando o usuário digita "equipamento" no campo de busca de licitações
    E o usuário submete a busca de licitações
    Então a página de resultados de licitações deve ser carregada

  Cenário: Visualizar detalhes de uma licitação
    Dado que o usuário está na página de licitações com resultados de "informática"
    Quando o usuário clica no primeiro resultado de licitação
    Então deve ser redirecionado para a página de detalhes da licitação
