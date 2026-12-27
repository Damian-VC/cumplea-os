import './style.css';

// ============================================================
// Edita estos datos para personalizar la invitación.
// Fecha, lugar y nombre reales; wishlist aún de ejemplo.
// ============================================================
const invitacion = {
  anfitrion: 'Vanessa',
  titulo: '¡Te invito a mi cumpleaños!',
  bajada:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  descripcion:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
  fechaTexto: 'Viernes 29 de enero de 2027 · desde las 20:00 hrs',
  lugarTexto: 'Sala multiuso de la Torre A, Arcadia 1431, San Miguel',
  horaLlegada: 'Desde las 20:00 hrs',
  nota: 'Si traes acompañante, avísame al confirmar para organizar los cupos y la comida.',
  fechaISO: '2027-01-29T20:00:00-03:00',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arcadia+1431%2C+San+Miguel',
  // Número de WhatsApp con código de país, solo dígitos.
  whatsapp: '56995507262',
  wishlistIntro:
    'Si no sabes qué regalarme y puedes hacerlo, estas cosas me podrían gustar.',
  wishlist: [
    {
      nombre: 'Un libro que te haya gustado',
      detalle: 'Con una dedicatoria en la primera página, mejor todavía.',
      emoji: '📚',
      url: 'https://www.buscalibre.cl/libros/search?q=manga',
    },
    {
      nombre: 'Una figura coleccionable',
      detalle: 'Pequeña, para el escritorio.',
      emoji: '🧸',
      url: 'https://listado.mercadolibre.cl/figura-coleccionable',
    },
    {
      nombre: 'Una planta para la casa',
      detalle: 'De interior y fácil de cuidar, por favor.',
      emoji: '🪴',
      url: 'https://www.sodimac.cl/sodimac-cl/search?Ntt=planta%20interior',
    },
    {
      nombre: 'Gift card de librería o café',
      detalle: 'Para gastarla pensando en ti.',
      emoji: '🎁',
      url: 'https://www.buscalibre.cl/',
    },
    {
      nombre: 'Juegos de mesa',
      detalle: 'Para las próximas juntas. Si es para hartos jugadores, mejor.',
      emoji: '🎲',
      url: '',
    },
    {
      nombre: 'Algo rico para compartir',
      detalle: 'Un vino, chocolates o lo que se te ocurra para la mesa.',
      emoji: '🍷',
      url: '',
    },
  ],
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

setText('title', invitacion.titulo);
setText('subtitle', invitacion.bajada);
setText('description', invitacion.descripcion);
setText('date', invitacion.fechaTexto);
setText('place', invitacion.lugarTexto);
setText('arrival', invitacion.horaLlegada);
setText('note', invitacion.nota);
setText('wishlist-intro', invitacion.wishlistIntro);
setText('footer', `Con cariño, ${invitacion.anfitrion}`);
document.title = invitacion.titulo;


// Collage de fondo de la portada (imágenes de la carpeta assets del repo).
const collageImages = [
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.24.00.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.24.06.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.24.07.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/personales/WhatsApp%20Image%202026-12-27%20at%2012.26.34%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.25.59.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.00.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.01%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.01.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/personales/WhatsApp%20Image%202026-12-27%20at%2012.26.34.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.02%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.02.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.03.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.05.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/personales/WhatsApp%20Image%202026-12-27%20at%2012.26.35%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.06.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.11.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.12.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.13.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/personales/WhatsApp%20Image%202026-12-27%20at%2012.26.35%20%282%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.14.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.15%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.15.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.16.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/personales/WhatsApp%20Image%202026-12-27%20at%2012.26.35.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.18.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.20%20%281%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.20%20%282%29.jpeg',
  'https://raw.githubusercontent.com/Damian-VC/cumplea-os/main/assets/mascotas/WhatsApp%20Image%202026-12-27%20at%2012.26.20.jpeg',
];
const collageEl = document.getElementById('hero-collage');
// Carrusel de fondo: al cargar, las 28 fotos se mezclan y se reparten
// entre las 3 filas. Mientras se mueve, la foto que sale de pantalla se
// recicla al otro extremo con una imagen nueva al azar que no esté en
// esa fila, así el recambio nunca se ve y ninguna fila repite fotos.
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Precargar todo para que ningún recambio entre en blanco.
for (const src of collageImages) { const pre = new Image(); pre.src = src; }

const ROWS = 3;
const GAP = 4;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let collageRows = [];
let collageRaf = null;
let lastTime = null;

const buildCollage = () => {
  collageEl.innerHTML = '';
  const dealt = shuffle(collageImages);
  collageRows = [];
  for (let r = 0; r < ROWS; r++) {
    const row = document.createElement('div');
    row.className = 'collage-row';
    const track = document.createElement('div');
    track.className = 'collage-track';
    row.append(track);
    collageEl.append(row);
    collageRows.push({ row, track, base: dealt.filter((_, i) => i % ROWS === r),
      dir: r % 2 ? 1 : -1, speed: [26, 34, 30][r], offset: 0, photos: [] });
  }
  // Con las filas ya en el DOM se conoce el alto y el ancho de cada foto.
  for (const state of collageRows) {
    const tileW = state.row.clientHeight * 0.75;
    const slots = Math.max(state.base.length,
      Math.ceil((window.innerWidth + tileW) / (tileW + GAP)) + 1);
    const extra = shuffle(collageImages.filter((src) => !state.base.includes(src)));
    state.photos = [...state.base, ...extra].slice(0, slots);
    state.tileW = tileW;
    for (const src of state.photos) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      state.track.append(img);
    }
    state.offset = state.dir > 0
      ? -(slots * (tileW + GAP) - window.innerWidth - tileW)
      : -Math.random() * tileW;
    state.track.style.transform = `translateX(${state.offset}px)`;
  }
};

