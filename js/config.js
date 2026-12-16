/* ==========================================================================
   CONFIGURAÇÃO GERAL DA HAMBURGARIA (FÁCIL DE EDITAR)
   Altera apenas os valores entre aspas ('...') para atualizar todo o site.
   ========================================================================== */

const SITE_CONFIG = {
  // Nome e identidade da marca
  nome: 'Brasa Burger',
  nomeMaiusculas: 'BRASA BURGER',
  slogan: 'Feito na brasa. Feito para ti.',

  // Cidade e morada completa
  cidade: 'Lisboa',
  morada: 'Rua da Brasa, 124 — Lisboa, Portugal',
  moradaMapaCurta: 'Rua da Brasa, 124 • 1100-148 Lisboa',

  // Horário e zona de entrega
  horarioCompleto: 'Todos os dias: 12h00 – 23h00',
  horarioCurto: '12h–23h',
  zonaEntrega: 'Entrega em toda a cidade',
  clientesFelizes: '+5.000 clientes felizes',

  // Número de WhatsApp (apenas números, com código do país: 351 para Portugal, 244 para Angola)
  whatsappNumero: '351912345678',
  telefoneVisivel: '+351 912 345 678',

  // Moeda usada nos preços (ex: '€' ou ' Kz')
  moeda: '€',

  // Barra promocional no topo (muda "ativa" para false se quiseres esconder)
  promocaoTopo: {
    ativa: true,
    texto: '🔥 Combo Clássico com 10% de desconto hoje',
  },

  // Redes sociais
  redes: {
    instagramArroba: '@brasaburger',
    instagramUrl: 'https://instagram.com/brasaburger',
    facebookUrl: 'https://facebook.com/brasaburger',
    tiktokUrl: 'https://tiktok.com/@brasaburger',
  },

  // Link do mapa incorporado (Google Maps)
  // Podes substituir pelo link "Incorporar um mapa" do Google Maps da tua morada exata
  mapaEmbedUrl:
    'https://www.google.com/maps?q=Baixa+Lisboa+Portugal&hl=pt-PT&z=15&output=embed',

  // Números de destaque da secção "Sobre nós"
  estatisticasSobre: [
    { valor: '15.000+', legenda: 'burgers vendidos' },
    { valor: '100%', legenda: 'carne fresca' },
    { valor: '5 ANOS', legenda: 'de experiência' },
  ],
};
