import './style.css';

// ============================================================
// Edita estos datos para personalizar la invitación.
// ============================================================
const invitacion = {
  anfitrion: 'Damián',
  titulo: '¡Te invito a mi cumpleaños!',
  bajada: 'Se viene una noche para celebrar como corresponde, y quiero que estés.',
  descripcion:
    'La idea es juntarnos a comer, tomar algo rico y pasarla bien. Sin formalidades: trae buena onda y ganas de celebrar.',
  fechaTexto: 'Por confirmar',
  lugarTexto: 'Por confirmar',
  horaLlegada: 'Por confirmar',
  nota: 'Si traes acompañante, avísame al confirmar para organizar los cupos.',
  // Ejemplo: '2027-01-15T21:00:00-03:00'. Déjalo en null para ocultar la cuenta regresiva.
  fechaISO: null,
  mapsUrl: '',
  // Número de WhatsApp con código de país, solo dígitos. Ej: '56912345678'.
  whatsapp: '56995507262',
  wishlistIntro:
    'Tu presencia es el mejor regalo, pero si quieres traer algo, estas ideas me harían muy feliz:',
  wishlist: [
    {
      nombre: 'Un libro que te haya gustado',
      detalle: 'Con una dedicatoria en la primera página, mejor todavía.',
      precio: 'Libre',
      url: '',
    },
    {
      nombre: 'Una planta para la casa',
      detalle: 'De interior y fácil de cuidar, por favor.',
      precio: '$10.000 – $20.000',
      url: '',
    },
    {
      nombre: 'Gift card de librería o café',
      detalle: 'Para gastarla pensando en ti.',
      precio: 'Desde $10.000',
      url: '',
    },
    {
      nombre: 'Algo rico para compartir',
      detalle: 'Un vino, chocolates o lo que se te ocurra para la mesa.',
      precio: 'Libre',
      url: '',
    },
  ],
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

setText('title', invitacion.titulo);
setText('subtitle', invitacion.bajada);
setText('hero-meta', [invitacion.fechaTexto, invitacion.lugarTexto]
  .filter((value) => value && value !== 'Por confirmar')
  .join(' · '));
setText('description', invitacion.descripcion);
setText('date', invitacion.fechaTexto);
setText('place', invitacion.lugarTexto);
setText('arrival', invitacion.horaLlegada);
setText('note', invitacion.nota);
setText('wishlist-intro', invitacion.wishlistIntro);
setText('footer', `Con cariño, ${invitacion.anfitrion}`);
document.title = invitacion.titulo;

if (invitacion.mapsUrl) {
  const maps = document.getElementById('maps');
  maps.href = invitacion.mapsUrl;
  maps.hidden = false;
}

// Wishlist
const wishlistEl = document.getElementById('wishlist-items');
for (const item of invitacion.wishlist) {
  const card = document.createElement('article');
  card.className = 'gift';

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
  if (item.precio) {
    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = item.precio;
    meta.append(price);
  }
  if (item.url) {
    const link = document.createElement('a');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Ver idea';
    meta.append(link);
  }
  card.append(meta);
  wishlistEl.append(card);
}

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
document.getElementById('rsvp-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const hint = document.getElementById('rsvp-hint');
  if (!invitacion.whatsapp) {
    hint.textContent = 'Falta configurar el número de WhatsApp de confirmación.';
    hint.hidden = false;
    return;
  }
  const name = document.getElementById('rsvp-name').value.trim();
  const guests = document.getElementById('rsvp-guests').value;
  const extra = document.getElementById('rsvp-extra').value.trim();
  const lines = [
    `¡Hola ${invitacion.anfitrion}! Soy ${name || '…'}.`,
    'Confirmo mi asistencia a tu cumpleaños.',
    guests + '.',
  ];
  if (extra) lines.push(extra);
  const url = `https://wa.me/${invitacion.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noreferrer');
});

// Confeti simple en canvas, sin dependencias.
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
const colors = ['#ff5d8f', '#ffb703', '#8ecae6', '#90e0a8', '#cdb4db'];
let pieces = [];
let raf = null;

const resize = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};
resize();
window.addEventListener('resize', resize);

const frame = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((p) => p.y < canvas.height + 30);
  for (const p of pieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spin;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  raf = pieces.length ? requestAnimationFrame(frame) : null;
  if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
};

const launch = () => {
  for (let i = 0; i < 140; i += 1) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.3,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vy: 2 + Math.random() * 3,
      vx: -1.5 + Math.random() * 3,
      angle: Math.random() * Math.PI,
      spin: -0.1 + Math.random() * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  if (!raf) raf = requestAnimationFrame(frame);
};

document.getElementById('celebrate').addEventListener('click', launch);
launch();