const recycle = (state, img) => {
  const current = new Set(state.photos);
  const candidates = collageImages.filter((src) => !current.has(src));
  const next = candidates[Math.floor(Math.random() * candidates.length)];
  state.photos[state.photos.indexOf(img.dataset.photo)] = next;
  img.dataset.photo = next;
  img.src = next;
};

const stepCollage = (time) => {
  if (lastTime === null) lastTime = time;
  const dt = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;
  for (const state of collageRows) {
    const step = state.tileW + GAP;
    state.offset += state.dir * state.speed * dt;
    if (state.dir < 0) {
      while (state.offset <= -step) {
        const img = state.track.firstElementChild;
        img.dataset.photo = state.photos[0];
        state.offset += step;
        state.track.append(img);
        state.photos.push(state.photos.shift());
        recycle(state, img);
      }
    } else {
      while (state.offset >= 0) {
        const img = state.track.lastElementChild;
        img.dataset.photo = state.photos[state.photos.length - 1];
        state.offset -= step;
        state.track.prepend(img);
        state.photos.unshift(state.photos.pop());
        recycle(state, img);
      }
    }
    state.track.style.transform = `translateX(${state.offset}px)`;
  }
  collageRaf = requestAnimationFrame(stepCollage);
};

buildCollage();
if (!reducedMotion) collageRaf = requestAnimationFrame(stepCollage);
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(buildCollage, 250);
});

const chipsEl = document.getElementById('hero-chips');
for (const chip of [invitacion.fechaTexto, invitacion.lugarTexto]) {
  const span = document.createElement('span');
  span.className = 'chip';
  span.textContent = chip;
  chipsEl.append(span);
}

if (invitacion.mapsUrl) {
  const maps = document.getElementById('maps');
  maps.href = invitacion.mapsUrl;
  maps.hidden = false;
}

const whatsappUrl = (message) =>
  `https://wa.me/${invitacion.whatsapp}?text=${encodeURIComponent(message)}`;

// Wishlist completa, sin paginación
const wishlistEl = document.getElementById('wishlist-items');
for (const item of invitacion.wishlist) {
  const card = document.createElement('article');
  card.className = 'gift';

  const thumb = document.createElement('div');
  thumb.className = 'gift-thumb';
  thumb.textContent = item.emoji || '🎁';
  thumb.setAttribute('aria-hidden', 'true');
  card.append(thumb);

  const name = document.createElement('h3');
  name.textContent = item.nombre;
  card.append(name);

  if (item.detalle) {
    const detail = document.createElement('p');
    detail.textContent = item.detalle;
    card.append(detail);
  }

  if (item.url) {
    const link = document.createElement('a');
    link.className = 'button primary gift-button';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Ver ↗';
    card.append(link);
  }

  wishlistEl.append(card);
}

// Cuenta regresiva
if (invitacion.fechaISO) {
  const countdown = document.getElementById('countdown');
  const target = new Date(invitacion.fechaISO).getTime();
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      countdown.textContent = '¡Es hoy! 🎉';
      return;
    }
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor(diff / 3_600_000) % 24;
    const minutes = Math.floor(diff / 60_000) % 60;
    countdown.textContent = `⏳ Faltan ${days} días, ${hours} h y ${minutes} min para la celebración`;
  };
  countdown.hidden = false;
  tick();
  setInterval(tick, 60_000);
}

// Confirmación por WhatsApp con mensaje prediseñado
const plusOneCheckbox = document.getElementById('rsvp-plus-one');
const plusOneName = document.getElementById('rsvp-plus-one-name');
plusOneCheckbox.addEventListener('change', () => {
  plusOneName.hidden = !plusOneCheckbox.checked;
  if (plusOneCheckbox.checked) plusOneName.focus();
});

document.getElementById('rsvp-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const hint = document.getElementById('rsvp-hint');
  const name = document.getElementById('rsvp-name').value.trim();
  if (!name) {
    hint.textContent = 'Cuéntame tu nombre para confirmar.';
    hint.hidden = false;
    return;
  }
  hint.hidden = true;
  const extra = document.getElementById('rsvp-extra').value.trim();
  const lines = [
    `¡Hola ${invitacion.anfitrion}! Soy ${name}.`,
    'Confirmo mi asistencia a tu cumpleaños.',
  ];
  if (plusOneCheckbox.checked) {
    const guest = plusOneName.value.trim();
    lines.push(guest ? `Voy con +1: ${guest}.` : 'Voy con +1.');
  } else {
    lines.push('Voy solo/a.');
  }
  if (extra) lines.push(extra);
  window.open(whatsappUrl(lines.join('\n')), '_blank', 'noreferrer');
});


// Menú: al hacer scroll, la barra se reduce a una hamburguesa a la izquierda
const topbar = document.getElementById('topbar');
const hamburger = document.getElementById('hamburger');
const menuPanel = document.getElementById('menu-panel');

const closeMenu = () => {
  menuPanel.hidden = true;
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Abrir menú');
};

hamburger.addEventListener('click', () => {
  const opening = menuPanel.hidden;
  menuPanel.hidden = !opening;
  hamburger.setAttribute('aria-expanded', String(opening));
  hamburger.setAttribute('aria-label', opening ? 'Cerrar menú' : 'Abrir menú');
});
menuPanel.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

const onScroll = () => {
  const scrolled = window.scrollY > 80;
  topbar.classList.toggle('scrolled', scrolled);
  if (!scrolled) closeMenu();
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
