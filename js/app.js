/* ==========================================================================
   LÓGICA INTERATIVA DO SITE — BRASA BURGER
   Controla: configurações, abas do menu, carrinho de pedidos, WhatsApp e animações.
   ========================================================================== */

(function () {
  'use strict';

  // Estado do carrinho e da categoria selecionada
  let activeCategory = MENU_DATA.categorias[0].id;
  let cart = [];
  let toastTimer = null;

  // ========================================================================
  // FUNÇÕES AUXILIARES
  // ========================================================================

  // Formata preços no padrão português (ex: 9,90€)
  function formatPrice(valor) {
    const numero = Number(valor).toFixed(2).replace('.', ',');
    return `${numero}${SITE_CONFIG.moeda}`;
  }

  // Gera um link direto para o WhatsApp com mensagem pré-preenchida
  function buildWhatsAppUrl(mensagem) {
    const numeroLimpo = String(SITE_CONFIG.whatsappNumero).replace(/\D/g, '');
    const texto = encodeURIComponent(mensagem);
    return `https://wa.me/${numeroLimpo}?text=${texto}`;
  }

  // Procura um produto pelo ID (nos destaques ou no menu completo)
  function findProductById(id) {
    return (
      MENU_DATA.itens.find((item) => item.id === id) ||
      MENU_DATA.destaques.find((item) => item.id === id)
    );
  }

  // Mostra uma pequena notificação no canto inferior direito
  function showToast(texto) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = texto;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  // ========================================================================
  // 1. APLICAR CONFIGURAÇÕES GERAIS (js/config.js)
  // ========================================================================
  function applySiteConfig() {
    document.title = `${SITE_CONFIG.nome} — Hambúrgueres artesanais em ${SITE_CONFIG.cidade}`;

    // Barra promocional
    const promoBar = document.getElementById('promo-bar');
    const promoText = document.getElementById('promo-bar-text');
    if (promoBar && promoText) {
      if (!SITE_CONFIG.promocaoTopo.ativa) {
        promoBar.classList.add('is-hidden');
      } else {
        promoText.textContent = SITE_CONFIG.promocaoTopo.texto;
      }
    }

    // Marca e textos principais
    const headerBrand = document.getElementById('header-brand-name');
    const footerBrand = document.getElementById('footer-brand-name');
    const footerSlogan = document.getElementById('footer-slogan');
    const footerCopy = document.getElementById('footer-copy');
    const heroTrust = document.getElementById('hero-trust-text');
    const aboutDesc = document.getElementById('about-description');

    if (headerBrand) headerBrand.textContent = SITE_CONFIG.nomeMaiusculas;
    if (footerBrand) footerBrand.textContent = SITE_CONFIG.nomeMaiusculas;
    if (footerSlogan) footerSlogan.textContent = SITE_CONFIG.slogan;
    if (footerCopy) {
      footerCopy.textContent = `© 2026 ${SITE_CONFIG.nome}. Todos os direitos reservados.`;
    }
    if (heroTrust) {
      heroTrust.textContent = `${SITE_CONFIG.clientesFelizes} • Aberto ${SITE_CONFIG.horarioCurto} • ${SITE_CONFIG.zonaEntrega}`;
    }
    if (aboutDesc) {
      aboutDesc.textContent = `Somos a ${SITE_CONFIG.nome}, uma hamburgaria feita por apaixonados por hambúrguer. Usamos carne fresca, pão artesanal e molhos feitos na casa. Cada burger é preparado na hora, porque a qualidade não tem atalhos.`;
    }

    // Estatísticas "Sobre nós"
    const statsContainer = document.getElementById('about-stats');
    if (statsContainer) {
      statsContainer.innerHTML = SITE_CONFIG.estatisticasSobre
        .map(
          (stat) => `
          <div class="stat-card">
            <div class="stat-value">${stat.valor}</div>
            <div class="stat-label">${stat.legenda}</div>
          </div>
        `
        )
        .join('');
    }

    // Links diretos de WhatsApp (Header, Hero, Contacto, Botão flutuante)
    const mensagemRapida = `Olá ${SITE_CONFIG.nome}! Gostava de fazer um pedido.`;
    const whatsappRapidoUrl = buildWhatsAppUrl(mensagemRapida);
    ['header-whatsapp-cta', 'mobile-whatsapp-cta', 'hero-whatsapp-btn', 'contact-whatsapp-btn', 'fab-whatsapp'].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.href = whatsappRapidoUrl;
      }
    );

    // Contactos, redes sociais e mapa
    const addressEl = document.getElementById('contact-address');
    const hoursEl = document.getElementById('contact-hours');
    const phoneLink = document.getElementById('contact-phone-link');
    const mapIframe = document.getElementById('google-map-iframe');
    const galleryHandle = document.getElementById('gallery-handle');
    const galleryBtn = document.getElementById('gallery-instagram-btn');

    if (addressEl) addressEl.textContent = SITE_CONFIG.morada;
    if (hoursEl) hoursEl.textContent = SITE_CONFIG.horarioCompleto;
    if (phoneLink) {
      phoneLink.textContent = SITE_CONFIG.telefoneVisivel;
      phoneLink.href = `tel:+${String(SITE_CONFIG.whatsappNumero).replace(/\D/g, '')}`;
    }
    if (mapIframe && SITE_CONFIG.mapaEmbedUrl) {
      mapIframe.src = SITE_CONFIG.mapaEmbedUrl;
    }
    if (galleryHandle) galleryHandle.textContent = SITE_CONFIG.redes.instagramArroba;
    if (galleryBtn) {
      galleryBtn.href = SITE_CONFIG.redes.instagramUrl;
      galleryBtn.textContent = `Segue-nos no Instagram ${SITE_CONFIG.redes.instagramArroba}`;
    }

    const socialMap = {
      'social-instagram-link': SITE_CONFIG.redes.instagramUrl,
      'social-facebook-link': SITE_CONFIG.redes.facebookUrl,
      'social-tiktok-link': SITE_CONFIG.redes.tiktokUrl,
      'footer-ig': SITE_CONFIG.redes.instagramUrl,
      'footer-fb': SITE_CONFIG.redes.facebookUrl,
      'footer-tt': SITE_CONFIG.redes.tiktokUrl,
    };
    Object.entries(socialMap).forEach(([id, url]) => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
  }

  // ========================================================================
  // 2. RENDERIZAR DESTAQUES ("OS MAIS PEDIDOS")
  // ========================================================================
  function renderFeatured() {
    const container = document.getElementById('featured-grid');
    if (!container) return;

    container.innerHTML = MENU_DATA.destaques
      .map((item) => {
        const tagClass = item.tipoEtiqueta === 'new' ? 'tag-badge--new' : 'tag-badge--hot';
        return `
        <article class="featured-card reveal is-visible">
          <div class="featured-media">
            <img src="${item.imagem}" alt="${item.alt}" loading="lazy" />
            <span class="tag-badge ${tagClass}">${item.etiqueta}</span>
          </div>
          <div class="featured-body">
            <div class="card-title-row">
              <h3 class="card-title">${item.nome}</h3>
              <span class="card-price">${formatPrice(item.preco)}</span>
            </div>
            <p class="card-desc">${item.descricao}</p>
            <button
              type="button"
              class="btn btn-primary btn-full add-to-cart-btn"
              data-id="${item.id}"
            >
              Adicionar ao pedido
            </button>
          </div>
        </article>
      `;
      })
      .join('');
  }

  // ========================================================================
  // 3. RENDERIZAR ABAS E ITENS DO MENU COMPLETO
  // ========================================================================
  function renderMenuTabs() {
    const tabsContainer = document.getElementById('menu-tabs');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = MENU_DATA.categorias
      .map((cat) => {
        const isActive = cat.id === activeCategory;
        return `
        <button
          type="button"
          class="menu-tab ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive}"
          data-category="${cat.id}"
        >
          ${cat.nome}
        </button>
      `;
      })
      .join('');
  }

  function renderMenuItems() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const filtrados = MENU_DATA.itens.filter((item) => item.categoria === activeCategory);

    // Reinicia suavemente a animação CSS ao trocar de aba
    grid.style.animation = 'none';
    void grid.offsetHeight;
    grid.style.animation = '';

    grid.innerHTML = filtrados
      .map(
        (item) => `
        <article class="menu-card">
          <div class="menu-thumb">
            <img src="${item.imagem}" alt="${item.alt}" loading="lazy" />
          </div>
          <div class="menu-info">
            <div class="menu-info-top">
              <h3 class="menu-item-name">${item.nome}</h3>
              <span class="menu-item-price">${formatPrice(item.preco)}</span>
            </div>
            <p class="menu-item-desc">${item.descricao}</p>
            <button
              type="button"
              class="btn btn-primary btn-sm add-to-cart-btn"
              data-id="${item.id}"
            >
              Adicionar
            </button>
          </div>
        </article>
      `
      )
      .join('');
  }

  // ========================================================================
  // 4. RENDERIZAR AVALIAÇÕES E GALERIA
  // ========================================================================
  function renderReviews() {
    const container = document.getElementById('reviews-grid');
    if (!container) return;

    const starSvg = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/>
      </svg>
    `;

    container.innerHTML = MENU_DATA.avaliacoes
      .map(
        (rev) => `
        <article class="review-card reveal is-visible">
          <div>
            <div class="review-stars" aria-label="${rev.estrelas} de 5 estrelas">
              ${starSvg.repeat(rev.estrelas)}
            </div>
            <p class="review-quote">${rev.comentario}</p>
          </div>
          <div class="review-author">${rev.nome}</div>
        </article>
      `
      )
      .join('');
  }

  function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;

    container.innerHTML = MENU_DATA.galeria
      .map(
        (foto) => `
        <a
          href="${SITE_CONFIG.redes.instagramUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="gallery-item reveal is-visible"
          aria-label="Ver publicação no Instagram: ${foto.alt}"
        >
          <img src="${foto.imagem}" alt="${foto.alt}" loading="lazy" />
          <span class="gallery-overlay" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </span>
        </a>
      `
      )
      .join('');
  }

  // ========================================================================
  // 5. CARRINHO DE PEDIDOS E ENVIO POR WHATSAPP
  // ========================================================================
  function loadCart() {
    try {
      const saved = localStorage.getItem('brasa_burger_cart');
      if (saved) cart = JSON.parse(saved);
    } catch (_) {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('brasa_burger_cart', JSON.stringify(cart));
    } catch (_) {
      // Ignora caso o navegador bloqueie localStorage
    }
  }

  function addToCart(productId) {
    const product = findProductById(productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantidade += 1;
    } else {
      cart.push({
        id: product.id,
        nome: product.nome,
        preco: product.preco,
        imagem: product.imagem,
        quantidade: 1,
      });
    }

    saveCart();
    renderCart();
    showToast(`✓ ${product.nome} adicionado ao pedido`);
  }

  function updateItemQuantity(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    cart[index].quantidade += delta;
    if (cart[index].quantidade <= 0) {
      cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function renderCart() {
    const itemsContainer = document.getElementById('cart-items-container');
    const badge = document.getElementById('cart-count-badge');
    const subtotalEl = document.getElementById('cart-subtotal');
    const feedbackEl = document.getElementById('cart-feedback');

    if (feedbackEl) feedbackEl.textContent = '';

    const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);
    const totalValor = cart.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

    if (badge) badge.textContent = String(totalItens);
    if (subtotalEl) subtotalEl.textContent = formatPrice(totalValor);

    if (!itemsContainer) return;

    if (cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto;">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <p>O teu pedido está vazio.</p>
          <p style="font-size: 13px; margin-top: 6px;">Escolhe um hambúrguer do menu para começar!</p>
        </div>
      `;
      return;
    }

    itemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img class="cart-item-img" src="${item.imagem}" alt="${item.nome}" />
          <div class="cart-item-info">
            <div class="cart-item-name">${item.nome}</div>
            <div class="cart-item-price">${formatPrice(item.preco * item.quantidade)}</div>
          </div>
          <div class="cart-qty">
            <button
              type="button"
              class="cart-qty-btn"
              data-action="decrease"
              data-id="${item.id}"
              aria-label="Diminuir quantidade de ${item.nome}"
            >
              −
            </button>
            <span class="cart-qty-value">${item.quantidade}</span>
            <button
              type="button"
              class="cart-qty-btn"
              data-action="increase"
              data-id="${item.id}"
              aria-label="Aumentar quantidade de ${item.nome}"
            >
              +
            </button>
          </div>
        </div>
      `
      )
      .join('');
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    const fab = document.getElementById('fab-cart');
    if (!drawer || !backdrop) return;

    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (fab) fab.setAttribute('aria-expanded', 'true');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('cart-backdrop');
    const fab = document.getElementById('fab-cart');
    if (!drawer || !backdrop) return;

    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (fab) fab.setAttribute('aria-expanded', 'false');
  }

  function handleWhatsAppCheckout() {
    const nameInput = document.getElementById('customer-name');
    const addressInput = document.getElementById('customer-address');
    const notesInput = document.getElementById('customer-notes');
    const feedbackEl = document.getElementById('cart-feedback');

    if (cart.length === 0) {
      if (feedbackEl) feedbackEl.textContent = 'Adiciona pelo menos um item antes de enviar.';
      return;
    }

    const nomeCliente = nameInput ? nameInput.value.trim() : '';
    const moradaCliente = addressInput ? addressInput.value.trim() : '';
    const observacoes = notesInput ? notesInput.value.trim() : '';

    if (!nomeCliente) {
      if (feedbackEl) feedbackEl.textContent = 'Por favor, escreve o teu nome.';
      if (nameInput) nameInput.focus();
      return;
    }

    if (!moradaCliente) {
      if (feedbackEl) feedbackEl.textContent = 'Por favor, indica a morada de entrega.';
      if (addressInput) addressInput.focus();
      return;
    }

    if (feedbackEl) feedbackEl.textContent = '';

    const linhasItens = cart.map(
      (item) => `• ${item.quantidade}x ${item.nome} — ${formatPrice(item.preco * item.quantidade)}`
    );
    const total = cart.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

    let mensagem = `🍔 *NOVO PEDIDO — ${SITE_CONFIG.nomeMaiusculas}*\n\n`;
    mensagem += `*Itens:*\n${linhasItens.join('\n')}\n\n`;
    mensagem += `*Total:* ${formatPrice(total)}\n\n`;
    mensagem += `*Cliente:* ${nomeCliente}\n`;
    mensagem += `*Morada:* ${moradaCliente}`;
    if (observacoes) {
      mensagem += `\n*Observações:* ${observacoes}`;
    }

    const url = buildWhatsAppUrl(mensagem);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // ========================================================================
  // 6. NAVEGAÇÃO, SCROLL E EVENTOS
  // ========================================================================
  function setupEvents() {
    // Fechar barra promocional
    const promoClose = document.getElementById('promo-bar-close');
    const promoBar = document.getElementById('promo-bar');
    if (promoClose && promoBar) {
      promoClose.addEventListener('click', () => {
        promoBar.classList.add('is-hidden');
      });
    }

    // Header com fundo desfocado ao fazer scroll
    const header = document.getElementById('site-header');
    function updateHeaderOnScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    }
    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();

    // Menu mobile fullscreen
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOpen = document.getElementById('mobile-menu-open');
    const mobileClose = document.getElementById('mobile-menu-close');

    function setMobileMenu(open) {
      if (!mobileMenu || !mobileOpen) return;
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      mobileOpen.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (mobileOpen) mobileOpen.addEventListener('click', () => setMobileMenu(true));
    if (mobileClose) mobileClose.addEventListener('click', () => setMobileMenu(false));
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    // Troca de abas no Menu completo
    const menuTabs = document.getElementById('menu-tabs');
    if (menuTabs) {
      menuTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.menu-tab');
        if (!tab) return;
        activeCategory = tab.dataset.category;
        renderMenuTabs();
        renderMenuItems();
      });
    }

    // Delegação para botões "Adicionar" / "Adicionar ao pedido"
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.add-to-cart-btn');
      if (addBtn) {
        addToCart(addBtn.dataset.id);
      }
    });

    // Controlo da gaveta do carrinho
    const fabCart = document.getElementById('fab-cart');
    const cartClose = document.getElementById('cart-close-btn');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartItems = document.getElementById('cart-items-container');
    const checkoutBtn = document.getElementById('cart-whatsapp-submit');

    if (fabCart) fabCart.addEventListener('click', openCartDrawer);
    if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleWhatsAppCheckout);

    if (cartItems) {
      cartItems.addEventListener('click', (e) => {
        const btn = e.target.closest('.cart-qty-btn');
        if (!btn) return;
        const delta = btn.dataset.action === 'increase' ? 1 : -1;
        updateItemQuantity(btn.dataset.id, delta);
      });
    }

    // Tecla Escape fecha o carrinho ou o menu mobile
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        setMobileMenu(false);
      }
    });
  }

  // Animação suave ao entrar no ecrã (IntersectionObserver)
  function setupScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ========================================================================
  // INICIALIZAÇÃO
  // ========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    applySiteConfig();
    renderFeatured();
    renderMenuTabs();
    renderMenuItems();
    renderReviews();
    renderGallery();
    loadCart();
    renderCart();
    setupEvents();
    setupScrollReveal();
  });
})();
