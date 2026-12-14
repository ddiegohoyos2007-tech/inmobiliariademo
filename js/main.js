/* =========================================================
   Inmobifut · Demo web — lógica de la página
   ========================================================= */

/* ---------- CONFIGURACIÓN: editar aquí ---------- */
const CONFIG = {
  // Número de WhatsApp con código de país, sin "+" ni espacios (DEMO: reemplazar por el real)
  whatsapp: "51900000000",
  telefonoVisible: "+51 9XX XXX XXX",
  email: "contacto@inmobifut.pe",
};

/* ---------- PROPIEDADES (referenciales, basadas en precios de mercado de Cajamarca) ----------
   tipo: terreno | casa | departamento | local
   operacion: Venta | Alquiler
   precio: número en soles (para alquiler, precio mensual)                                    */
const PROPIEDADES = [
  {
    id: "IF-101", tipo: "terreno", operacion: "Venta",
    titulo: "Lote urbano en zona de expansión",
    zona: "Cajamarca", ubicacion: "Av. Atahualpa, salida a Baños del Inca",
    precio: 150000, area: 160,
    desc: "Lote plano con agua, desagüe y luz, cerca de la avenida principal. Listo para construir.",
    feats: [["i-area", "160 m²"], ["i-water", "Agua y luz"], ["i-doc", "Inscrito en SUNARP"]],
    img: "assets/img/avenida-atahualpa.jpg", destacado: "Listo para construir",
  },
  {
    id: "IF-102", tipo: "terreno", operacion: "Venta",
    titulo: "Terreno campestre en Huayrapongo",
    zona: "Llacanora", ubicacion: "Huayrapongo, Llacanora",
    precio: 290000, area: 580,
    desc: "Rodeado de campiña, a 15 minutos de la ciudad. Ideal para casa de campo.",
    feats: [["i-area", "580 m²"], ["i-water", "Agua y luz"], ["i-car", "Acceso vehicular"]],
    img: "assets/img/valle.jpg",
  },
  {
    id: "IF-103", tipo: "terreno", operacion: "Venta",
    titulo: "Terreno plano en El Cerrillo",
    zona: "Baños del Inca", ubicacion: "El Cerrillo, Los Baños del Inca",
    precio: 335000, area: 1000,
    desc: "Terreno de 1,000 m² con frente a trocha carrozable. Buena opción para casa de campo o inversión.",
    feats: [["i-area", "1,000 m²"], ["i-water", "Luz en la zona"], ["i-doc", "Título de propiedad"]],
    img: "assets/img/terreno-campo.jpg", destacado: "Inversión",
  },
  {
    id: "IF-104", tipo: "terreno", operacion: "Venta",
    titulo: "Lotes en Jesús con facilidades de pago",
    zona: "Jesús", ubicacion: "Jesús, Cajamarca",
    precio: 38000, area: 200, desde: true,
    desc: "Lotes desde 200 m² a unos 20 minutos de Cajamarca. Inicial y cuotas a convenir.",
    feats: [["i-area", "Desde 200 m²"], ["i-chart", "Cuotas"], ["i-car", "Acceso por carretera"]],
    img: "assets/img/campina.jpg", destacado: "Facilidades",
  },
  {
    id: "IF-201", tipo: "casa", operacion: "Venta",
    titulo: "Casa de 3 pisos de material noble",
    zona: "Cajamarca", ubicacion: "Barrio San Sebastián, Cajamarca",
    precio: 620000, area: 160,
    desc: "Casa familiar con 280 m² construidos, cochera y azotea. Cerca de colegios y mercados.",
    feats: [["i-bed", "5 dorm."], ["i-bath", "4 baños"], ["i-area", "160 m² terreno"]],
    img: "assets/img/casa-urbana.jpg",
  },
  {
    id: "IF-202", tipo: "casa", operacion: "Venta",
    titulo: "Casa de campo cerca de Otuzco",
    zona: "Baños del Inca", ubicacion: "Otuzco, Los Baños del Inca",
    precio: 260000, area: 750,
    desc: "Casa rústica de piedra y teja en un terreno amplio con árboles y jardín.",
    feats: [["i-bed", "2 dorm."], ["i-bath", "1 baño"], ["i-area", "750 m² terreno"]],
    img: "assets/img/casa-otuzco.jpg", destacado: "Campestre",
  },
  {
    id: "IF-301", tipo: "departamento", operacion: "Venta",
    titulo: "Departamento de estreno con cochera",
    zona: "Cajamarca", ubicacion: "Vía de Evitamiento Norte, Cajamarca",
    precio: 315000, area: 120,
    desc: "Departamento en 3.er piso, con sala-comedor amplia, cocina abierta y cochera.",
    feats: [["i-bed", "3 dorm."], ["i-bath", "2 baños"], ["i-car", "1 cochera"], ["i-area", "120 m²"]],
    img: "assets/img/depa-interior.jpg", destacado: "Estreno",
  },
  {
    id: "IF-401", tipo: "local", operacion: "Alquiler",
    titulo: "Local comercial en el Centro Histórico",
    zona: "Cajamarca", ubicacion: "Centro de Cajamarca",
    precio: 3500, area: 85,
    desc: "Local en primer piso, en calle comercial de alto tránsito peatonal. Ideal para tienda, oficina o consultorio.",
    feats: [["i-area", "85 m²"], ["i-bath", "1 baño"], ["i-eye", "Alta visibilidad"]],
    img: "assets/img/local-centro.jpg",
  },
];

