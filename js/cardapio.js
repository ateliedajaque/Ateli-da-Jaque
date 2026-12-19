/* =========================================================
   CARDÁPIO DO ATELIÊ DA JAQUE
   Para mudar preço, sabor ou produto, edite só este arquivo.
   ========================================================= */

window.ATELIE = {
  // Número do WhatsApp com DDI 55 + DDD + número, só dígitos.
  // Exemplo de formato: "5511999999999". Enquanto estiver vazio, o botão
  // abre o WhatsApp para a pessoa escolher o contato.
  whatsapp: "5534997718118",

  instagram: "ateliedajaque27",

  // Cidade atendida (aparece em "Entregas").
  cidade: "Araguari",

  taxaEntrega: 8.0,

  categorias: [
    { id: "natal", nome: "Natal" },
    { id: "docinhos", nome: "Docinhos" },
    { id: "cupcakes", nome: "Cupcakes" },
    { id: "morango", nome: "Com morango" },
    { id: "brownies", nome: "Brownies" }
  ],

  produtos: [
    {
      id: "amanteigadinho-saquinho",
      categoria: "natal",
      selo: "Natal",
      nome: "Amanteigadinhos de Natal no saquinho",
      frase: "Biscoitinhos que derretem na boca, com carinha de Natal",
      fotos: ["img/cardapio/amanteigadinhos-saquinho.jpg"],
      preco: 4.0,
      unidade: "saquinho",
      info: "Saquinho com laço de fita vermelha. Formatos de boneco de gengibre, árvore, Papai Noel, bengala, presente e estrela. Ótimo para lembrancinha e amigo secreto."
    },
    {
      id: "amanteigadinho-caixinha",
      categoria: "natal",
      selo: "Natal",
      nome: "Amanteigadinhos de Natal na caixinha",
      frase: "Um presentinho pronto para entregar",
      fotos: ["img/cardapio/amanteigadinhos-caixinha.jpg"],
      preco: 6.0,
      unidade: "caixinha",
      info: "Saquinho de amanteigadinhos dentro da caixinha Boas Festas, com laço. Perfeito para presentear clientes, professores e a família."
    },
    {
      id: "natal-caixinha-1",
      categoria: "natal",
      selo: "Natal",
      nome: "Caixinha de Natal com 1 docinho",
      frase: "Uma lembrancinha doce para cada pessoa",
      fotos: ["img/cardapio/natal-caixinha-1-docinho.jpg"],
      preco: 2.0,
      unidade: "caixinha",
      info: "Caixinha Feliz Natal com alça e janelinha, com 1 docinho decorado de Natal dentro."
    },
    {
      id: "natal-caixinha-2",
      categoria: "natal",
      selo: "Natal",
      nome: "Caixinha de Natal com 2 docinhos",
      frase: "Presentinho para amigo secreto, professores e clientes",
      fotos: ["img/cardapio/natal-caixinha-2-docinhos.jpg"],
      preco: 4.0,
      unidade: "caixinha",
      info: "Caixinha transparente Feliz Natal com 2 docinhos decorados de Natal."
    },
    {
      id: "natal-caixa-6",
      categoria: "natal",
      selo: "Natal",
      nome: "Caixa de Natal com 6 docinhos",
      frase: "Docinhos com carinha de Natal para presentear",
      fotos: ["img/cardapio/natal-caixa-6-docinhos.jpg"],
      preco: 12.0,
      unidade: "caixa",
      info: "Caixa Feliz Natal com 6 docinhos decorados: brigadeiros e docinhos de Leite Ninho com floquinho de neve, boneco de neve, Papai Noel, luvinha, biscoito de gengibre e bengalinha."
    },
    {
      id: "brownie-natal",
      categoria: "natal",
      selo: "Natal",
      nome: "Brownie de Natal de chocolate",
      frase: "Brownie de chocolate na caixinha de Natal, pronto para presentear",
      fotos: ["img/cardapio/brownie-natal.jpg"],
      preco: 8.0,
      unidade: "caixinha",
      info: "Brownie de chocolate na caixinha transparente com alça e etiqueta Feliz Natal. Perfeito para presentear clientes, professores, amigos e a família."
    },
    {
      id: "brownie-natal-ninho",
      categoria: "natal",
      selo: "Natal",
      nome: "Brownie de Natal de Leite Ninho",
      frase: "Brownie de Leite Ninho na caixinha de Natal, pronto para presentear",
      fotos: ["img/cardapio/brownie-natal-ninho.jpg"],
      preco: 10.0,
      unidade: "caixinha",
      info: "Brownie de Leite Ninho na caixinha transparente com alça e etiqueta Feliz Natal. Perfeito para presentear clientes, professores, amigos e a família."
    },
    {
      id: "natal-bombom-morango",
      categoria: "natal",
      selo: "Natal",
      nome: "Bombom de morango na caixa de Natal",
      frase: "O nosso bombom de morango aberto, pronto para a ceia",
      fotos: ["img/cardapio/natal-bombom-morango.jpg"],
      preco: 90.0,
      unidade: "kg",
      info: "Bombom de morango aberto na travessa, entregue na caixa Feliz Natal com alça. Preço por quilo."
    },
    {
      id: "docinho-tradicional",
      categoria: "docinhos",
      nome: "Docinhos tradicionais",
      frase: "Docinhos que conquistam pelo sabor e pela delicadeza",
      fotos: ["img/cardapio/tradicionais-1.jpg", "img/cardapio/tradicionais-2.jpg", "img/cardapio/tradicionais-3.jpg"],
      preco: 1.35,
      unidade: "unidade",
      destaqueCento: 135.0,
      sabores: ["Brigadeiro", "Leite Ninho", "Paçoca", "Dois Amores", "Beijinho", "Bicho de Pé (morango)", "Uva", "Abacaxi", "Maracujá", "Limão"],
      info: "Cerca de 15 g cada, feitos com chocolate nobre. Forminha tradicional inclusa."
    },
    {
      id: "docinho-gourmet",
      categoria: "docinhos",
      nome: "Docinhos gourmet",
      frase: "Sabores especiais para ocasiões inesquecíveis",
      fotos: ["img/cardapio/gourmet-2.jpg", "img/cardapio/gourmet-1.jpg"],
      preco: 1.5,
      unidade: "unidade",
      destaqueCento: 150.0,
      sabores: ["Brigadeiro gourmet com cacau e granulado Dona Jura", "Olho de Sogra", "Leite Ninho com Nutella", "Pudim", "Churros", "Cappuccino", "Açaí", "Prestígio"],
      info: "Perfeitos para aniversários, casamentos e confraternizações."
    },
    {
      id: "bala-baiana",
      categoria: "docinhos",
      nome: "Balas baianas",
      frase: "Crocantes por fora, cremosas por dentro",
      fotos: ["img/cardapio/balas-baianas.jpg"],
      preco: 2.5,
      unidade: "unidade",
      sabores: ["Coco", "Chocolate", "Leite Ninho", "Paçoca", "Abacaxi"],
      info: "Ótimas para festas, eventos ou para presentear."
    },
    {
      id: "coquetelita",
      categoria: "docinhos",
      selo: "Novidade",
      nome: "Coquetelitas",
      frase: "Chocolate com recheio de prestígio",
      fotos: ["img/cardapio/coquetelitas.jpg"],
      preco: 2.0,
      unidade: "unidade",
      destaqueCento: 200.0,
      info: "Servidas na forminha. Ótimas para festas e para a mesa de doces."
    },
    {
      id: "maracujita",
      categoria: "docinhos",
      selo: "Novidade",
      nome: "Maracujitas",
      frase: "Docinho de maracujá com recheio da fruta",
      fotos: ["img/cardapio/maracujitas.jpg"],
      preco: 2.0,
      unidade: "unidade",
      destaqueCento: 200.0,
      info: "Servidas na forminha. Ótimas para festas e para a mesa de doces."
    },
    {
      id: "cupcakes-grandes",
      categoria: "cupcakes",
      nome: "Cupcakes grandes",
      frase: "Fofinhos, delicados e perfeitos para todas as ocasiões",
      fotos: ["img/cardapio/cupcakes.jpg"],
      info: "Massa macia à base de iogurte natural integral, branca ou de chocolate. Recheio de brigadeiro, creme de Ninho ou prestígio.",
      variantes: [
        { id: "cupcake-recheado", nome: "Recheado + chantininho", preco: 8.0, faixa: { apartir: 8, preco: 7.0 } },
        { id: "cupcake-sem-recheio", nome: "Sem recheio + chantininho", preco: 7.0, faixa: { apartir: 8, preco: 6.0 } },
        { id: "cupcake-bolinho", nome: "Só o bolinho", preco: 6.0, faixa: { apartir: 8, preco: 5.0 } }
      ]
    },
    {
      id: "mini-cupcakes",
      categoria: "cupcakes",
      nome: "Mini cupcakes para festa",
      frase: "Do tamanho certo para a mesa de doces",
      fotos: ["img/cardapio/cupcakes.jpg"],
      info: "Forminha tradicional inclusa. Modelos personalizados sob consulta.",
      variantes: [
        { id: "mini-recheado", nome: "Recheado + chantininho", preco: 4.0, faixa: { apartir: 16, preco: 3.0 } },
        { id: "mini-sem-recheio", nome: "Sem recheio + chantininho", preco: 3.0, faixa: { apartir: 16, preco: 2.0 } },
        { id: "mini-bolinho", nome: "Só o bolinho", preco: 2.0, faixa: { apartir: 16, preco: 1.0 } }
      ]
    },
    {
      id: "bombom-morango-pote",
      categoria: "morango",
      nome: "Bombom de morango aberto (pote)",
      frase: "Uma delícia para adoçar seu dia",
      fotos: ["img/cardapio/bombom-pote.jpg"],
      preco: 10.0,
      unidade: "pote"
    },
    {
      id: "bombom-morango-travessa",
      categoria: "morango",
      nome: "Bombom de morango na travessa",
      frase: "Para dividir com a família",
      fotos: ["img/cardapio/travessa-1.jpg", "img/cardapio/travessa-2.jpg"],
      preco: 90.0,
      unidade: "kg"
    },
    {
      id: "coxinha-doce",
      categoria: "morango",
      nome: "Coxinha de morango",
      frase: "Brigadeiro com morango ou Ninho com morango",
      fotos: ["img/cardapio/coxinhas.jpg"],
      preco: 10.0,
      unidade: "unidade",
      sabores: ["Brigadeiro com morango", "Ninho com morango"]
    },
    {
      id: "brownie",
      categoria: "brownies",
      nome: "Brownie",
      frase: "Casquinha crocante por fora e que derrete na boca",
      fotos: ["img/cardapio/brownie.jpg"],
      preco: 10.0,
      unidade: "unidade",
      info: "Chocolate cremoso com cobertura de chantininho."
    },
    {
      id: "brownie-ninho",
      categoria: "brownies",
      selo: "Novidade",
      nome: "Brownie de Leite Ninho",
      frase: "Uma delícia irresistível para adoçar seu dia",
      fotos: ["img/cardapio/brownie-ninho.jpg"],
      preco: 12.0,
      unidade: "unidade",
      info: "Massa de Leite Ninho com cobertura de chocolate e chantininho por cima."
    },
    {
      id: "mini-brownie",
      categoria: "brownies",
      selo: "Novidade",
      nome: "Mini Brownie",
      frase: "Vendas individuais e também o cento para sua festa",
      fotos: ["img/cardapio/mini-brownie.jpg"],
      preco: 1.5,
      unidade: "unidade",
      faixa: { apartir: 100, preco: 1.2 },
      destaqueCento: 120.0,
      sabores: ["Chocolate", "Leite Ninho"],
      info: "Servidos na forminha. O cento sai por R$ 120,00 com entrega grátis."
    }
  ],

  avisos: [
    { titulo: "Pagamento", texto: "Aceitamos Pix, dinheiro ou cartão.", nota: "*Pagamentos feitos por cartões haverá cobrança de taxa adicional!" },
    { titulo: "Encomendas de cento", texto: "Para reservar, pedimos o pagamento antecipado de 50%." },
    { titulo: "Entregas", texto: "Atendemos todos os bairros{cidade}, com taxa fixa de R$ 8,00. Encomendas de cento têm entrega grátis!" },
    { titulo: "Antecedência", texto: "Faça seu pedido com pelo menos 15 dias de antecedência." }
  ]
};
