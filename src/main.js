import './style.css';

// ============================================================
// Edita estos datos para personalizar la invitación.
// ============================================================
const invitacion = {
  anfitrion: 'Damián',
  tituloLinea1: '¡Te invito a',
  tituloLinea2: 'mi cumpleaños!',
  descripcion:
    'La idea es juntarnos a comer, tomar algo rico y pasarla bien. Sin formalidades: trae buena onda y ganas de celebrar.',
  fechaTexto: 'Por confirmar',
  lugarTexto: 'Por confirmar',
  horaLlegada: 'Por confirmar',
  nota: 'Si traes acompañante, avísame al confirmar para organizar los cupos.',
  // Ejemplo: '2027-01-15T21:00:00-03:00'. Déjalo en null para ocultar la cuenta regresiva.
  fechaISO: null,
  mapsUrl: '',
  // Número de WhatsApp con código de país, solo dígitos.
  whatsapp: '56995507262',
  wishlistIntro:
    'Tu presencia es el mejor regalo, pero si quieres traer algo, estas ideas me harían muy feliz. Toca «Quiero regalar esto» y me avisas por WhatsApp para no repetir.',
  wishlist: [
    {
      nombre: 'Un libro que te haya gustado',
      detalle: 'Con una dedicatoria en la primera página, mejor todavía.',
      precio: 'Libre',
      emoji: '📚',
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
      nombre: 'Algo rico para compartir',
      detalle: 'Un vino, chocolates o lo que se te ocurra para la mesa.',
      precio: 'Libre',
      emoji: '🍷',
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
      nombre: 'Aporte para una escapada',
      detalle: 'Cualquier aporte suma para el próximo viaje.',
      precio: 'Libre',
      emoji: '✈️',
      url: '',
    },
  ],
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

setText('title-line-1', invitacion.tituloLinea1);
setText('title-line-2', invitacion.tituloLinea2);
setText(
  'hero-meta',
  [invitacion.fechaTexto, invitacion.horaLlegada, invitacion.lugarTexto].join(' · '),
);
setText('description', invitacion.descripcion);
setText('date', invitacion.fechaTexto);
setText('place', invitacion.lugarTexto);
setText('arrival', invitacion.horaLlegada);
setText('note', invitacion.nota);
setText('wishlist-intro', invitacion.wishlistIntro);
setText('footer', `Con cariño, ${invitacion.anfitrion}`);
document.title = `${invitacion.tituloLinea1} ${invitacion.tituloLinea2}`;

if (invitacion.mapsUrl) {
  const maps = document.getElementById('maps');
  maps.href = invitacion.mapsUrl;
  maps.hidden = false;
}

const whatsappUrl = (message) =>
  `https://wa.me/${invitacion.whatsapp}?text=${encodeURIComponent(message)}`;

// Wishlist paginada, 2 ideas por página
const PAGE_SIZE = 2;
let wishlistPage = 0;
const wishlistEl = document.getElementById('wishlist-items');
const totalPages = Math.max(1, Math.ceil(invitacion.wishlist.length / PAGE_SIZE));

const renderWishlist = () => {
  wishlistEl.innerHTML = '';
  const items = invitacion.wishlist.slice(
    wishlistPage * PAGE_SIZE,
    wishlistPage * PAGE_SIZE + PAGE_SIZE,
  );
  for (const item of items) {
    const card = document.createElement('article');
    card.className = 'gift';

    const thumb = document.createElement('div');
    thumb.className = 'gift-thumb';
    thumb.textContent = item.emoji || '🎁';
    thumb.setAttribute('aria-hidden', 'true');
    card.append(thumb);

    const body = document.createElement('div');
    body.className = 'gift-body';

    const name = document.createElement('h3');
    name.textContent = item.nombre;
    body.append(name);

    if (item.detalle) {
      const detail = document.createElement('p');
      detail.textContent = item.detalle;
      body.append(detail);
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
    body.append(meta);

    const actions = document.createElement('div');
    actions.className = 'gift-actions';
    const claim = document.createElement('button');
    claim.className = 'button primary';
    claim.type = 'button';
    claim.textContent = 'Quiero regalar esto';
    claim.addEventListener('click', () => {
      const message = `¡Hola ${invitacion.anfitrion}! Quiero regalarte «${item.nombre}» para tu cumpleaños.`;
      window.open(whatsappUrl(message), '_blank', 'noreferrer');
    });
    actions.append(claim);
    if (item.url) {
      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = 'Ver idea';
      actions.append(link);
    }
    body.append(actions);
    card.append(body);
    wishlistEl.append(card);
  }
  setText('wishlist-page', `PÁGINA ${wishlistPage + 1} DE ${totalPages}`);
  document.getElementById('wishlist-prev').disabled = wishlistPage === 0;
  document.getElementById('wishlist-next').disabled = wishlistPage >= totalPages - 1;
};

document.getElementById('wishlist-prev').addEventListener('click', () => {
  if (wishlistPage > 0) {
    wishlistPage -= 1;
    renderWishlist();
  }
});
document.getElementById('wishlist-next').addEventListener('click', () => {
  if (wishlistPage < totalPages - 1) {
    wishlistPage += 1;
    renderWishlist();
  }
});
renderWishlist();

// Cuenta regresiva
if (invitacion.fechaISO) {
  const countdown = document.getElementById('countdown');
  const target = new Date(invitacion.fechaISO).getTime();
  const tick = () => {
    const diff = target - Date.now();
    if (diff <= 0) {
      countdown.textContent = '¡Es hoy!';
      return;
    }
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor(diff / 3_600_000) % 24;
    const minutes = Math.floor(diff / 60_000) % 60;
    countdown.textContent = `Faltan ${days} días, ${hours} h y ${minutes} min`;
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

// Navegación por escenas + puntos de progreso
const scenes = [...document.querySelectorAll('.scene')];
const nextLabels = ['Ver la invitación →', 'Confirmar asistencia →', 'Ver wishlist →'];
let currentScene = 0;

const dotsEl = document.getElementById('dots');
scenes.forEach(() => {
  const dot = document.createElement('span');
  dot.className = 'dot';
  dotsEl.append(dot);
});
const dots = [...dotsEl.children];

const updateNav = () => {
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentScene));
  document.getElementById('nav-prev').hidden = currentScene === 0;
  const next = document.getElementById('nav-next');
  next.hidden = currentScene >= scenes.length - 1;
  if (!next.hidden) next.textContent = nextLabels[currentScene];
  document.body.classList.toggle('on-cover', currentScene === 0);
};

const goToScene = (index) => {
  scenes[index].scrollIntoView({ behavior: 'smooth' });
};
document.getElementById('nav-prev').addEventListener('click', () => goToScene(currentScene - 1));
document.getElementById('nav-next').addEventListener('click', () => goToScene(currentScene + 1));

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        currentScene = scenes.indexOf(entry.target);
        updateNav();
      }
    }
  },
  { threshold: 0.55 },
);
scenes.forEach((scene) => observer.observe(scene));
updateNav();
