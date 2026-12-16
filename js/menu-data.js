/* ==========================================================================
   DADOS DO MENU, DESTAQUES, AVALIAÇÕES E GALERIA (FÁCIL DE EDITAR)
   Para mudar um preço: altera o valor em "preco" (usa ponto, ex: 9.90).
   Para adicionar um novo item: copia um bloco { ... } e muda os textos.
   Para trocar uma foto: coloca a nova imagem na pasta /images e atualiza o caminho.
   ========================================================================== */

const MENU_DATA = {
  // 1. OS MAIS PEDIDOS (aparecem nos 3 cartões grandes em destaque)
  destaques: [
    {
      id: 'classic-brasa',
      nome: 'CLASSIC BRASA',
      preco: 9.90,
      descricao:
        'Carne maturada 180g na brasa, queijo cheddar curado, alface crocante, tomate e molho secreto Brasa.',
      imagem: 'images/classic-brasa.jpg',
      alt: 'Hambúrguer Classic Brasa com carne 180g na brasa, queijo cheddar, alface e tomate',
      etiqueta: 'Mais vendido',
      tipoEtiqueta: 'hot', // 'hot' (vermelho) ou 'new' (amarelo)
    },
    {
      id: 'double-smash',
      nome: 'DOUBLE SMASH',
      preco: 11.90,
      descricao:
        'Dois discos smash de 100g com crosta crocante, duplo cheddar, cebola caramelizada e pickles artesanais.',
      imagem: 'images/double-smash.jpg',
      alt: 'Hambúrguer Double Smash com dois discos de carne, duplo cheddar e cebola caramelizada',
      etiqueta: 'Novo',
      tipoEtiqueta: 'new',
    },
    {
      id: 'brasa-picante',
      nome: 'BRASA PICANTE',
      preco: 10.90,
      descricao:
        'Carne 180g, bacon fumado crocante, jalapeños frescos, queijo cheddar e maionese de chipotle picante.',
      imagem: 'images/brasa-picante.jpg',
      alt: 'Hambúrguer Brasa Picante com bacon fumado, jalapeños e queijo cheddar derretido',
      etiqueta: 'Picante',
      tipoEtiqueta: 'hot',
    },
  ],

  // 2. CATEGORIAS DO MENU COMPLETO (ordem das abas)
  categorias: [
    { id: 'hamburgueres', nome: 'Hambúrgueres' },
    { id: 'combos', nome: 'Combos' },
    { id: 'acompanhamentos', nome: 'Acompanhamentos' },
    { id: 'bebidas', nome: 'Bebidas' },
    { id: 'sobremesas', nome: 'Sobremesas' },
  ],

  // 3. TODOS OS PRODUTOS DO MENU
  itens: [
    // --- HAMBÚRGUERES ---
    {
      id: 'classic-brasa',
      categoria: 'hamburgueres',
      nome: 'CLASSIC BRASA',
      preco: 9.90,
      descricao: 'Carne 180g, cheddar curado, alface, tomate e molho Brasa.',
      imagem: 'images/classic-brasa.jpg',
      alt: 'Classic Brasa com carne na brasa, queijo cheddar e vegetais frescos',
    },
    {
      id: 'cheese-bacon',
      categoria: 'hamburgueres',
      nome: 'CHEESE BACON',
      preco: 10.90,
      descricao: 'Carne 180g, bacon fumado crocante, duplo cheddar e molho especial.',
      imagem: 'images/cheese-bacon.jpg',
      alt: 'Cheese Bacon com fatias de bacon crocante e queijo cheddar derretido',
    },
    {
      id: 'double-smash',
      categoria: 'hamburgueres',
      nome: 'DOUBLE SMASH',
      preco: 11.90,
      descricao: 'Dois smash 100g, duplo cheddar, cebola caramelizada e pickles.',
      imagem: 'images/double-smash.jpg',
      alt: 'Double Smash com dupla carne grelhada e queijo cheddar',
    },
    {
      id: 'frango-crocante',
      categoria: 'hamburgueres',
      nome: 'FRANGO CROCANTE',
      preco: 9.50,
      descricao: 'Peito de frango panado crocante, coleslaw fresco e molho mostarda.',
      imagem: 'images/frango-crocante.jpg',
      alt: 'Hambúrguer de frango crocante com salada coleslaw em pão brioche',
    },
    {
      id: 'veggie-burger',
      categoria: 'hamburgueres',
      nome: 'VEGGIE BURGER',
      preco: 9.50,
      descricao: 'Hambúrguer vegetal grelhado, abacate, rúcula e maionese de ervas.',
      imagem: 'images/veggie-burger.jpg',
      alt: 'Veggie Burger artesanal com hambúrguer vegetal, abacate e rúcula',
    },

    // --- COMBOS ---
    {
      id: 'combo-classico',
      categoria: 'combos',
      nome: 'COMBO CLÁSSICO',
      preco: 12.90,
      descricao: 'Classic Brasa + batatas fritas artesanais + refrigerante ou sumo.',
      imagem: 'images/combo-classico.jpg',
      alt: 'Combo Clássico com hambúrguer artesanal, batatas fritas e bebida fresca',
    },
    {
      id: 'combo-duplo',
      categoria: 'combos',
      nome: 'COMBO DUPLO',
      preco: 14.90,
      descricao: 'Double Smash + batatas com queijo + refrigerante à escolha.',
      imagem: 'images/double-smash.jpg',
      alt: 'Combo Duplo com Double Smash, batatas fritas e bebida',
    },
    {
      id: 'combo-familia',
      categoria: 'combos',
      nome: 'COMBO FAMÍLIA',
      preco: 34.90,
      descricao: '4 hambúrgueres à escolha + 2 batatas grandes + 4 bebidas.',
      imagem: 'images/hero-burger.jpg',
      alt: 'Combo Família com quatro hambúrgueres artesanais, batatas e bebidas',
    },

    // --- ACOMPANHAMENTOS ---
    {
      id: 'batatas-fritas',
      categoria: 'acompanhamentos',
      nome: 'BATATAS FRITAS',
      preco: 3.50,
      descricao: 'Batatas cortadas à mão, estaladiças por fora e macias por dentro.',
      imagem: 'images/batatas-fritas.jpg',
      alt: 'Dose de batatas fritas douradas e estaladiças com molhos',
    },
    {
      id: 'batatas-queijo',
      categoria: 'acompanhamentos',
      nome: 'BATATAS COM QUEIJO',
      preco: 4.90,
      descricao: 'Batatas fritas cobertas com cheddar cremoso e bacon crocante.',
      imagem: 'images/batatas-fritas.jpg',
      alt: 'Batatas fritas com molho de queijo cheddar derretido e bacon',
    },
    {
      id: 'onion-rings',
      categoria: 'acompanhamentos',
      nome: 'ONION RINGS',
      preco: 4.50,
      descricao: 'Anéis de cebola dourados e crocantes com molho barbecue da casa.',
      imagem: 'images/onion-rings.jpg',
      alt: 'Anéis de cebola crocantes servidos com molho barbecue',
    },
    {
      id: 'nuggets',
      categoria: 'acompanhamentos',
      nome: 'NUGGETS',
      preco: 5.20,
      descricao: '6 unidades de peito de frango crocante com molho à escolha.',
      imagem: 'images/nuggets.jpg',
      alt: 'Porção de nuggets de frango dourados e crocantes',
    },

    // --- BEBIDAS ---
    {
      id: 'refrigerantes',
      categoria: 'bebidas',
      nome: 'REFRIGERANTES',
      preco: 2.50,
      descricao: 'Coca-Cola, Coca-Cola Zero, Fanta Laranja ou Sprite (33cl).',
      imagem: 'images/bebida-cola.jpg',
      alt: 'Refrigerante bem fresco servido com gelo',
    },
    {
      id: 'sumos-naturais',
      categoria: 'bebidas',
      nome: 'SUMOS NATURAIS',
      preco: 3.20,
      descricao: 'Limonada fresca com hortelã ou sumo de laranja espremido na hora.',
      imagem: 'images/sumo-natural.jpg',
      alt: 'Copo de limonada natural fresca com rodelas de lima',
    },
    {
      id: 'agua',
      categoria: 'bebidas',
      nome: 'ÁGUA',
      preco: 1.50,
      descricao: 'Água mineral natural ou com gás bem fresca (50cl).',
      imagem: 'images/agua-mineral.jpg',
      alt: 'Bebida fresca em copo com gelo',
    },

    // --- SOBREMESAS ---
    {
      id: 'brownie',
      categoria: 'sobremesas',
      nome: 'BROWNIE',
      preco: 4.50,
      descricao: 'Brownie quente de chocolate negro com nozes e calda artesanal.',
      imagem: 'images/brownie.jpg',
      alt: 'Brownie de chocolate negro artesanal acabado de sair do forno',
    },
    {
      id: 'milkshake',
      categoria: 'sobremesas',
      nome: 'MILKSHAKE',
      preco: 4.90,
      descricao: 'Milkshake cremoso artesanal de chocolate, baunilha ou morango.',
      imagem: 'images/milkshake.jpg',
      alt: 'Milkshake cremoso artesanal servido em copo alto',
    },
  ],

  // 4. AVALIAÇÕES DE CLIENTES
  avaliacoes: [
    {
      nome: 'Tiago Ferreira',
      estrelas: 5,
      comentario:
        '"O melhor hambúrguer artesanal da cidade! O Double Smash chegou quentinho e com a crosta perfeita."',
    },
    {
      nome: 'Mariana Costa',
      estrelas: 5,
      comentario:
        '"Pão brioche super macio e o molho da casa é viciante. Entrega rápida e atendimento 5 estrelas."',
    },
    {
      nome: 'Diogo Almeida',
      estrelas: 5,
      comentario:
        '"Já experimentei vários, mas o Classic Brasa tem um sabor na brasa inconfundível. Recomendo!"',
    },
  ],

  // 5. GALERIA "DIRETO DA BRASA" (6 fotos estilo Instagram)
  galeria: [
    {
      imagem: 'images/cheese-bacon.jpg',
      alt: 'Hambúrguer suculento na brasa com queijo cheddar a derreter',
    },
    {
      imagem: 'images/hero-burger.jpg',
      alt: 'Mãos a segurar um hambúrguer duplo artesanal acabado de fazer',
    },
    {
      imagem: 'images/batatas-fritas.jpg',
      alt: 'Cesto de batatas fritas douradas com dois molhos artesanais',
    },
    {
      imagem: 'images/gallery-grill.jpg',
      alt: 'Chamas da brasa a grelhar carne fresca 100% selecionada',
    },
    {
      imagem: 'images/frango-crocante.jpg',
      alt: 'Hambúrguer de frango crocante servido em ardósia preta com batatas',
    },
    {
      imagem: 'images/combo-classico.jpg',
      alt: 'Mesa com dois hambúrgueres artesanais e batatas no restaurante Brasa Burger',
    },
  ],
};
