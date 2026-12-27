import './style.css';

// Edita estos datos para personalizar la invitación.
const invitacion = {
  titulo: '¡Cumpleaños!',
  bajada: 'Estás invitado/a a celebrar',
  fechaTexto: 'Por confirmar',
  horaTexto: 'Por confirmar',
  lugarTexto: 'Por confirmar',
  // Ejemplo: '2027-01-15T21:00:00-03:00'. Déjalo en null para ocultar la cuenta regresiva.
  fechaISO: null,
  // Ejemplo: 'https://wa.me/56912345678?text=Confirmo%20mi%20asistencia'
  rsvpUrl: '',
  mapsUrl: '',
  nota: '',
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

setText('title', invitacion.titulo);
setText('subtitle', invitacion.bajada);
setText('date', invitacion.fechaTexto);
setText('time', invitacion.horaTexto);
setText('place', invitacion.lugarTexto);
setText('note', invitacion.nota);
document.title = invitacion.titulo;

for (const [id, url] of [['rsvp', invitacion.rsvpUrl], ['maps', invitacion.mapsUrl]]) {
  if (url) {
    const link = document.getElementById(id);
    link.href = url;
    link.hidden = false;
  }
}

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

document.getElementById('celebrate').addEventListener('click', launch);
launch();