/* ---------- Utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const soles = (n) => "S/ " + n.toLocaleString("en-US");
const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const TIPO_LABEL = { terreno: "Terreno", casa: "Casa", departamento: "Departamento", local: "Local comercial" };
const TIPO_TAG = { terreno: "tag--green", casa: "tag--orange", departamento: "tag--brown", local: "tag--brown" };

/* ---------- Enlaces de WhatsApp y datos de contacto ---------- */
function wireContactLinks(root = document) {
  $$(".js-wa", root).forEach((a) => {
    a.href = waLink(a.dataset.msg || "Hola Junior, vi su página web.");
  });
  $$(".js-phone", root).forEach((a) => (a.textContent = CONFIG.telefonoVisible));
  $$(".js-email", root).forEach((a) => {
    a.textContent = CONFIG.email;
    a.href = "mailto:" + CONFIG.email;
  });
}

/* ---------- Render de tarjetas ---------- */
function cardHTML(p) {
  const precio = p.operacion === "Alquiler"
    ? `${soles(p.precio)}<small>al mes · alquiler</small>`
    : `${p.desde ? "Desde " : ""}${soles(p.precio)}<small>${p.tipo === "terreno" && !p.desde ? "≈ " + soles(Math.round(p.precio / p.area)) + " por m²" : "Venta"}</small>`;
  const msg = `Hola Junior, me interesa la propiedad ${p.id}: "${p.titulo}" (${p.ubicacion}). ¿Me puede dar más información?`;
  return `
  <article class="card" data-tipo="${p.tipo}">
    <div class="card__media">
      <img src="${p.img}" alt="${p.titulo}" loading="lazy">
      <div class="card__tags">
        <span class="tag ${TIPO_TAG[p.tipo]}">${TIPO_LABEL[p.tipo]}</span>
        <span class="tag">${p.operacion}</span>
        ${p.destacado ? `<span class="tag">${p.destacado}</span>` : ""}
      </div>
      <div class="card__price">${precio}</div>
    </div>
    <div class="card__body">
      <h3 class="card__title">${p.titulo}</h3>
      <p class="card__loc"><svg class="ico"><use href="#i-pin"/></svg> ${p.ubicacion}</p>
      <p class="card__desc">${p.desc}</p>
      <div class="card__feats">
        ${p.feats.map(([i, t]) => `<span><svg class="ico"><use href="#${i}"/></svg>${t}</span>`).join("")}
      </div>
      <a class="btn btn--outline btn--block card__cta" href="${waLink(msg)}" target="_blank" rel="noopener">
        <svg class="ico"><use href="#i-whatsapp"/></svg> Consultar · ${p.id}
      </a>
    </div>
  </article>`;
}

const state = { tipo: "todos", zona: "todas", precio: 0 };

function renderListings() {
  const grid = $("#listingsGrid");
  const list = PROPIEDADES.filter((p) =>
    (state.tipo === "todos" || p.tipo === state.tipo) &&
    (state.zona === "todas" || p.zona === state.zona) &&
    (!state.precio || p.precio <= state.precio)
  );
  grid.innerHTML = list.map(cardHTML).join("");
  $$(".card", grid).forEach((c, i) => (c.style.animationDelay = `${Math.min(i, 6) * 60}ms`));
  $("#listingsEmpty").hidden = list.length > 0;

  $$(".chip").forEach((c) => {
    const on = c.dataset.filter === state.tipo;
    c.classList.toggle("is-active", on);
    c.setAttribute("aria-selected", on);
  });
}

function setTipo(tipo) {
  state.tipo = tipo;
  const sel = $('#searchForm [name="tipo"]');
  if (sel) sel.value = tipo;
  renderListings();
}

/* ---------- Eventos ---------- */
document.addEventListener("DOMContentLoaded", () => {
  wireContactLinks();
  renderListings();
  $("#year").textContent = new Date().getFullYear();

  // Chips de filtro
  $$(".chip").forEach((c) => c.addEventListener("click", () => setTipo(c.dataset.filter)));

  // Enlaces que filtran (servicios, footer)
  $$(".js-filter-link").forEach((a) =>
    a.addEventListener("click", () => {
      state.zona = "todas"; state.precio = 0;
      $('#searchForm [name="zona"]').value = "todas";
      $('#searchForm [name="precio"]').value = "0";
      setTipo(a.dataset.filter);
    })
  );

  // Buscador del hero
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    state.tipo = f.get("tipo");
    state.zona = f.get("zona");
    state.precio = Number(f.get("precio"));
    renderListings();
    $("#propiedades").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // Navegación: sombra al hacer scroll + menú móvil
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    $("use", toggle).setAttribute("href", open ? "#i-close" : "#i-menu");
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Sección actual en el menú
  const links = $$("#navLinks a[href^='#']:not(.btn)");
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  // Animación de aparición
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });

  // Formulario de contacto → WhatsApp
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const nombre = form.nombre;
    if (!nombre.value.trim()) {
      nombre.classList.add("is-invalid");
      nombre.focus();
      return;
    }
    nombre.classList.remove("is-invalid");
    const f = new FormData(form);
    const msg =
      `Hola Junior, soy ${f.get("nombre").trim()}.` +
      `\nMe interesa: ${f.get("interes")}.` +
      (f.get("mensaje").trim() ? `\n${f.get("mensaje").trim()}` : "") +
      (f.get("celular").trim() ? `\nMi celular: ${f.get("celular").trim()}` : "");
    window.open(waLink(msg), "_blank", "noopener");
  });
  $("#contactForm [name='nombre']").addEventListener("input", (e) => e.target.classList.remove("is-invalid"));
});
