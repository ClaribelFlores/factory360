/* TÍTULO: Lógica principal de FACTORY 360 */
function leerStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function guardarStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

let catalogoMotos = leerStorage(STORAGE_KEYS.MOTOS, catalogoMotosBase);
let sesionActiva = leerStorage(STORAGE_KEYS.SESSION, { loggedIn: false, role: "USUARIO", user: "usuario" });
let favoritosPorRol = leerStorage(STORAGE_KEYS.FAVS_BY_ROLE, { USUARIO: [1], ADMIN: [1, 2] });
let consultasGuardadas = leerStorage(STORAGE_KEYS.CONSULTAS, []);
const categoriasDisponibles = ["Naked", "Adventure", "CUB", "Urbana", "Sport", "Trail"];

let monedaActual = 'ARS';
let viendoSoloFavoritosCatalogo = false;
let categoriaActiva = null;
let startIndex = 0;
let modeloSeleccionadoId = catalogoMotos[0].id;
let apartadoSeleccionadoIndex = null;
let subItemIndex = 0;
let visor360Abierto = false;
let modoFavoritoExpandido = false;

function getFavoritosActuales() {
  const r = sesionActiva.role || "USUARIO";
  if (!Array.isArray(favoritosPorRol[r])) favoritosPorRol[r] = [];
  return favoritosPorRol[r];
}

function actualizarInterfazRol() {
  const roleBadgeBtn = document.getElementById('roleBadgeBtn');
  const adminLiveBar = document.getElementById('adminLiveBar');
  const historialBox = document.getElementById('consultasHistorialBox');
  const rol = (sesionActiva && sesionActiva.role) || 'USUARIO';

  if (roleBadgeBtn) roleBadgeBtn.textContent = rol;

  if (rol === 'ADMIN') {
    if (adminLiveBar) adminLiveBar.classList.add('visible');
    if (historialBox) historialBox.classList.add('visible');
    poblarSelectAdmin();
  } else {
    if (adminLiveBar) adminLiveBar.classList.remove('visible');
    if (historialBox) historialBox.classList.remove('visible');
  }

  const garageCount = document.getElementById('garageCount');
  if (garageCount) garageCount.innerText = getFavoritosActuales().length;

  renderHistorialConsultas();
}

/* --- SECUENCIA SPLASH --- */
const splashScreen = document.getElementById('splashScreen');
const splashStageImg = document.getElementById('splashStageImg');
let splashTimers = [];

function limpiarTimersSplash() {
  splashTimers.forEach(id => clearTimeout(id));
  splashTimers = [];
}
function resetearAnimacionControles() {
  const items = [
    document.getElementById('loginUserInput'),
    document.getElementById('loginPassInput'),
    document.getElementById('loginForgotWrap'),
    document.getElementById('btnSubmitLogin')
  ];
  items.forEach(el => el.classList.remove('entered'));
}
function iniciarSecuenciaSplash() {
  limpiarTimersSplash();
  resetearAnimacionControles();
  document.getElementById('loginErrorMsg').textContent = "";
  splashScreen.classList.remove('hidden', 'phase-login');
  splashStageImg.dataset.fb1 = "";
  splashStageImg.dataset.fb2 = "";
  splashStageImg.classList.add('is-logo');
  splashStageImg.onerror = function() {
    if (!this.dataset.fb1) {
      this.dataset.fb1 = "1";
      this.src = "logo.png";
    } else if (!this.dataset.fb2) {
      this.dataset.fb2 = "1";
      this.src = "img/logo.png";
    }
  };
  splashStageImg.src = "assets/logo/logo.png";

  const t1 = setTimeout(() => {
    splashStageImg.classList.remove('is-logo');
    splashStageImg.dataset.fb1 = "";
    splashStageImg.dataset.fb2 = "";
    splashStageImg.onerror = function() {
      if (!this.dataset.fb1) {
        this.dataset.fb1 = "1";
        this.src = "inicio.png";
      } else if (!this.dataset.fb2) {
        this.dataset.fb2 = "1";
        this.src = "img/inicio.png";
      }
    };
    splashStageImg.src = "assets/logo/inicio.png";
  }, 2200);

  const t2 = setTimeout(() => {
    splashScreen.classList.add('phase-login');
    const ordenEntrada = [
      document.getElementById('loginUserInput'),
      document.getElementById('loginPassInput'),
      document.getElementById('loginForgotWrap'),
      document.getElementById('btnSubmitLogin')
    ];
    ordenEntrada.forEach((el, idx) => {
      const tStep = setTimeout(() => {
        el.classList.add('entered');
      }, idx * 180);
      splashTimers.push(tStep);
    });
  }, 3200);
  splashTimers.push(t1, t2);
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const userVal = document.getElementById('loginUserInput').value.trim().toLowerCase();
  const passVal = document.getElementById('loginPassInput').value.trim();
  const errorEl = document.getElementById('loginErrorMsg');
  const cuenta = cuentasDemo[userVal];
  if (!cuenta || cuenta.pass !== passVal) {
    errorEl.textContent = "Dato ingresado Incorrecto";
    return;
  }
  errorEl.textContent = "";
  sesionActiva = { loggedIn: true, role: cuenta.role, user: userVal };
  guardarStorage(STORAGE_KEYS.SESSION, sesionActiva);
  actualizarInterfazRol();
  renderCatalogo();
  splashScreen.classList.add('hidden');
});

/* --- MODAL RECUPERAR CONTRASEÑA --- */
const recoveryModal = document.getElementById('recoveryModal');
document.getElementById('btnForgotPassword').addEventListener('click', () => {
  document.getElementById('recoveryInput').value = "";
  document.getElementById('recoveryFeedback').textContent = "";
  recoveryModal.classList.add('open');
});
document.getElementById('btnCloseRecovery').addEventListener('click', () => {
  recoveryModal.classList.remove('open');
});
document.getElementById('btnConfirmRecovery').addEventListener('click', () => {
  const val = document.getElementById('recoveryInput').value.trim();
  const fb = document.getElementById('recoveryFeedback');
  if (!val) {
    fb.className = "form-feedback-error";
    fb.textContent = "Dato ingresado Incorrecto";
    return;
  }
  fb.className = "form-feedback-ok";
  fb.textContent = `Aviso de recuperación generado para "${val}".`;
});
const btnOpenLoginScreen = document.getElementById('btnOpenLoginScreen');
if (btnOpenLoginScreen) {
  btnOpenLoginScreen.addEventListener('click', iniciarSecuenciaSplash);
}

const roleBadgeBtn = document.getElementById('roleBadgeBtn');
if (roleBadgeBtn) {
  roleBadgeBtn.addEventListener('click', iniciarSecuenciaSplash);
}
/* --- ADMIN EN VIVO --- */
function poblarSelectAdmin() {
  const sel = document.getElementById('adminSelectMoto');
  if (!sel) return;
  sel.innerHTML = catalogoMotos.map(m => `<option value="${m.id}">${m.modelo}</option>`).join('');
  cargarValoresAdmin();
}
function cargarValoresAdmin() {
  const sel = document.getElementById('adminSelectMoto');
  const moto = catalogoMotos.find(m => m.id === Number(sel.value)) || catalogoMotos[0];
  if (!moto) return;
  document.getElementById('adminPrecioARS').value = moto.precioARS;
  document.getElementById('adminPrecioUSD').value = moto.precioUSD;
}
const adminSelectMoto = document.getElementById('adminSelectMoto');
if (adminSelectMoto) {
  adminSelectMoto.addEventListener('change', cargarValoresAdmin);
}

const adminPriceForm = document.getElementById('adminPriceForm');
if (adminPriceForm) {
  adminPriceForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const sel = document.getElementById('adminSelectMoto');
    const arsEl = document.getElementById('adminPrecioARS');
    const usdEl = document.getElementById('adminPrecioUSD');
    const msg = document.getElementById('adminFeedbackMsg');
    if (!sel || !arsEl || !usdEl || !msg) return;

    const id = Number(sel.value);
    const ars = Number(arsEl.value);
    const usd = Number(usdEl.value);
    if (!ars || ars <= 0 || !usd || usd <= 0) {
      msg.className = 'form-feedback-error';
      msg.textContent = 'Dato ingresado Incorrecto';
      return;
    }

    catalogoMotos = catalogoMotos.map(m => m.id === id ? { ...m, precioARS: ars, precioUSD: usd } : m);
    guardarStorage(STORAGE_KEYS.MOTOS, catalogoMotos);
    msg.className = 'form-feedback-ok';
    msg.textContent = 'Precios guardados en localStorage.';
    renderCatalogo();
  });
}
document.getElementById('btnResetDemoData').addEventListener('click', () => {
  catalogoMotos = JSON.parse(JSON.stringify(catalogoMotosBase));
  favoritosPorRol = { USUARIO: [1], ADMIN: [1, 2] };
  consultasGuardadas = [];
  guardarStorage(STORAGE_KEYS.MOTOS, catalogoMotos);
  guardarStorage(STORAGE_KEYS.FAVS_BY_ROLE, favoritosPorRol);
  guardarStorage(STORAGE_KEYS.CONSULTAS, consultasGuardadas);
  actualizarInterfazRol();
  renderCatalogo();
  renderHistorialConsultas();
  document.getElementById('adminFeedbackMsg').className = "form-feedback-ok";
  document.getElementById('adminFeedbackMsg').textContent = "Datos demo restaurados.";
});

