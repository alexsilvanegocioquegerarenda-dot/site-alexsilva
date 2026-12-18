window.CONFIG = {
  marca: "O Código da Ceia",
  corFundo: "#3d0c11",
  corDestaque: "#d4af37",
  pixel: "",

  garantia: {
    nome: "Garantia Ceia Sem Erro",
    dias: 7,
    texto: "Se em 7 dias você achar que os cardápios e listas não ajudaram a organizar a sua ceia, devolvemos 100% do valor. Sem burocracia."
  },

  planos: [
    {
      id: "p1",
      nome: "Plano Básico",
      preco: 29.90,
      parcelas: 3,
      itens: [
        "E-book 1: Cardápios Completos da Ceia (com fotos e média de preço)",
        "E-book 2: Lista de Compras Inteligente por Cardápio"
      ],
      checkout: ""
    },
    {
      id: "p2",
      nome: "Plano Completo",
      preco: 49.90,
      parcelas: 5,
      destaque: true,
      selo: "Mais escolhido",
      itens: [
        "Tudo do Plano Básico",
        "E-book 3: Sobremesas de Natal Sem Erro (com fotos e média de preço)",
        "E-book 4: Cronograma da Cozinha de 24h"
      ],
      checkout: ""
    },
    {
      id: "p3",
      nome: "Plano VIP",
      preco: 79.90,
      parcelas: 8,
      itens: [
        "Tudo do Plano Completo",
        "E-book 5: Entradas, Petiscos e Drinks Natalinos",
        "E-book 6: Mesa Posta Simples e Reaproveitamento do Dia 25"
      ],
      checkout: ""
    }
  ],

  rodape: {
    empresa: "Alexandre da Silva - Pessoa Física (CPF)",
    aviso: "Os valores médios de ingredientes são estimativas e podem variar conforme a região e o supermercado."
  }
};