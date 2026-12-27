import './style.css';

// ============================================================
// Edita estos datos para personalizar la invitación.
// Los datos actuales son ficticios, para pruebas.
// ============================================================
const invitacion = {
  anfitrion: 'Damián',
  titulo: '¡Te invito a mi cumpleaños!',
  bajada:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  descripcion:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
  fechaTexto: 'Sábado 20 de febrero de 2027 · 21:00 a 02:00 hrs',
  lugarTexto: 'Quincho Los Aromos, Av. Los Aromos 1234, Ñuñoa',
  horaLlegada: '20:30 hrs (para partir puntuales)',
  nota: 'Si traes acompañante, avísame al confirmar para organizar los cupos y la comida.',
  fechaISO: '2027-02-20T21:00:00-03:00',
  mapsUrl: '',
  // Número de WhatsApp con código de país, solo dígitos.
  whatsapp: '56995507262',
  wishlistIntro:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Toca «Quiero regalar esto» y me avisas por WhatsApp para no repetir.',
  wishlist: [
    {
      nombre: 'Un libro que te haya gustado',
      detalle: 'Con una dedicatoria en la primera página, mejor todavía.',
      precio: 'Libre',
      emoji: '📚',
      url: '',
    },
    {
      nombre: 'Una figura coleccionable',
      detalle: 'Pequeña, para el escritorio.',
      precio: '$15.000 – $30.000',
      emoji: '🧸',
      url: '',
    },
    {
      nombre: 'Una planta para la casa',
      detalle: 'De interior y fácil de cuidar, por favor.',
      precio: '$10.000 – $20.000',
      emoji: '🪴',
      url: '',
    },
    {
      nombre: 'Gift card de librería o café',
      detalle: 'Para gastarla pensando en ti.',
      precio: 'Desde $10.000',
      emoji: '🎁',
      url: '',
    },
    {
      nombre: 'Un juego de mesa',
      detalle: 'Para las próximas juntas. Si es para hartos jugadores, mejor.',
      precio: '$15.000 – $30.000',
      emoji: '🎲',
      url: '',
    },
    {
      nombre: 'Algo rico para compartir',
      detalle: 'Un vino, chocolates o lo que se te ocurra para la mesa.',
      precio: 'Libre',
      emoji: '🍷',
      url: '',
    },
  ],
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

setText('brand', `${invitacion.anfitrion} cumple`);
setText('title', invitacion.titulo);
setText('subtitle', invitacion.bajada);
setText('description', invitacion.descripcion);
setText('date', invitacion.fechaTexto);
setText('place', invitacion.lugarTexto);
setText('arrival', invitacion.horaLlegada);
setText('note', invitacion.nota);
setText('wishlist-intro', invitacion.wishlistIntro);
setText('license-name', invitacion.anfitrion);
setText('license-date', invitacion.fechaTexto.split('·')[0].trim());
setText('footer', `Con cariño, ${invitacion.anfitrion} · Datos de prueba, por ahora`);
document.title = invitacion.titulo;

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

  const meta = document.createElement('div');
  meta.className = 'gift-meta';
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = 'Disponible';
  meta.append(tag);
  if (item.precio) {
    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = item.precio;
    meta.append(price);
  }
  card.append(meta);

  const claim = document.createElement('button');
  claim.className = 'button primary';
  claim.type = 'button';
  claim.textContent = 'Quiero regalar esto';
  claim.addEventListener('click', () => {
    const message = `¡Hola ${invitacion.anfitrion}! Quiero regalarte «${item.nombre}» para tu cumpleaños.`;
    window.open(whatsappUrl(message), '_blank', 'noreferrer');
  });
  card.append(claim);

  if (item.url) {
    const link = document.createElement('a');
    link.className = 'gift-link';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Ver idea';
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