/* --- COTIZACIÓN, ICONOS Y CATÁLOGO --- */
const formatARS = (num) => '$ ' + Number(num).toLocaleString('es-AR') + ' ARS';
const formatUSD = (num) => 'USD $ ' + Number(num).toLocaleString('en-US');
function obtenerPrecioActivo(moto) {
  return monedaActual === 'ARS' ? formatARS(moto.precioARS) : formatUSD(moto.precioUSD);
}
function obtenerUrlVisor360(moto) {
  const numeroModelo = moto.carpetaNumero || moto.id || 1;
  return moto.configuracion360?.visorUrl || `${RUTA_VISOR_360_BASE}?modelo=${numeroModelo}`;
}
function obtenerIconoContornoRojo(tipo) {
  switch (tipo) {
    case "tecnologia":
      return `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`;
    case "motor":
      return `<svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>`;
    case "transmision":
      return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`;
    case "seguridad":
      return `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>`;
    case "suspension":
      return `<svg viewBox="0 0 24 24"><path d="M6 4h12"></path><path d="M6 20h12"></path><polyline points="8 7 16 10 8 13 16 16 8 17"></polyline></svg>`;
    case "frenos":
      return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="3" x2="12" y2="8"></line><line x1="12" y1="16" x2="12" y2="21"></line></svg>`;
    case "tanque":
      return `<svg viewBox="0 0 24 24"><path d="M4 13c0-3.5 3.5-6 8-6s8 2.5 8 6v4H4v-4z"></path><line x1="9" y1="7" x2="15" y2="7"></line></svg>`;
    case "diseno":
      return `<svg viewBox="0 0 24 24"><polygon points="12 2 19 8.5 16 21 8 21 5 8.5 12 2"></polygon><line x1="12" y1="2" x2="12" y2="21"></line></svg>`;
    case "confort":
      return `<svg viewBox="0 0 24 24"><path d="M4 15h16"></path><path d="M6 15v-4a6 6 0 0 1 12 0v4"></path><path d="M8 15v4"></path><path d="M16 15v4"></path></svg>`;
    case "motor_transmision":
      return `<svg viewBox="0 0 24 24"><circle cx="9" cy="12" r="4"></circle><circle cx="17" cy="12" r="3"></circle><line x1="13" y1="12" x2="14" y2="12"></line></svg>`;
    case "practicidad":
    default:
      return `<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2"></rect><path d="M8 6V4h8v2"></path><line x1="12" y1="10" x2="12" y2="15"></line><line x1="9.5" y1="12.5" x2="14.5" y2="12.5"></line></svg>`;
  }
}

function getMotosFiltradas() {
  const searchEl = document.getElementById('searchInput');
  const filtroTexto = searchEl ? searchEl.value.trim().toLowerCase() : '';
  return catalogoMotos.filter(moto => {
    const coincideTexto = !filtroTexto ||
      moto.modelo.toLowerCase().includes(filtroTexto) ||
      moto.segmento.toLowerCase().includes(filtroTexto) ||
      moto.categorias.some(c => c.toLowerCase().includes(filtroTexto));
    const coincideCategoria = !categoriaActiva ||
      moto.categorias.includes(categoriaActiva);
    return coincideTexto && coincideCategoria;
  });
}

function actualizarCabeceraModelos() {
  const heading = document.getElementById('modelsPanelHeading');
  const btnGarageHeader = document.getElementById('btnGarageHeader');

  if (viendoSoloFavoritosCatalogo) {
    if (heading) heading.textContent = 'FAVORITOS';
    if (btnGarageHeader) btnGarageHeader.classList.add('active-mode');
  } else {
    if (heading) heading.textContent = 'MODELOS';
    if (btnGarageHeader) btnGarageHeader.classList.remove('active-mode');
  }
}

function renderCatalogo() {
  actualizarCabeceraModelos();
  const favs = getFavoritosActuales();
  const garageCount = document.getElementById('garageCount');
  if (garageCount) garageCount.innerText = favs.length;

  if (typeof renderCarruselModelos === 'function') {
    renderCarruselModelos(categoriaActiva);
  }
}

function renderVisor360EmbedHTML(moto, extraClass = '') {
  const srcVisor = obtenerUrlVisor360(moto);
  return `
    <div class="viewer-container open ${extraClass}" id="visor360Box">
      <h3>Visor 360° · ${moto.modelo}</h3>
      <div class="visor-360-iframe-box">
        <iframe
          id="visor360Iframe"
          class="visor-360-iframe"
          src="${srcVisor}"
          title="Visor 360° ${moto.modelo}"
          loading="lazy">
        </iframe>
      </div>
    </div>
  `;
}

