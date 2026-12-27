(function () {
  const AGE_KEY = "lordbeer_age_verified";
  const WA_NUMBER = "56988300774";
  const pricing = window.LordBeerPricing;

  const PRODUCTS = [
    {
      id: "ambar",
      name: "Ámbar",
      style: "Amber Ale",
      category: "clasicas",
      abv: "5.0° GL",
      desc: "Malta caramelo, cuerpo equilibrado y final tostado suave.",
    },
    {
      id: "golden",
      name: "Golden",
      style: "Golden Ale",
      category: "clasicas",
      abv: "4.6° GL",
      desc: "Dorada, refrescante y ligera, con notas cítricas suaves y final limpio.",
    },
    {
      id: "calafate",
      name: "Calafate",
      style: "Fruit Ale",
      category: "frutales",
      abv: "5.0° GL",
      desc: "Frutal intensa con carácter patagónico y tono rubí profundo.",
    },
    {
      id: "chocolate",
      name: "Chocolate",
      style: "Stout",
      category: "negra",
      abv: "5.5° GL",
      desc: "Negra, cremosa y envolvente, con notas intensas a cacao tostado y café suave.",
    },
    {
      id: "frambuesa",
      name: "Frambuesa",
      style: "Fruit Ale",
      category: "frutales",
      abv: "5.0° GL",
      desc: "Vibrante, aromática y refrescante, con el equilibrio justo entre dulzor y acidez.",
    },
    {
      id: "maqui",
      name: "Maqui",
      style: "Fruit Ale",
      category: "frutales",
      abv: "4.8° GL",
      desc: "Súper fruto del sur de Chile, sabor profundo y gran personalidad.",
    },
    {
      id: "mango",
      name: "Mango",
      style: "Fruit Ale",
      category: "frutales",
      abv: "5.0° GL",
      desc: "Tropical, jugosa y aromática, ideal para disfrutar bien helada.",
    },
    {
      id: "arandano",
      name: "Arándano",
      style: "Fruit Ale",
      category: "frutales",
      abv: "5.0° GL",
      desc: "Suave, fresca y frutal, con el toque inconfundible del arándano sureño.",
    },
  ];

  const GALLERY = [
    {
      src: "assets/hero-hielo.jpg",
      alt: "Botellas Golden y Ámbar de LORD BEER bien frías entre hielo",
      caption: "El sabor que se disfruta bien fría",
    },
    {
      src: "assets/lirquen-4-variedades.jpg",
      alt: "Cuatro botellas LORD BEER de noche frente al puerto de Lirquén",
      caption: "Noche en el puerto de Lirquén",
    },
    {
      src: "assets/penco-letrero.jpg",
      alt: "Tres botellas LORD BEER frente al letrero iluminado de Penco",
      caption: "Penco, costa de origen",
    },
    {
      src: "assets/ambar-bolsa-kraft.jpg",
      alt: "Dos botellas Ámbar sobre bolsa kraft de despacho LORD BEER",
      caption: "Listas para despacho",
    },
    {
      src: "assets/bar-madera-growlers.jpg",
      alt: "Barra de madera LORD BEER con growlers y pack kraft",
      caption: "Barra, growlers y packs",
    },
  ];

  const state = {
    qty: Object.fromEntries(PRODUCTS.map((p) => [p.id, 0])),
    filter: "todas",
    fulfillment: "despacho",
    name: "",
    sector: "",
    galleryIndex: 0,
    packHint: "",
  };

  const els = {
    ageGate: document.getElementById("age-gate"),
    ageYes: document.getElementById("age-yes"),
    ageNo: document.getElementById("age-no"),
    ageDenied: document.getElementById("age-denied"),
    catalog: document.getElementById("catalog"),
    filters: document.getElementById("filters"),
    cartBtn: document.getElementById("cart-btn"),
    cartCount: document.getElementById("cart-count"),
    mobileCartBtn: document.getElementById("mobile-cart-btn"),
    drawer: document.getElementById("cart-drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerClose: document.getElementById("drawer-close"),
    cartLines: document.getElementById("cart-lines"),
    packBreak: document.getElementById("pack-break"),
    upsell: document.getElementById("upsell"),
    savings: document.getElementById("cart-savings"),
    total: document.getElementById("cart-total"),
    checkout: document.getElementById("checkout-btn"),
    fulfillment: document.getElementById("fulfillment"),
    customerName: document.getElementById("customer-name"),
    customerSector: document.getElementById("customer-sector"),
    menuBtn: document.getElementById("menu-btn"),
    nav: document.getElementById("site-nav"),
    packHint: document.getElementById("pack-hint"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    heroVideo: document.getElementById("hero-video"),
  };

  function totalBottles() {
    return PRODUCTS.reduce((sum, p) => sum + state.qty[p.id], 0);
  }

  function selectedItems() {
    return PRODUCTS.filter((p) => state.qty[p.id] > 0).map((p) => ({
      ...p,
      qty: state.qty[p.id],
    }));
  }

  function setQty(id, next) {
    state.qty[id] = Math.max(0, Math.min(48, next));
    render();
  }

  function renderCatalog() {
    els.catalog.innerHTML = PRODUCTS.map((product) => {
      const hidden = state.filter !== "todas" && product.category !== state.filter;
      return `
        <article class="card${hidden ? " hidden" : ""}" data-category="${product.category}" data-id="${product.id}">
          <div class="card-media card-media--${product.id}">
            <img src="assets/bottles/${product.id}.jpg" alt="Botella LORD BEER ${product.name} ${product.style} 330 cc" width="170" height="480" loading="lazy">
          </div>
          <div class="card-body">
            <div class="card-style">${product.style}</div>
            <h3>${product.name}</h3>
            <p class="card-meta">${product.abv} · 330 cc</p>
            <p>${product.desc}</p>
            <div class="qty">
              <span class="price-chip">$3.000</span>
              <div class="qty-controls">
                <button type="button" data-action="dec" data-id="${product.id}" aria-label="Quitar una ${product.name}">−</button>
                <span data-qty="${product.id}">${state.qty[product.id]}</span>
                <button type="button" data-action="inc" data-id="${product.id}" aria-label="Agregar una ${product.name}">+</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderCart() {
    const n = totalBottles();
    const result = pricing.optimalPacks(n);
    const items = selectedItems();

    els.cartCount.textContent = String(n);
    els.mobileCartBtn.textContent = n
      ? `Ver pedido · ${n} botella${n === 1 ? "" : "s"} · ${pricing.formatCLP(result.total)}`
      : "Armar mi pedido";

    if (!items.length) {
      els.cartLines.innerHTML = `<p class="cart-empty">Todavía no hay botellas en tu pedido. Elige tus variedades y mezcla sabores libremente.</p>`;
      els.packBreak.innerHTML = "";
      els.upsell.textContent = "";
      els.upsell.classList.add("hidden");
      els.savings.textContent = "";
      els.total.textContent = pricing.formatCLP(0);
      els.checkout.setAttribute("aria-disabled", "true");
      els.checkout.classList.add("is-disabled");
      els.checkout.href = "https://wa.me/56988300774";
      return;
    }

    els.cartLines.innerHTML = items
      .map(
        (item) => `
        <div class="cart-line">
          <div>
            <strong>${item.name}</strong>
            <div class="card-meta">${item.style} · 330 cc</div>
          </div>
          <div class="qty-controls">
            <button type="button" data-action="dec" data-id="${item.id}" aria-label="Quitar una ${item.name}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-id="${item.id}" aria-label="Agregar una ${item.name}">+</button>
          </div>
        </div>`
      )
      .join("");

    els.packBreak.innerHTML = `
      <strong>Packs aplicados</strong>
      ${pricing
        .packLines(result)
        .map((line) => `<div>${line.qty} × ${line.label} · ${pricing.formatCLP(line.amount)}</div>`)
        .join("")}
    `;

    const upsell = pricing.upsellMessage(n);
    els.upsell.textContent = upsell;
    els.upsell.classList.toggle("hidden", !upsell);

    els.savings.textContent = result.savings
      ? `Ahorras ${pricing.formatCLP(result.savings)} frente al precio unitario.`
      : "Suma botellas para activar el precio de pack.";
    els.total.textContent = pricing.formatCLP(result.total);
    els.checkout.removeAttribute("aria-disabled");
    els.checkout.classList.remove("is-disabled");
    els.checkout.href = buildWhatsAppUrl();
  }

  function render() {
    PRODUCTS.forEach((product) => {
      document.querySelectorAll(`[data-qty="${product.id}"]`).forEach((node) => {
        node.textContent = String(state.qty[product.id]);
      });
    });
    renderCart();
    if (els.packHint) {
      els.packHint.textContent = state.packHint;
      els.packHint.classList.toggle("hidden", !state.packHint);
    }
  }

  function openDrawer() {
    els.drawer.classList.add("open");
    els.drawerBackdrop.classList.remove("hidden");
    els.drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    els.drawerClose.focus();
  }

  function closeDrawer() {
    els.drawer.classList.remove("open");
    els.drawerBackdrop.classList.add("hidden");
    els.drawer.setAttribute("aria-hidden", "true");
    if (els.ageGate.classList.contains("hidden") && !els.lightbox.classList.contains("open")) {
      document.body.classList.remove("locked");
    }
  }

  function buildWhatsAppUrl() {
    const items = selectedItems();
    const n = totalBottles();
    const result = pricing.optimalPacks(n);
    const fulfillment =
      state.fulfillment === "retiro" ? "Retiro a convenir" : "Despacho a convenir";

    const lines = [
      "Hola LORD BEER, quiero hacer un pedido:",
      "",
      ...items.map((item) => `• ${item.name} × ${item.qty}`),
      "",
      "Packs aplicados:",
      ...pricing.packLines(result).map((line) => `• ${line.qty} × ${line.label} — ${pricing.formatCLP(line.amount)}`),
      "",
      `Total: ${pricing.formatCLP(result.total)}`,
      result.savings ? `Ahorro: ${pricing.formatCLP(result.savings)}` : null,
      `Entrega: ${fulfillment}`,
      state.name.trim() ? `Nombre: ${state.name.trim()}` : null,
      state.sector.trim() ? `Comuna/sector: ${state.sector.trim()}` : null,
      "",
      "Venta exclusiva para mayores de 18 años.",
    ].filter((line) => line !== null);

    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function openLightbox(index) {
    state.galleryIndex = index;
    const item = GALLERY[index];
    els.lightboxImg.hidden = false;
    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = item.alt;
    els.lightboxCaption.textContent = item.caption;
    els.lightbox.classList.add("open");
    document.body.classList.add("locked");
  }

  function closeLightbox() {
    els.lightbox.classList.remove("open");
    if (!els.drawer.classList.contains("open") && els.ageGate.classList.contains("hidden")) {
      document.body.classList.remove("locked");
    }
  }

  function stepLightbox(delta) {
    const next = (state.galleryIndex + delta + GALLERY.length) % GALLERY.length;
    openLightbox(next);
  }

  function unlockAge() {
    localStorage.setItem(AGE_KEY, "yes");
    els.ageGate.classList.add("hidden");
    document.body.classList.remove("locked");
    document.body.classList.remove("age-locked");
  }

  function initAgeGate() {
    if (localStorage.getItem(AGE_KEY) === "yes") {
      els.ageGate.classList.add("hidden");
      document.body.classList.remove("locked", "age-locked");
      return;
    }
    document.body.classList.add("locked", "age-locked");
    els.ageYes.focus();
  }

  function startPack(size) {
    state.packHint = `Arma tu Pack de ${size}: elige ${size} botellas y mezcla sabores libremente. El precio se calcula solo.`;
    document.getElementById("variedades").scrollIntoView({ behavior: "smooth" });
    render();
  }

  function bindEvents() {
    els.ageYes.addEventListener("click", unlockAge);
    els.ageNo.addEventListener("click", function () {
      els.ageDenied.classList.remove("hidden");
      els.ageYes.classList.add("hidden");
      els.ageNo.classList.add("hidden");
    });

    els.filters.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      els.filters.querySelectorAll("[data-filter]").forEach((node) => {
        node.setAttribute("aria-pressed", String(node === btn));
      });
      renderCatalog();
      renderCart();
    });

    document.body.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-action][data-id]");
      if (!btn) return;
      const id = btn.dataset.id;
      const current = state.qty[id] || 0;
      setQty(id, btn.dataset.action === "inc" ? current + 1 : current - 1);
    });

    els.cartBtn.addEventListener("click", openDrawer);
    els.mobileCartBtn.addEventListener("click", openDrawer);
    els.drawerClose.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    els.fulfillment.addEventListener("change", function () {
      state.fulfillment = els.fulfillment.value;
      if (totalBottles()) els.checkout.href = buildWhatsAppUrl();
    });
    els.customerName.addEventListener("input", function () {
      state.name = els.customerName.value;
      if (totalBottles()) els.checkout.href = buildWhatsAppUrl();
    });
    els.customerSector.addEventListener("input", function () {
      state.sector = els.customerSector.value;
      if (totalBottles()) els.checkout.href = buildWhatsAppUrl();
    });

    els.checkout.addEventListener("click", function (event) {
      if (!totalBottles()) {
        event.preventDefault();
        return;
      }
      els.checkout.href = buildWhatsAppUrl();
    });

    document.querySelectorAll("[data-pack]").forEach((btn) => {
      btn.addEventListener("click", function () {
        startPack(Number(btn.dataset.pack));
      });
    });

    document.getElementById("gallery").addEventListener("click", function (event) {
      const btn = event.target.closest("[data-gallery]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.gallery));
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      stepLightbox(-1);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      stepLightbox(1);
    });
    els.lightbox.addEventListener("click", function (event) {
      if (event.target === els.lightbox) closeLightbox();
    });

    els.menuBtn.addEventListener("click", function () {
      const open = els.nav.classList.toggle("open");
      els.menuBtn.setAttribute("aria-expanded", String(open));
    });
    els.nav.addEventListener("click", function () {
      els.nav.classList.remove("open");
      els.menuBtn.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (els.lightbox.classList.contains("open")) closeLightbox();
        else if (els.drawer.classList.contains("open")) closeDrawer();
      }
      if (els.lightbox.classList.contains("open") && event.key === "ArrowRight") stepLightbox(1);
      if (els.lightbox.classList.contains("open") && event.key === "ArrowLeft") stepLightbox(-1);
    });
  }

  function initVideo() {
    if (!els.heroVideo) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      els.heroVideo.removeAttribute("autoplay");
      els.heroVideo.pause();
    }
    els.heroVideo.addEventListener("error", function () {
      els.heroVideo.classList.add("hidden");
    });
  }

  renderCatalog();
  bindEvents();
  initAgeGate();
  initVideo();
  render();

  window.LordBeerApp = {
    state,
    buildWhatsAppUrl,
    totalBottles,
    setQty,
  };
})();