function renderDetalleModelo() {
  const moto = catalogoMotos.find(m => m.id === modeloSeleccionadoId) || catalogoMotos[0];
  const container = document.getElementById('modelDetailContainer');
  const imagenPortadaEng = moto.imagenIngenieria || moto.imagen;
  const fallbackPortadaEng = moto.fallbackImagenIngenieria || moto.fallbackImagen;

  if (modoFavoritoExpandido) {
    const apartadosAbiertosHTML = moto.apartadosIngenieria.map((apartado, idx) => {
      const items = apartado.items || [];
      const activeSubIdx = subItemIndex % Math.max(items.length, 1);
      const itemActual = items[activeSubIdx] || {
        subtitulo: apartado.titulo.toUpperCase(),
        detalle: apartado.explicacion,
        imagen: imagenPortadaEng,
        fallbackImagen: fallbackPortadaEng
      };
      const tieneBucle = items.length >= 2;
      const imgSrc = itemActual.imagen || imagenPortadaEng;
      const imgFallback = itemActual.fallbackImagen || fallbackPortadaEng;
      return `
        <div class="fav-section-block">
          <h3 class="fav-section-title-outside">${apartado.titulo}</h3>
          <div class="selected-pillar-panel stacked-open">
            <img src="${imgSrc}" alt="${moto.modelo} - ${itemActual.subtitulo}" class="pillar-bg-photo" onerror="this.src='${imgFallback}'">
            <div class="pillar-full-height-gray-band">
              <div class="pillar-right-bottom-info">
                <div class="pillar-nav-text-row">
                  <div class="pillar-text-content">
                    <h4 class="pillar-wide-italic-title">${itemActual.subtitulo}</h4>
                    <p class="pillar-transparent-copy">${itemActual.detalle}</p>
                  </div>
                  ${tieneBucle ? `
                    <button type="button" class="pillar-thin-arrow" onclick="cambiarSubItemEnModoFavorito(${idx}, 1)" title="Siguiente">
                      <svg viewBox="0 0 24 24">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="engineering-top-header">
        <h2 class="engineering-main-title">INGENIERÍA</h2>
        <button class="btn-back-catalog" onclick="volverACatalogo()">← Volver a Modelos</button>
      </div>
      <div class="fav-hero-eng-banner">
        <img src="${imagenPortadaEng}" alt="${moto.modelo}" class="fav-hero-eng-img" onerror="this.src='${fallbackPortadaEng}'">
        <div class="fav-hero-eng-scrim"></div>
        <div class="fav-hero-eng-content">
          <div class="eng-model-thin-label">${moto.modelo}</div>
          <p class="eng-catchphrase">${moto.fraseLlamativa}</p>
          <p class="eng-model-summary">${moto.descripcion}</p>
        </div>
      </div>
      ${renderVisor360EmbedHTML(moto, 'top-priority')}
      <div class="fav-expanded-stack">
        ${apartadosAbiertosHTML}
      </div>
    `;
    return;
  }

  const apartadosHTML = moto.apartadosIngenieria.map((item, idx) => {
    const isActive = apartadoSeleccionadoIndex === idx;
    return `
      <button type="button" class="eng-pillar-btn ${isActive ? 'active' : ''}" onclick="seleccionarApartadoIngenieria(${idx})">
        <div class="eng-outline-icon-box">
          ${obtenerIconoContornoRojo(item.tipo)}
        </div>
        <div class="eng-pillar-text">
          <h3>${item.titulo}</h3>
          <p>${item.explicacion}</p>
        </div>
      </button>
    `;
  }).join('');

  const apartadoActual = apartadoSeleccionadoIndex !== null
    ? moto.apartadosIngenieria[apartadoSeleccionadoIndex]
    : null;
  const itemsApartado = apartadoActual ? apartadoActual.items : [];
  const itemActual = itemsApartado.length > 0
    ? itemsApartado[subItemIndex % itemsApartado.length]
    : null;
  const tieneBucleDerecha = itemsApartado.length >= 2;
  const imagenActual = (itemActual && itemActual.imagen) ? itemActual.imagen : moto.imagen;
  const fallbackActual = (itemActual && itemActual.fallbackImagen) ? itemActual.fallbackImagen : moto.fallbackImagen;

  container.innerHTML = `
    <div class="engineering-top-header">
      <h2 class="engineering-main-title">INGENIERÍA</h2>
      <button class="btn-back-catalog" onclick="volverACatalogo()">← Volver a Modelos</button>
    </div>
    <div class="engineering-horizontal-card">
      <div class="eng-badges-column">
        ${apartadosHTML}
      </div>
      <div class="eng-showcase-right">
        <img src="${imagenPortadaEng}" alt="${moto.modelo}" class="eng-moto-bg-img" onerror="this.src='${fallbackPortadaEng}'">
        <div class="eng-showcase-overlay"></div>
        <div class="eng-showcase-content">
          <div class="eng-model-thin-label">${moto.modelo}</div>
          <p class="eng-catchphrase">${moto.fraseLlamativa}</p>
          <p class="eng-model-summary">${moto.descripcion}</p>
          <div class="eng-cta-row">
            <button type="button" class="btn-visor-360-box" onclick="abrirVisor360()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                <path d="M16 16h5v5"></path>
              </svg>
              <span>Visor 360</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="selected-pillar-panel ${(apartadoActual && itemActual) ? 'open' : ''}" id="pillarDetailPanel">
      ${(apartadoActual && itemActual) ? `
        <img src="${imagenActual}" alt="${moto.modelo} - ${itemActual.subtitulo}" class="pillar-bg-photo" onerror="this.src='${fallbackActual}'">
        <div class="pillar-full-height-gray-band">
          <div class="pillar-top-row">
            <span class="pillar-red-tag"><span>${apartadoActual.titulo.toUpperCase()}</span></span>
            <button type="button" class="pillar-close-btn" onclick="cerrarApartadoIngenieria()">Cerrar</button>
          </div>
          <div class="pillar-right-bottom-info">
            <div class="pillar-nav-text-row">
              <div class="pillar-text-content">
                <h3 class="pillar-wide-italic-title">${itemActual.subtitulo}</h3>
                <p class="pillar-transparent-copy">${itemActual.detalle}</p>
              </div>
              ${tieneBucleDerecha ? `
                <button type="button" class="pillar-thin-arrow" onclick="cambiarSubItem(1)" title="Siguiente">
                  <svg viewBox="0 0 24 24">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
    <div class="viewer-container ${visor360Abierto ? 'open' : ''}" id="visor360Box">
      <h3>Visor 360° · ${moto.modelo}</h3>
      <div class="visor-360-iframe-box">
        <iframe
          id="visor360Iframe"
          class="visor-360-iframe"
          src="${obtenerUrlVisor360(moto)}"
          title="Visor 360° ${moto.modelo}"
          loading="lazy">
        </iframe>
      </div>
    </div>
  `;
}

function abrirIngenieriaFormatoFavorito(id) {
  modeloSeleccionadoId = id;
  apartadoSeleccionadoIndex = null;
  subItemIndex = 0;
  visor360Abierto = true;
  modoFavoritoExpandido = true;
  renderDetalleModelo();
  document.getElementById('ingenieria').scrollIntoView({ behavior: 'smooth' });
}
function cambiarSubItemEnModoFavorito(_apartadoIdx, delta) {
  subItemIndex = Math.max(0, subItemIndex + delta);
  renderDetalleModelo();
}
function seleccionarApartadoIngenieria(idx) {
  modoFavoritoExpandido = false;
  if (apartadoSeleccionadoIndex === idx) {
    apartadoSeleccionadoIndex = null;
    subItemIndex = 0;
  } else {
    apartadoSeleccionadoIndex = idx;
    subItemIndex = 0;
  }
  renderDetalleModelo();
  if (apartadoSeleccionadoIndex !== null) {
    const panel = document.getElementById('pillarDetailPanel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
function cambiarSubItem(delta) {
  const moto = catalogoMotos.find(m => m.id === modeloSeleccionadoId) || catalogoMotos[0];
  if (apartadoSeleccionadoIndex === null) return;
  const items = moto.apartadosIngenieria[apartadoSeleccionadoIndex].items || [];
  if (items.length <= 1) return;
  subItemIndex = (subItemIndex + delta + items.length) % items.length;
  renderDetalleModelo();
}
function cerrarApartadoIngenieria() {
  apartadoSeleccionadoIndex = null;
  subItemIndex = 0;
  renderDetalleModelo();
}
function abrirVisor360() {
  modoFavoritoExpandido = false;
  visor360Abierto = true;
  renderDetalleModelo();
  const visor = document.getElementById('visor360Box');
  if (visor) visor.scrollIntoView({ behavior: 'smooth' });
}
function abrirVisor360Modelo(id) {
  modeloSeleccionadoId = id;
  apartadoSeleccionadoIndex = null;
  subItemIndex = 0;
  modoFavoritoExpandido = false;
  visor360Abierto = true;
  renderDetalleModelo();
  const visor = document.getElementById('visor360Box');
  if (visor) visor.scrollIntoView({ behavior: 'smooth' });
  else document.getElementById('ingenieria').scrollIntoView({ behavior: 'smooth' });
}
function conocerMasModelo(id) {
  modeloSeleccionadoId = id;
  apartadoSeleccionadoIndex = null;
  subItemIndex = 0;
  modoFavoritoExpandido = false;
  visor360Abierto = true;
  renderDetalleModelo();
  document.getElementById('ingenieria').scrollIntoView({ behavior: 'smooth' });
}
function volverACatalogo() {
  modoFavoritoExpandido = false;
  document.getElementById('modelos').scrollIntoView({ behavior: 'smooth' });
}
function filtrarPorCategoria(segmento, btnEl) {
  viendoSoloFavoritosCatalogo = false;
  if (categoriaActiva === segmento) {
    categoriaActiva = null;
    if (btnEl) btnEl.classList.remove('active');
    if (typeof window.actualizarEncabezadoCarrusel === 'function') {
      window.actualizarEncabezadoCarrusel(null);
    }
  } else {
    categoriaActiva = segmento;
    document.querySelectorAll('.category-tile').forEach(tile => tile.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    if (typeof window.actualizarEncabezadoCarrusel === 'function') {
      window.actualizarEncabezadoCarrusel(segmento);
    }
  }
  startIndex = 0;
  renderCatalogo();
}
function seleccionarCategoriaDesdeBuscador(segmento) {
  viendoSoloFavoritosCatalogo = false;
  categoriaActiva = segmento;
  startIndex = 0;
  document.querySelectorAll('.category-tile').forEach(tile => {
    tile.classList.toggle('active', tile.dataset.segmento === segmento);
  });
  renderCatalogo();
  ocultarSugerencias();
  document.getElementById('modelos').scrollIntoView({ behavior: 'smooth' });
}
function resetFiltros() {
  viendoSoloFavoritosCatalogo = false;
  categoriaActiva = null;
  startIndex = 0;
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.category-tile').forEach(tile => tile.classList.remove('active'));
  ocultarSugerencias();
  renderCatalogo();
}

document.getElementById('btnPrevMoto').addEventListener('click', () => {
  const filtradas = getMotosFiltradas();
  if (filtradas.length > 0) {
    startIndex = (startIndex - 1 + filtradas.length) % filtradas.length;
    renderCatalogo();
  }
});
document.getElementById('btnNextMoto').addEventListener('click', () => {
  const filtradas = getMotosFiltradas();
  if (filtradas.length > 0) {
    startIndex = (startIndex + 1) % filtradas.length;
    renderCatalogo();
  }
});
window.addEventListener('resize', renderCatalogo);

function toggleGarage(id) {
  const rol = sesionActiva.role || "USUARIO";
  const actual = getFavoritosActuales();
  if (actual.includes(id)) {
    favoritosPorRol[rol] = actual.filter(item => item !== id);
  } else {
    favoritosPorRol[rol] = [...actual, id];
  }
  guardarStorage(STORAGE_KEYS.FAVS_BY_ROLE, favoritosPorRol);
  document.getElementById('garageCount').innerText = favoritosPorRol[rol].length;
  if (viendoSoloFavoritosCatalogo && favoritosPorRol[rol].length === 0) {
    viendoSoloFavoritosCatalogo = false;
  }
  renderCatalogo();
}
const btnGarageHeader = document.getElementById('btnGarageHeader');
if (btnGarageHeader) {
  btnGarageHeader.addEventListener('click', () => {
    viendoSoloFavoritosCatalogo = !viendoSoloFavoritosCatalogo;
    startIndex = 0;
    renderCatalogo();
    const modelosEl = document.getElementById('modelos');
    if (modelosEl) {
      modelosEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

const btnARS = document.getElementById('btnARS');
const btnUSD = document.getElementById('btnUSD');

if (btnARS) {
  btnARS.addEventListener('click', () => {
    monedaActual = 'ARS';
    btnARS.classList.add('active');
    if (btnUSD) btnUSD.classList.remove('active');
    renderCatalogo();
    renderDetalleModelo();
  });
}

if (btnUSD) {
  btnUSD.addEventListener('click', () => {
    monedaActual = 'USD';
    btnUSD.classList.add('active');
    if (btnARS) btnARS.classList.remove('active');
    renderCatalogo();
    renderDetalleModelo();
  });
}

/* --- BUSCADOR --- */
const btnToggleSearch = document.getElementById('btnToggleSearch');
const searchInputBox = document.getElementById('searchInputBox');
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const searchWrapper = document.getElementById('searchWrapper');

function ocultarSugerencias() {
  if (!searchSuggestions) return;
  searchSuggestions.innerHTML = '';
  searchSuggestions.classList.remove('show');
}
function esCoincidenciaEspecifica(nombreModelo, consulta) {
  const palabras = nombreModelo.toLowerCase().split(/[\s-]+/);
  return palabras.some(p => p.startsWith(consulta));
}
function renderSugerencias() {
  if (!searchInput || !searchSuggestions) return;
  const texto = searchInput.value.trim().toLowerCase();
  searchSuggestions.innerHTML = '';
  if (texto.length < 1) {
    ocultarSugerencias();
    return;
  }
  // ... el resto de la función queda igual
  const especificos = texto.length > 2
    ? catalogoMotos.filter(moto => esCoincidenciaEspecifica(moto.modelo, texto))
    : [];
  const relacionados = catalogoMotos.filter(moto =>
    !especificos.some(esp => esp.id === moto.id) &&
    (
      moto.modelo.toLowerCase().includes(texto) ||
      moto.segmento.toLowerCase().includes(texto) ||
      moto.categorias.some(c => c.toLowerCase().includes(texto))
    )
  );
  const categoriasRelacionadas = categoriasDisponibles.filter(cat =>
    cat.toLowerCase().includes(texto)
  );
  if (especificos.length === 0 && relacionados.length === 0 && categoriasRelacionadas.length === 0) {
    ocultarSugerencias();
    return;
  }
  if (especificos.length > 0) {
    const lblEsp = document.createElement('div');
    lblEsp.className = 'suggestions-section-label';
    lblEsp.textContent = 'Modelos específicos';
    searchSuggestions.appendChild(lblEsp);
    especificos.forEach(moto => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suggestion-item';
      btn.textContent = moto.modelo;
      btn.addEventListener('click', () => {
        searchInput.value = moto.modelo;
        ocultarSugerencias();
        conocerMasModelo(moto.id);
      });
      searchSuggestions.appendChild(btn);
    });
  }
  if (relacionados.length > 0 || categoriasRelacionadas.length > 0) {
    const similarBox = document.createElement('div');
    similarBox.className = 'suggestions-similar-box';
    const lblSim = document.createElement('div');
    lblSim.className = 'suggestions-section-label';
    lblSim.textContent = 'Relacionados';
    similarBox.appendChild(lblSim);
    relacionados.forEach(moto => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suggestion-item';
      btn.textContent = `${moto.modelo} · ${moto.segmento}`;
      btn.addEventListener('click', () => {
        searchInput.value = moto.modelo;
        ocultarSugerencias();
        conocerMasModelo(moto.id);
      });
      similarBox.appendChild(btn);
    });
    categoriasRelacionadas.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suggestion-item';
      btn.textContent = `Categoría: ${cat.toUpperCase()}`;
      btn.addEventListener('click', () => {
  if (searchInput) searchInput.value = cat;
  seleccionarCategoriaDesdeBuscador(cat);
});
      similarBox.appendChild(btn);
    });
    if (searchSuggestions) {
  searchSuggestions.appendChild(similarBox);
}
}
if (searchSuggestions) {
  searchSuggestions.classList.add('show');
}
}
if (btnToggleSearch) {
  btnToggleSearch.addEventListener('click', () => {
    if (searchInputBox) searchInputBox.classList.toggle('open');
    if (searchInputBox && searchInputBox.classList.contains('open')) {
      if (searchInput) searchInput.focus();
      renderSugerencias();
    } else {
      ocultarSugerencias();
    }
  });
}
if (searchInput) {
  searchInput.addEventListener('input', () => {
    viendoSoloFavoritosCatalogo = false;
    startIndex = 0;
    renderCatalogo();
    renderSugerencias();
  });
}
document.addEventListener('click', (e) => {
  if (searchWrapper && !searchWrapper.contains(e.target)) ocultarSugerencias();
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(item => item.classList.remove('active'));
    this.classList.add('active');
  });
});

/* --- CONTACTO Y FORMULARIO TÉCNICO --- */
document.getElementById('btnCopyEmail').addEventListener('click', async () => {
  const notice = document.getElementById('channelActionNotice');
  try {
    await navigator.clipboard.writeText(EMAIL_CONTACTO);
  } catch {}
  notice.textContent = `Correo ${EMAIL_CONTACTO} listo para usar.`;
});

const btnAbrirForm = document.getElementById('btnAbrirForm');
const btnVolverCanales = document.getElementById('btnVolverCanales');
const landingContacto = document.getElementById('contacto-landing');
const formView = document.getElementById('contacto-form-view');

if (btnAbrirForm && landingContacto && formView) {
  btnAbrirForm.addEventListener('click', () => {
    landingContacto.style.display = 'none';
    formView.style.display = 'block';
    renderHistorialConsultas();
    formView.scrollIntoView({ behavior: 'smooth' });
  });
}

if (btnVolverCanales && formView && landingContacto) {
  btnVolverCanales.addEventListener('click', () => {
    formView.style.display = 'none';
    landingContacto.style.display = 'block';
    landingContacto.scrollIntoView({ behavior: 'smooth' });
  });
}
function renderHistorialConsultas() {
  const box = document.getElementById('consultasHistorialBox');
  const list = document.getElementById('consultasHistorialList');
  if (!box || !list) return;
  if ((sesionActiva.role || "USUARIO") !== "ADMIN") {
    box.classList.remove('visible');
    return;
  }
  box.classList.add('visible');
  if (!consultasGuardadas.length) {
    list.innerHTML = `<p style="color: var(--gris-texto); font-size: 0.82rem;">Todavía no hay consultas guardadas.</p>`;
    return;
  }
  list.innerHTML = consultasGuardadas.map(c => `
    <div class="consulta-item-card">
      <strong>${c.nombre}</strong> · <span>${c.vehiculo}</span> (${c.motivo})<br>
      <span style="color:#A1A1AA;">${c.fecha}</span> — ${c.mensaje}
    </div>
  `).join('');
}
document.getElementById('techForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('inputNombreCliente').value.trim();
  const vehiculo = document.getElementById('selectVehiculo').value.trim();
  const motivo = document.getElementById('selectMotivo').value.trim();
  const mensaje = document.getElementById('inputConsultaMensaje').value.trim();
  const feedback = document.getElementById('techFormFeedback');
  if (!nombre || !vehiculo || !motivo || !mensaje) {
    feedback.className = "form-feedback-error";
    feedback.textContent = "Dato ingresado Incorrecto";
    return;
  }
  const nuevaConsulta = {
    nombre,
    vehiculo,
    motivo,
    mensaje,
    fecha: new Date().toLocaleString('es-AR')
  };
  consultasGuardadas = [nuevaConsulta, ...consultasGuardadas];
  guardarStorage(STORAGE_KEYS.CONSULTAS, consultasGuardadas);
  feedback.className = "form-feedback-ok";
  feedback.textContent = "Consulta guardada correctamente en localStorage.";
  const asunto = encodeURIComponent(`Consulta ${motivo} - ${vehiculo}`);
  const cuerpo = encodeURIComponent(`Nombre: ${nombre}\nVehículo: ${vehiculo}\nMotivo: ${motivo}\nMensaje: ${mensaje}`);
  document.getElementById('mailtoDirectLink').href = `mailto:${EMAIL_CONTACTO}?subject=${asunto}&body=${cuerpo}`;
  document.getElementById('inputNombreCliente').value = "";
  document.getElementById('inputConsultaMensaje').value = "";
  renderHistorialConsultas();
});

actualizarInterfazRol();
renderCatalogo();
renderDetalleModelo();
renderHistorialConsultas();
iniciarSecuenciaSplash();


/* === INICIO: CAMBIOS 1, 2 Y 3 - HERO VIDEO, DRAWER 5 ITEMS Y CARRUSEL === */
(function initFactory360Modificaciones(){
  const listaMotos = Array.isArray(window.catalogoMotos)
    ? window.catalogoMotos
    : (typeof catalogoMotosBase !== 'undefined' ? catalogoMotosBase : []);

  let indiceHero = 0;
  let categoriaActiva = null;

  // 2. Hero con video fullscreen (avance libre, sin esperar fin del video)
  const heroVideo = document.getElementById('heroVideo');
  const heroTitle = document.getElementById('heroTitle');
  const heroPhrase = document.getElementById('heroPhrase');
  const heroVerMas = document.getElementById('heroVerMas');

  function renderHeroVideo(idx = 0) {
    if (!listaMotos.length) return;
    indiceHero = ((idx % listaMotos.length) + listaMotos.length) % listaMotos.length;
    const moto = listaMotos[indiceHero];

    if (heroTitle) heroTitle.textContent = moto.modelo || moto.nombre || 'TWISTER 300';
    if (heroPhrase) heroPhrase.textContent = moto.fraseHero || 'Nace una leyenda.';

    if (heroVideo) {
      const sourceEl = heroVideo.querySelector('source');
      const nuevaRuta = moto.videoUrl || '';
      const posterRuta = moto.posterHero || '';

      if (renderHeroVideo._fadeTimer) window.clearTimeout(renderHeroVideo._fadeTimer);
      if (renderHeroVideo._showTimer) window.clearTimeout(renderHeroVideo._showTimer);

      heroVideo.style.opacity = '0';

      renderHeroVideo._fadeTimer = window.setTimeout(() => {
        if (posterRuta) {
          heroVideo.setAttribute('poster', posterRuta);
        } else {
          heroVideo.removeAttribute('poster');
        }

        if (nuevaRuta) {
          const actualSrc = heroVideo.currentSrc || heroVideo.src || '';
          if (!actualSrc.endsWith(nuevaRuta)) {
            if (sourceEl) sourceEl.src = nuevaRuta;
            heroVideo.src = nuevaRuta;
            heroVideo.load();
          }
          heroVideo.play().catch(() => {});
        }

        const mostrar = () => {
          window.clearTimeout(renderHeroVideo._showTimer);
          heroVideo.style.opacity = '1';
        };

        heroVideo.addEventListener('loadeddata', mostrar, { once: true });
        renderHeroVideo._showTimer = window.setTimeout(mostrar, 220);
      }, 120);
    }
  }

  heroVerMas?.addEventListener('click', () => {
    const moto = listaMotos[indiceHero];
    if (!moto) return;
    if (typeof abrirDetalleMoto === 'function') {
      abrirDetalleMoto(moto.id || moto.modelo);
    } else {
      document.getElementById('modelos')?.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // 3. Carrusel de modelos: TODOS en el inicio, filtrados al elegir categoría
const modelsGridCarrusel = document.getElementById('modelsGrid');
function renderCarruselModelos(categoria = null) {
  categoriaActiva = categoria;
  if (!modelsGridCarrusel || !listaMotos.length) return;

  const catNorm = categoria ? String(categoria).trim().toLowerCase() : '';

  const filtradas = catNorm
    ? listaMotos.filter((m) => {
        const cats = Array.isArray(m.categorias)
          ? m.categorias.map((c) => String(c).trim().toLowerCase())
          : [];
        const seg = String(m.segmento || m.categoria || '').trim().toLowerCase();
        return cats.includes(catNorm) || seg === catNorm;
      })
    : listaMotos;

  if (!filtradas.length) {
    modelsGridCarrusel.innerHTML =
      '<p class="empty-category-msg">No hay motos cargadas en esta categoría.</p>';
    return;
  }

  modelsGridCarrusel.innerHTML = filtradas.map((moto) => {
    const imgSrc = moto.imagen || moto.img || 'assets/motos/modelotwister.png';
    const nombre = moto.modelo || moto.nombre || 'Modelo';
    const idMoto = moto.id ?? '';
    return `
      <article class="model-card-item">
        <img src="${imgSrc}" alt="${nombre}" loading="eager">
        <h3 class="model-card-title">${nombre}</h3>
        <button type="button" class="btn-ver-mas-card" data-id="${idMoto}" data-modelo="${nombre}">Ver más</button>
      </article>
    `;
  }).join('');
}
  const heroEl = document.getElementById('inicio');
  if (heroEl && listaMotos.length > 1) {
    let touchStartX = 0;

    heroEl.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    heroEl.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) < 40) return;
      renderHeroVideo(dx < 0 ? indiceHero + 1 : indiceHero - 1);
    }, { passive: true });
  }

  window.filtrarCategoriaFactory360 = renderCarruselModelos;
  window.cambiarVideoHeroFactory360 = renderHeroVideo;

  renderHeroVideo(0);
  renderCarruselModelos(null);
})();

/* === INICIO: BIND MENU DRAWER SEGURO (ÚNICO) === */
(function bindMenuDrawerSafe() {
  const btnMenu = document.getElementById('btnMenu');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  if (!btnMenu || !navDrawer || !drawerBackdrop) return;

  function toggleDrawer(forceState) {
    const nextState = typeof forceState === 'boolean'
      ? forceState
      : !navDrawer.classList.contains('is-open');

    navDrawer.classList.toggle('is-open', nextState);
    btnMenu.setAttribute('aria-expanded', String(nextState));
    navDrawer.setAttribute('aria-hidden', String(!nextState));
    drawerBackdrop.hidden = !nextState;
  }

  btnMenu.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleDrawer();
  };

  drawerBackdrop.onclick = () => toggleDrawer(false);

  navDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => toggleDrawer(false));
  });
})();
/* === FIN: BIND MENU DRAWER SEGURO (ÚNICO) === */

/* === BUCLE CIRCULAR DE FLECHAS EN #modelsGrid === */
(function initLoopFlechasModelos() {
  const btnPrev = document.getElementById('btnPrevMoto');
  const btnNext = document.getElementById('btnNextMoto');
  const grid = document.getElementById('modelsGrid');
  if (!btnPrev || !btnNext || !grid) return;

  let indiceActual = 0;

  function obtenerItems() {
    return Array.from(grid.children);
  }

  function moverCarrusel(delta) {
    const items = obtenerItems();
    const total = items.length;
    if (total === 0) return;

    indiceActual = ((indiceActual + delta) % total + total) % total;

    // Rotación real del DOM para bucle infinito
    if (delta > 0) {
      grid.appendChild(items[0]);
    } else if (delta < 0) {
      grid.insertBefore(items[total - 1], items[0]);
    }

    // Si #modelsGrid tiene scroll horizontal, centra la tarjeta activa
    const target = grid.children[0];
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  btnPrev.addEventListener('click', () => moverCarrusel(-1));
  btnNext.addEventListener('click', () => moverCarrusel(1));
})();
window.actualizarEncabezadoCarrusel = function actualizarEncabezadoCarrusel(categoria = null) {
  const tituloEl = document.getElementById('modelsSectionTitle');
  if (!tituloEl) return;
  tituloEl.textContent = categoria ? String(categoria).trim().toUpperCase() : '';
};
/* === SUBMENÚ DE CATEGORÍAS DENTRO DEL DRAWER === */
(function initDrawerCategorias() {
  const mainPanel = document.getElementById('drawerMainPanel');
  const catPanel = document.getElementById('drawerCategoriesPanel');
  const btnOpenCats = document.getElementById('btnAbrirCategoriasDrawer');
  const btnBack = document.getElementById('btnVolverMenuDrawer');
  const listEl = document.getElementById('drawerCategoriesList');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  if (!mainPanel || !catPanel || !btnOpenCats || !btnBack || !listEl) return;

  function poblarCategorias() {
    const tiles = Array.from(document.querySelectorAll('#categoriesGrid .category-tile'));
    listEl.innerHTML = '';

    if (!tiles.length) {
      listEl.innerHTML = '<p style="color:#111114;opacity:.8;">Sin categorías cargadas.</p>';
      return;
    }

    tiles.forEach((tile) => {
      const segmento = tile.dataset.segmento || tile.textContent.trim();
      const label = (tile.querySelector('.category-label')?.textContent || segmento).trim();

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'drawer-category-item';
      item.innerHTML = `<span>${label}</span><span aria-hidden="true">&#10095;</span>`;

      item.addEventListener('click', () => {
        if (typeof window.filtrarPorCategoria === 'function') {
          window.filtrarPorCategoria(segmento, tile);
        } else {
          tile.click();
        }
        if (typeof window.actualizarEncabezadoCarrusel === 'function') {
          window.actualizarEncabezadoCarrusel(segmento);
        }
        // Cierra drawer y vuelve al menú principal para la próxima apertura
        catPanel.hidden = true;
        mainPanel.hidden = false;
        navDrawer?.classList.remove('is-open');
        navDrawer?.setAttribute('aria-hidden', 'true');
        if (drawerBackdrop) drawerBackdrop.hidden = true;
        document.getElementById('modelos')?.scrollIntoView({ behavior: 'smooth' });
        });

      listEl.appendChild(item);
    });
  }

  btnOpenCats.addEventListener('click', () => {
    poblarCategorias();
    mainPanel.hidden = true;
    catPanel.hidden = false;
  });

  btnBack.addEventListener('click', () => {
    catPanel.hidden = true;
    mainPanel.hidden = false;
  });
})();

/* === PASO 3: VISTA "VER MÁS" / DETALLE DE MODELO === */
function resolverMotoPorReferencia(ref) {
  if (!ref) return null;
  if (typeof ref === 'object') return ref;

  const lista = Array.isArray(window.catalogoMotos)
    ? window.catalogoMotos
    : (typeof catalogoMotosBase !== 'undefined' ? catalogoMotosBase : []);

  const target = String(ref).toLowerCase().trim();
  return lista.find((m) =>
    String(m.id || '').toLowerCase() === target ||
    String(m.modelo || '').toLowerCase() === target ||
    String(m.nombre || '').toLowerCase() === target
  ) || null;
}

function renderColoresDetalle(moto, box360) {
  const contColores = document.getElementById('detalleColores');
  if (!contColores) return;

  const colores = Array.isArray(moto.colores) ? moto.colores : [];
  if (!colores.length) {
    contColores.innerHTML = '';
    return;
  }

  contColores.innerHTML = colores.map((c, idx) => {
    const hex = typeof c === 'string' ? c : (c.hex || '#0b0b0d');
    const nombreColor = typeof c === 'string' ? `Color ${idx + 1}` : (c.nombre || `Color ${idx + 1}`);
    return `<button type="button" class="color-swatch" data-idx="${idx}" title="${nombreColor}" style="background:${hex};width:22px;height:22px;border-radius:50%;border:1.5px solid #0b0b0d;cursor:pointer;"></button>`;
  }).join('');

  contColores.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const colorElegido = colores[idx];
      const imgColor = typeof colorElegido === 'object' ? colorElegido.imagen : null;
      if (imgColor && box360) {
        box360.innerHTML = `<img src="${imgColor}" alt="${moto.modelo || moto.nombre}" style="max-width:100%;max-height:240px;object-fit:contain;">`;
      }
    });
  });
}

function abrirVerMas(motoRef) {
  const moto = resolverMotoPorReferencia(motoRef);
  if (!moto) return;

  const vista = document.getElementById('modeloDetalle');
  const video = document.getElementById('detalleVideo');
  const nombre = document.getElementById('detalleNombre');
  const box360 = document.getElementById('detalle360');
  const ingCont = document.getElementById('detalleIngenieria');

  if (!vista) return;

  const nombreMoto = moto.modelo || moto.nombre || 'Modelo';
  if (nombre) nombre.textContent = nombreMoto;

  // 1. Video compacto
  if (video) {
    const rutaVideo = moto.videoUrl || '';
    video.src = rutaVideo;
    if (rutaVideo) {
      video.load();
      video.controls = false;
      video.removeAttribute('controls');
      video.play().catch(() => {});
    }
  }

  // 2. Colores + visor 360° (o imagen lateral de respaldo)
  renderColoresDetalle(moto, box360);
  if (box360) {
    box360.style.background = '#000000';

    const numRaw =
      moto.visor360Modelo ??
      moto.modelo360 ??
      moto.modeloId ??
      moto.id ??
      1;
    const textoRef = `${moto.modelo || ''} ${moto.nombre || ''} ${numRaw}`.toLowerCase();
    let modeloNum = Number(numRaw);
    if (!Number.isFinite(modeloNum) || modeloNum < 1 || modeloNum > 5) {
      if (textoRef.includes('cb300f') || textoRef.includes('twister')) modeloNum = 1;
      else if (textoRef.includes('tornado')) modeloNum = 2;
      else if (textoRef.includes('nc750')) modeloNum = 3;
      else if (textoRef.includes('wave')) modeloNum = 4;
      else modeloNum = 1;
    }

    const srcVisor = `visor-360/index.html?modelo=${modeloNum}`;
    let iframe = box360.querySelector('iframe.visor360-frame');

    if (!iframe) {
      box360.innerHTML = `
        <iframe
          class="visor360-frame"
          src="${srcVisor}"
          title="Visor 360 ${nombreMoto || 'Moto'}"
          scrolling="no"
          style="width:100%;height:280px;border:0;background:#000000;display:block;"
        ></iframe>
      `;
      iframe = box360.querySelector('iframe.visor360-frame');
    } else {
      if (iframe.getAttribute('src') !== srcVisor) {
        iframe.setAttribute('src', srcVisor);
      }
      iframe.contentWindow?.postMessage(
        { tipo: 'cambiarModelo', modelo: modeloNum },
        '*'
      );
    }
  }

// 3. Ingeniería agrupada por apartado con flechas para recorrer ítems (sin repetir título)
  if (ingCont) {
    const apartados = Array.isArray(moto.apartadosIngenieria) ? moto.apartadosIngenieria : [];
    const imgBase = moto.imagenIngenieria || moto.imagen || moto.img || 'assets/motos/modelotwister.png';
    const modeloNum = Number(
      moto.visor360Modelo ?? moto.modelo360 ?? moto.modeloId ?? moto.id ?? 1
    );
    const rutaFichaModelo =
      moto.fichaImagen ||
      (typeof FICHA_POR_MODELO !== 'undefined' && FICHA_POR_MODELO[modeloNum]) ||
      imgBase;
    const grupos = apartados.length
      ? apartados.map((ap) => {
          const rawItems = Array.isArray(ap.items) && ap.items.length ? ap.items : [{}];
          return {
          titulo: ap.titulo || 'Ingeniería',
          items: [
            ...rawItems.map((it) => ({
              imagen: it.imagen || imgBase,
              fallback: it.fallbackImagen || moto.fallbackImagenIngenieria || moto.fallbackImagen || '',
              subtitulo: it.subtitulo || ap.explicacion || '',
              descripcion: it.detalle || ap.explicacion || moto.ingenieria || ''
            })),
            {
              imagen: rutaFichaModelo,
              fallback: imgBase,
              subtitulo: 'Ficha técnica',
              descripcion: moto.fichaResumen || moto.fichaTecnica || 'Especificaciones de fábrica del modelo.',
              esFicha: true
            }
          ]
        };
        })
      : [
          {
          titulo: 'Motor',
          items: [
            {
              imagen: imgBase,
              fallback: moto.fallbackImagenIngenieria || '',
              subtitulo: 'Arquitectura y respuesta térmica',
              descripcion: moto.ingenieria || moto.motor || 'Configuración mecánica del modelo.'
            },
            {
              imagen: rutaFichaModelo,
              fallback: imgBase,
              subtitulo: 'Ficha técnica',
              descripcion: moto.fichaResumen || moto.fichaTecnica || 'Especificaciones de fábrica del modelo.',
              esFicha: true
            }
          ]
        },
          {
            titulo: 'Chasis y estructura',
            items: [{
              imagen: imgBase,
              fallback: moto.fallbackImagen || '',
              subtitulo: 'Bastidor y reparto de pesos',
              descripcion: moto.descripcion || 'Geometría pensada para estabilidad y control.'
            }]
          }
        ];

    ingCont.innerHTML = grupos.map((g, gIdx) => {
      const multi = g.items.length > 1;
      const primero = g.items[0];
      const onerr = `if(this.dataset.fb&&!this.dataset.tried){this.dataset.tried='1';this.src='assets/motos/'+this.dataset.fb;}`;
      return `
        <article class="ing-bloque" data-grupo-idx="${gIdx}" data-item-idx="0">
          <h2 class="ing-bloque-titulo">${g.titulo}</h2>
          <div class="ing-carrusel-wrap">
            ${multi ? `<button type="button" class="ing-flecha ing-prev" aria-label="Anterior en ${g.titulo}">&#8249;</button>` : ''}
            <img
              class="ing-img-activa"
              src="${primero.imagen}"
              alt="${g.titulo} - ${nombreMoto}"
              loading="lazy"
              onerror="${onerr}"
              data-fb="${primero.fallback}"
            >
            ${multi ? `<button type="button" class="ing-flecha ing-next" aria-label="Siguiente en ${g.titulo}">&#8250;</button>` : ''}
          </div>
          <div class="ing-bloque-texto">
            <h3 class="ing-sub-activa">${primero.subtitulo}</h3>
            <p class="ing-desc-activa">${primero.descripcion}</p>
            ${multi ? `<div class="ing-contador" aria-live="polite">1 / ${g.items.length}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    // Guardar grupos en el contenedor para navegar con las flechas
    ingCont._gruposIngenieria = grupos;
    ingCont._nombreMoto = nombreMoto;

    if (!ingCont.dataset.flechasBound) {
      ingCont.dataset.flechasBound = '1';
      ingCont.addEventListener('click', (e) => {
        const btn = e.target.closest('.ing-prev, .ing-next');
        if (!btn) return;
        const art = btn.closest('.ing-bloque');
        const listaGrupos = ingCont._gruposIngenieria || [];
        const gIdx = Number(art?.dataset.grupoIdx);
        const grupo = listaGrupos[gIdx];
        if (!art || !grupo || !grupo.items.length) return;

        const dir = btn.classList.contains('ing-next') ? 1 : -1;
        const total = grupo.items.length;
        const actual = Number(art.dataset.itemIdx || 0);
        const siguiente = (actual + dir + total) % total;
        const item = grupo.items[siguiente];

        art.dataset.itemIdx = String(siguiente);
        const img = art.querySelector('.ing-img-activa');
        const h3 = art.querySelector('.ing-sub-activa');
        const p = art.querySelector('.ing-desc-activa');
        const cnt = art.querySelector('.ing-contador');

        if (img) {
          delete img.dataset.tried;
          img.dataset.fb = item.fallback || '';
          img.src = item.imagen;
          img.alt = `${grupo.titulo} - ${ingCont._nombreMoto || ''}`;
        }
        if (h3) h3.textContent = item.subtitulo || '';
        if (p) p.textContent = item.descripcion || '';
        if (cnt) cnt.textContent = `${siguiente + 1} / ${total}`;
      });
    }
  }

  vista.hidden = false;
  vista.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.abrirVerMas = abrirVerMas;
const FICHA_POR_MODELO = {
  1: 'visor-360/imagenes/ficha1.png',
  2: 'visor-360/imagenes/ficha2.png',
  3: 'visor-360/imagenes/ficha3.png',
  4: 'visor-360/imagenes/ficha4.png',
  5: 'visor-360/imagenes/ficha5.png'
};
// Delegación para botones "VER MÁS" en tarjetas del catálogo/carrusel
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-ver-mas-card, [data-ver-mas]');
  if (!btn) return;
  const ref = btn.dataset.modelo || btn.dataset.verMas;
  if (ref) abrirVerMas(ref);
});

/* === PASO 4: FICHA TÉCNICA Y CIERRE DE DETALLE === */
let ultimaMotoAbierta = null;

const abrirVerMasOriginal = window.abrirVerMas;
window.abrirVerMas = function (motoRef) {
  const moto = resolverMotoPorReferencia(motoRef);
  ultimaMotoAbierta = moto || ultimaMotoAbierta;

  const panel = document.getElementById('fichaTecnicaPanel');
  if (panel) panel.hidden = true;

  if (typeof abrirVerMasOriginal === 'function') {
    abrirVerMasOriginal(motoRef);
  }
};

function renderFichaTecnica(moto) {
  const hero = document.querySelector('.detalle-hero-360');
  const btn = document.getElementById('btnFichaTecnica');
  if (!hero || !btn) return;

  let panel = document.getElementById('fichaTecnicaPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'fichaTecnicaPanel';
    panel.className = 'ficha-tecnica-panel';
    panel.hidden = true;
    btn.insertAdjacentElement('afterend', panel);
  }

  const datos = [
    ['Motor', moto.motor || moto.cilindrada || 'A confirmar'],
    ['Potencia', moto.potencia || 'A confirmar'],
    ['Torque', moto.torque || 'A confirmar'],
    ['Transmisión', moto.transmision || moto.caja || 'A confirmar'],
    ['Frenos', moto.frenos || 'A confirmar'],
    ['Peso / Tanque', moto.pesoTanque || moto.peso || 'A confirmar']
  ];

  panel.innerHTML = `
    <table class="ficha-tecnica-tabla">
      <tbody>
        ${datos.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </tbody>
    </table>
  `;

  panel.hidden = !panel.hidden;
  btn.setAttribute('aria-expanded', String(!panel.hidden));
}

document.addEventListener('click', (e) => {
  const btnFicha = e.target.closest('#btnFichaTecnica');
  if (btnFicha && ultimaMotoAbierta) {
    renderFichaTecnica(ultimaMotoAbierta);
  }
});

/* === MISMO COMPORTAMIENTO "VER MÁS" EN INICIO Y CATEGORÍAS === */
function abrirVerMasDesdeCualquierLado(ref) {
  if (typeof window.abrirVerMas === 'function') {
    window.abrirVerMas(ref);
  }
}

window.abrirVerMasDesdeCualquierLado = abrirVerMasDesdeCualquierLado;

/* === UNIFICAR ENTRADAS A "VER MÁS" (CATEGORÍAS + BOTÓN "+" DEL VIDEO) === */
document.addEventListener('click', (e) => {
  // Botón "+" del video en inicio (ajustá selectores si tu HTML usa otro id/clase)
  const btnMasVideo = e.target.closest(
    '#btnMasVideo, .btn-mas-video, [data-accion="ver-mas-video"], [data-ver-mas-video]'
  );
  if (btnMasVideo) {
    e.preventDefault();
    e.stopPropagation();
    const refVideo =
      btnMasVideo.dataset.modelo ||
      btnMasVideo.dataset.verMas ||
      btnMasVideo.dataset.moto ||
      window.motoActivaVideo ||
      window.ultimaMotoAbierta ||
      'CB300F TWISTER';
    if (typeof window.abrirVerMas === 'function') {
      window.abrirVerMas(refVideo);
    }
    return;
  }

  // Botones "Ver más" en categorías / tarjetas
  const btnCat = e.target.closest(
    '.btn-ver-mas-categoria, .ver-mas-categoria, [data-abrir-detalle]'
  );
  if (btnCat) {
    e.preventDefault();
    e.stopPropagation();
    const refCat =
      btnCat.dataset.abrirDetalle ||
      btnCat.dataset.modelo ||
      btnCat.dataset.verMas ||
      btnCat.closest('[data-modelo]')?.dataset.modelo;
    if (refCat && typeof window.abrirVerMas === 'function') {
      window.abrirVerMas(refCat);
    }
  }
}, true);

/* === VER MÁS DE VIDEOS INICIALES -> MISMA VISTA QUE CATEGORÍAS === */
document.addEventListener('click', (e) => {
  const btnHeroVerMas = e.target.closest(
    '#heroVerMas, .hero-btn-vermas, #btnVerMasHero, [data-hero-ver-mas], .btn-ver-mas-hero'
  );
  if (!btnHeroVerMas) return;

  e.preventDefault();
  e.stopPropagation();
  if (typeof e.stopImmediatePropagation === 'function') {
    e.stopImmediatePropagation();
  }

  // Intentar resolver el modelo del video/slide activo
  const heroTitle = document.getElementById('heroTitle')?.textContent?.trim();
  const ref =
    btnHeroVerMas.dataset.modelo ||
    btnHeroVerMas.dataset.verMas ||
    btnHeroVerMas.dataset.moto ||
    window.motoHeroActual ||
    window.motoActivaHero ||
    heroTitle ||
    window.ultimaMotoAbierta ||
    'CB300F TWISTER';

  if (typeof window.abrirVerMas === 'function') {
    window.abrirVerMas(ref);
  }
}, true);

(() => {
  const btnAtencion = document.getElementById('btnAtencionCliente');
  const panelAtencion = document.getElementById('panelAtencionCliente');
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const emailTextEl = document.getElementById('contactEmailText');

  if (btnAtencion && panelAtencion) {
    btnAtencion.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const seraVisible = panelAtencion.hidden;
        panelAtencion.hidden = !seraVisible;
        btnAtencion.setAttribute('aria-expanded', String(seraVisible));
      },
      true
    );
  }

  async function copiarTextoSeguro(texto) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(texto);
        return true;
      } catch (_) {
        // Fallback para WebView / APK sin permiso de Clipboard API
      }
    }

    try {
      const aux = document.createElement('textarea');
      aux.value = texto;
      aux.setAttribute('readonly', '');
      aux.style.position = 'fixed';
      aux.style.opacity = '0';
      document.body.appendChild(aux);
      aux.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(aux);
      return ok;
    } catch (_) {
      return false;
    }
  }

  if (btnCopyEmail) {
    btnCopyEmail.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();

      const correo = (emailTextEl?.textContent || 'factory360@gmail.com').trim();
      const copiado = await copiarTextoSeguro(correo);
      const textoOriginal = btnCopyEmail.textContent;

      btnCopyEmail.textContent = copiado ? 'Copiado ✓' : correo;
      setTimeout(() => {
        btnCopyEmail.textContent = textoOriginal || 'Copiar correo';
      }, 1800);
    });
  }
})();

/* === VISTA 3 DEL DRAWER: ATENCIÓN AL CLIENTE === */
(function initDrawerAtencion() {
  const btnAtencion = document.getElementById('btnAtencionCliente');
  const panelMain = document.getElementById('drawerMainPanel');
  const panelCat = document.getElementById('drawerCategoriesPanel');
  const panelAtencion = document.getElementById('drawerAtencionPanel');
  const btnVolver = document.getElementById('btnVolverMenuAtencion');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  if (!btnAtencion || !panelAtencion) return;

  function mostrarVistaMenu(vista) {
    if (panelMain) panelMain.hidden = vista !== 'main';
    if (panelCat) panelCat.hidden = vista !== 'categorias';
    panelAtencion.hidden = vista !== 'atencion';
    btnAtencion.setAttribute('aria-expanded', String(vista === 'atencion'));
  }

  btnAtencion.addEventListener(
    'click',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      mostrarVistaMenu('atencion');
    },
    true
  );

  if (btnVolver) {
    btnVolver.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mostrarVistaMenu('main');
    });
  }

  // Al cerrar el drawer desde el backdrop, dejá lista la vista principal para la próxima vez
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => {
      mostrarVistaMenu('main');
    });
  }

  // Por si otro código cierra el drawer (por ejemplo al tocar un enlace)
  if (navDrawer) {
    navDrawer.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-nav]');
      if (link && link.id !== 'btnAtencionCliente') {
        mostrarVistaMenu('main');
      }
    });
  }

  window.resetDrawerAtencion = () => mostrarVistaMenu('main');
})();

(() => {
  const btnForm = document.getElementById('btnFormularioTecnico');
  const btnAtencion = document.getElementById('btnAtencionCliente');
  const panelMain = document.getElementById('drawerMainPanel');
  const panelCat = document.getElementById('drawerCategoriesPanel');
  const panelAtencion = document.getElementById('drawerAtencionPanel');
  const panelForm = document.getElementById('drawerFormularioPanel');
  const btnVolverForm = document.getElementById('btnVolverMenuFormulario');
  const btnVolverCanales = document.getElementById('btnVolverCanales');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function mostrarVistaMenu(vista) {
    if (panelMain) panelMain.hidden = vista !== 'main';
    if (panelCat) panelCat.hidden = vista !== 'categorias';
    if (panelAtencion) panelAtencion.hidden = vista !== 'atencion';
    if (panelForm) panelForm.hidden = vista !== 'formulario';

    if (btnAtencion) btnAtencion.setAttribute('aria-expanded', String(vista === 'atencion'));
    if (btnForm) btnForm.setAttribute('aria-expanded', String(vista === 'formulario'));
  }

  function abrirDrawerEnVista(vista) {
    if (navDrawer) {
      navDrawer.classList.add('is-open', 'open');
      navDrawer.setAttribute('aria-hidden', 'false');
    }
    if (drawerBackdrop) drawerBackdrop.hidden = false;
    mostrarVistaMenu(vista);
  }

  if (btnForm && panelForm) {
    btnForm.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        mostrarVistaMenu('formulario');
      },
      true
    );
  }

  if (btnVolverForm) {
    btnVolverForm.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mostrarVistaMenu('main');
    });
  }

  if (btnVolverCanales) {
    btnVolverCanales.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mostrarVistaMenu('atencion');
    });
  }

  const prevReset = window.resetDrawerAtencion;
  window.resetDrawerAtencion = () => {
    if (typeof prevReset === 'function') prevReset();
    mostrarVistaMenu('main');
  };
  window.abrirDrawerFormulario = () => abrirDrawerEnVista('formulario');
})();

(() => {
  const linkConcesionarios = document.querySelector('#navDrawer [data-nav="concesionarios"]');
  const panelMain = document.getElementById('drawerMainPanel');
  const panelCat = document.getElementById('drawerCategoriesPanel');
  const panelAtencion = document.getElementById('drawerAtencionPanel');
  const panelForm = document.getElementById('drawerFormularioPanel');
  const panelConcesionarios = document.getElementById('drawerConcesionariosPanel');
  const btnVolverConc = document.getElementById('btnVolverMenuConcesionarios');

  function mostrarPanelConcesionarios(vista) {
    if (panelMain) panelMain.hidden = vista !== 'main';
    if (panelCat) panelCat.hidden = vista !== 'categorias';
    if (panelAtencion) panelAtencion.hidden = vista !== 'atencion';
    if (panelForm) panelForm.hidden = vista !== 'formulario';
    if (panelConcesionarios) panelConcesionarios.hidden = vista !== 'concesionarios';
  }

  if (linkConcesionarios && panelConcesionarios) {
    linkConcesionarios.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        mostrarPanelConcesionarios('concesionarios');
      },
      true
    );
  }

  if (btnVolverConc) {
    btnVolverConc.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mostrarPanelConcesionarios('main');
    });
  }
})();

(() => {
  const linkConcesionarios = document.querySelector('#navDrawer [data-nav="concesionarios"]');
  const panelMain = document.getElementById('drawerMainPanel');
  const panelCat = document.getElementById('drawerCategoriesPanel');
  const panelAtencion = document.getElementById('drawerAtencionPanel');
  const panelForm = document.getElementById('drawerFormularioPanel');
  const panelConcesionarios = document.getElementById('drawerConcesionariosPanel');
  const btnVolverConc = document.getElementById('btnVolverMenuConcesionarios');

  function mostrarPanelConcesionarios(vista) {
    if (panelMain) panelMain.hidden = vista !== 'main';
    if (panelCat) panelCat.hidden = vista !== 'categorias';
    if (panelAtencion) panelAtencion.hidden = vista !== 'atencion';
    if (panelForm) panelForm.hidden = vista !== 'formulario';
    if (panelConcesionarios) panelConcesionarios.hidden = vista !== 'concesionarios';
  }

  if (linkConcesionarios && panelConcesionarios) {
    linkConcesionarios.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        mostrarPanelConcesionarios('concesionarios');
      },
      true
    );
  }

  if (btnVolverConc) {
    btnVolverConc.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      mostrarPanelConcesionarios('main');
    });
  }
})();