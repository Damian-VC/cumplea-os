import './style.css';

// ============================================================
// Edita estos datos para personalizar la invitación.
// Fecha, lugar y nombre reales; wishlist aún de ejemplo.
// ============================================================
const invitacion = {
  anfitrion: 'Vanessa',
  titulo: '¡Te invito a mi cumpleaños!',
  bajada:
    'Con mucho cariño los invito a celebrar un nuevo año conmigo. Esta vez la temática será "¡Me equivoqué de lugar!", solo outfits producidos 😈',
  descripcion: 'Todo lo que tienes que saber para llegar a nuestra cita.',
  fechaTexto: 'Viernes 29 de enero de 2027 · desde las 20:00 hrs',
  lugarTexto: 'Sala multiuso de la Torre A, Arcadia 1431, San Miguel',
  horaLlegada: 'Desde las 20:00 hrs',
  nota: 'Si traes acompañante, avísame al confirmar.',
  fechaISO: '2027-01-29T20:00:00-03:00',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arcadia+1431%2C+San+Miguel',
  wishlistIntro:
    'Si no sabes qué regalarme y puedes hacerlo, estas cosas me podrían gustar.',
  wishlist: [
    { nombre: 'Gift card de mi tatuador favorito', detalle: 'Lo que sea su cariño', emoji: '🖋️', url: 'https://www.instagram.com/seiscaminosdeldolor', imagen: 'https://customlabtattoo.com/cdn/shop/files/CustomLabTattooGIFTCARD_100.png?v=1720687900&width=533' },
    { nombre: 'Tacita de Snobi', detalle: '', emoji: '☕', url: 'https://www.instagram.com/share/HtmKWahLx' },
    { nombre: 'Vinilo AM — Arctic Monkeys', detalle: '', emoji: '💿', url: 'https://thrills.cl/products/arctic-monkeys-am-dl-card', imagen: 'https://cdn.shopify.com/s/files/1/0879/4144/7984/files/ARCTIC3.png?v=1725410395' },
    { nombre: 'Vinilo Papota — Ca7riel y Paco Amoroso', detalle: '', emoji: '💿', url: 'https://capridiscos.cl/products/catriel-y-paco-amoroso-papota-tiny-desk-lp-vinilo-oficial', imagen: 'https://capridiscos.cl/cdn/shop/files/catriel-paco-amoroso-papota-vinilo.png?v=1791846787&width=800' },
    { nombre: 'Vinilo La vida era más corta — Milo J', detalle: '', emoji: '💿', url: 'https://tocadiscos.cl/producto/milo-j-la-vida-era-mas-corta-2lp/', imagen: 'https://capridiscos.cl/cdn/shop/files/milo-j-la-vida-era-mas-corta-vinilo.png?v=1795026643&width=800' },
    { nombre: 'Delineador Maybelline Master Ink / Lasting Drama matte waterproof', detalle: '', emoji: '🖊️', url: 'https://www.farmaciasahumada.cl/delineador-de-ojos-maybelline-lasting-drama-matte-waterproof-4-ml-83527.html', imagen: 'https://cdn.shopify.com/s/files/1/0353/2659/1109/products/Y7422491_e2903ce7-c605-4393-af40-7f84be1f40d0_600x.jpg?v=1606421255' },
    { nombre: 'Entraditas al cine', detalle: '', emoji: '🎬', url: '' },
    { nombre: 'Vinilo Clancy — Twenty One Pilots', detalle: '', emoji: '💿', url: 'https://www.plazamusica.cl/product/vinilo-twenty-one-pilots-clancy-1lp', imagen: 'https://www.toucanrecords.com/cdn/shop/files/twenty-one-pilots-clancy-packshot-0998.jpg?v=1718825793&width=800' },
    { nombre: 'Plumones Sharpie doble punta, colores', detalle: '', emoji: '🖍️', url: 'https://www.falabella.com/falabella-cl/product/144608888/Marcador-Sharpie-Doble-Punta-8-colores-Permanente/144608889', imagen: 'https://cdn.shopify.com/s/files/1/2129/8167/products/33616410119_4_20.jpg?v=1709266003' },
    { nombre: 'Cuadro de un álbum que me guste', detalle: '', emoji: '🖼️', url: 'https://copstorecl.com/', imagen: 'https://copstorecl.com/cdn/shop/files/SHOPIFY_18.png?v=1779171281&width=533' },
    { nombre: 'Teabags de Adagio', detalle: '', emoji: '🍵', url: 'https://adagio.cl/collections/regalos-teabags', imagen: 'https://adagio.cl/cdn/shop/files/caja36teabags.webp?v=1768938939&width=800' },
    { nombre: 'Matcha ceremonial AOI', detalle: '', emoji: '🍵', url: 'https://www.lider.cl/ip/Matcha-Ceremonial-AOI-30-g/00063146521353', imagen: 'https://media.falabella.com/falabellaCL/152491018_01/public' },
    { nombre: 'Cositas varias de HxH', detalle: '', emoji: '🎁', url: '' },
    { nombre: 'Cositas varias de Avatar: The Last Airbender', detalle: '', emoji: '🎁', url: '' },
    { nombre: 'Jueguitos de mesa', detalle: '', emoji: '🎲', url: '' },
    { nombre: 'Salida a brunchear', detalle: '', emoji: '🥐', url: '' },
    { nombre: 'Wallflower White Tea & Sage — Bath & Body Works', detalle: '', emoji: '🌿', url: 'https://www.bathandbodyworks.cl/white-tea-sage-14006359-bw1619', imagen: 'https://www.bathandbodyworks.com/on/demandware.static/-/Sites-master-catalog/default/dwbec436ca/hires/028008671_alt_1.jpg?sw=600&q=75' },
    { nombre: 'Set de aritos SIN NÍQUEL', detalle: '', emoji: '✨', url: '' },
    { nombre: 'Cuadros de cositas bonitas, distintos tamaños', detalle: 'Lo que sea su cariño', emoji: '🖼️', url: '' },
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
// entre las 3 filas (10, 9 y 9), sin repetirse. Cada fila se duplica
// para el loop continuo; no se remezcla en movimiento.
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const ROWS = 3;
const dealt = shuffle(collageImages);
for (let r = 0; r < ROWS; r++) {
  const row = document.createElement('div');
  row.className = 'collage-row' + (r % 2 ? ' reverse' : '');
  const track = document.createElement('div');
  track.className = 'collage-track';
  const mine = dealt.filter((_, i) => i % ROWS === r);
  for (const src of [...mine, ...mine]) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    track.append(img);
  }
  row.append(track);
  collageEl.append(row);
}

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

// Wishlist completa, sin paginación
const wishlistEl = document.getElementById('wishlist-items');
invitacion.wishlist.forEach((item, index) => {
  const card = document.createElement('article');
  card.className = 'gift';

  const thumb = document.createElement('div');
  thumb.className = 'gift-thumb';
  thumb.textContent = item.emoji || '🎁';
  thumb.setAttribute('aria-hidden', 'true');
  if (item.imagen) {
    const img = document.createElement('img');
    img.src = item.imagen;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => img.remove());
    thumb.append(img);
  }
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

  const reserveBtn = document.createElement('button');
  reserveBtn.className = 'button secondary gift-button';
  reserveBtn.type = 'button';
  reserveBtn.textContent = 'Reservar';
  reserveBtn.dataset.reserve = String(index);
  card.append(reserveBtn);

  wishlistEl.append(card);
});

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

// Confirmación de asistencia en la página (API + Redis)
const plusOneCheckbox = document.getElementById('rsvp-plus-one');
const plusOneName = document.getElementById('rsvp-plus-one-name');
plusOneCheckbox.addEventListener('change', () => {
  plusOneName.hidden = !plusOneCheckbox.checked;
  if (plusOneCheckbox.checked) plusOneName.focus();
});

const hint = document.getElementById('rsvp-hint');
const isAdmin = new URLSearchParams(location.search).has('admin');
const adminKey = () => {
  let key = sessionStorage.getItem('adminKey');
  if (!key) {
    key = window.prompt('Clave de administración') || '';
    sessionStorage.setItem('adminKey', key);
  }
  return key;
};
const showHint = (text) => { hint.textContent = text; hint.hidden = false; };

async function loadRsvp() {
  try {
    const res = await fetch('/api/rsvp');
    if (!res.ok) return;
    const { list } = await res.json();
    const ul = document.getElementById('rsvp-list');
    ul.innerHTML = '';
    for (const person of list) {
      const li = document.createElement('li');
      li.textContent = person.name + (person.plusOne ? ' +1' : '');
      if (isAdmin) {
        const del = document.createElement('button');
        del.className = 'admin-del';
        del.textContent = '✕';
        del.title = 'Borrar confirmación';
        del.addEventListener('click', async () => {
          const res = await fetch('/api/rsvp', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey() },
            body: JSON.stringify({ name: person.name }),
          }).catch(() => null);
          if (res?.status === 401) {
            sessionStorage.removeItem('adminKey');
            window.alert('Clave incorrecta o ADMIN_KEY no configurada en Vercel.');
          } else if (!res?.ok) {
            window.alert('No se pudo borrar, inténtalo de nuevo.');
          }
          loadRsvp();

        });
        li.append(del);
      }
      ul.append(li);
    }
    document.getElementById('rsvp-empty').hidden = list.length > 0;
    document.getElementById('rsvp-count').textContent = list.length ? `(${list.length})` : '';
  } catch { /* sin conexión: la lista queda vacía */ }
}
loadRsvp();

const rsvpToggle = document.getElementById('rsvp-toggle');
const rsvpPanel = document.getElementById('rsvp-panel');
const setRsvpOpen = (open) => {
  rsvpPanel.hidden = !open;
  rsvpToggle.setAttribute('aria-expanded', String(open));
  rsvpToggle.classList.toggle('open', open);
};
rsvpToggle.addEventListener('click', () => setRsvpOpen(rsvpPanel.hidden));
if (isAdmin) setRsvpOpen(true);

document.getElementById('rsvp-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('rsvp-name').value.trim();
  if (!name) return showHint('Cuéntame tu nombre para confirmar.');
  hint.hidden = true;
  const res = await fetch('/api/rsvp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      plusOne: plusOneCheckbox.checked,
      plusOneName: plusOneName.value,
      extra: document.getElementById('rsvp-extra').value,
      website: document.getElementById('rsvp-website').value,
    }),
  }).catch(() => null);
  if (res?.status === 201) {
    showHint('¡Listo! Tu asistencia quedó confirmada 🎉');
    event.target.reset();
    plusOneName.hidden = true;
    setRsvpOpen(true);
    loadRsvp();
  } else if (res?.status === 409) {
    showHint('Ese nombre ya está en la lista de confirmados.');
  } else if (res?.status === 429) {
    showHint('Demasiados intentos seguidos, espera un rato.');
  } else {
    showHint('No se pudo confirmar ahora, inténtalo de nuevo en un rato.');
  }
});

// Reservas de la wishlist
async function loadReservations() {
  try {
    const res = await fetch('/api/reserve');
    if (!res.ok) return;
    const { reserved } = await res.json();
    document.querySelectorAll('[data-reserve]').forEach((btn) => {
      if (reserved.includes(btn.dataset.reserve)) {
        btn.textContent = 'Reservado ✓';
        btn.disabled = true;
        if (isAdmin && !btn.parentElement.querySelector('.admin-release')) {
          const rel = document.createElement('button');
          rel.className = 'button secondary gift-button admin-release';
          rel.textContent = 'Liberar reserva (admin)';
          rel.addEventListener('click', async () => {
            const res = await fetch('/api/reserve', {
              method: 'DELETE',
              headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey() },
              body: JSON.stringify({ itemId: btn.dataset.reserve }),
            }).catch(() => null);
            if (res?.status === 401) {
              sessionStorage.removeItem('adminKey');
              window.alert('Clave incorrecta o ADMIN_KEY no configurada en Vercel.');
              return;
            }
            if (!res?.ok) {
              window.alert('No se pudo liberar, inténtalo de nuevo.');
              return;
            }
            location.reload();
          });
          btn.after(rel);
        }
      }
    });
  } catch { /* sin conexión: quedan como disponibles */ }
}
loadReservations();

// Carrusel de la wishlist: flechas y puntos por página
const track = document.getElementById('wishlist-items');
const dotsEl = document.getElementById('wishlist-dots');
const pageCount = () => Math.max(1, Math.round(track.scrollWidth / track.clientWidth));
const renderDots = () => {
  const pages = pageCount();
  const current = Math.min(pages - 1, Math.round(track.scrollLeft / track.clientWidth));
  dotsEl.innerHTML = '';
  for (let i = 0; i < pages; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot' + (i === current ? ' active' : '');
    dot.setAttribute('aria-label', `Ir a la página ${i + 1} de la wishlist`);
    dot.addEventListener('click', () =>
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }),
    );
    dotsEl.append(dot);
  }
};
document.getElementById('wishlist-prev').addEventListener('click', () =>
  track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' }),
);
document.getElementById('wishlist-next').addEventListener('click', () =>
  track.scrollBy({ left: track.clientWidth, behavior: 'smooth' }),
);
track.addEventListener('scroll', () => requestAnimationFrame(renderDots), { passive: true });
window.addEventListener('resize', renderDots);
renderDots();

document.querySelectorAll('[data-reserve]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.parentElement.querySelector('.reserve-form')) return;
    const form = document.createElement('form');
    form.className = 'reserve-form';
    form.innerHTML = `
      <input type="text" placeholder="Tu nombre (no se muestra)" aria-label="Tu nombre" required />
      <button class="button primary" type="submit">Confirmar reserva</button>
      <p class="hint" hidden></p>`;
    btn.after(form);
    form.querySelector('input').focus();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = form.querySelector('input').value.trim();
      const note = form.querySelector('.hint');
      const res = await fetch('/api/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: btn.dataset.reserve, name }),
      }).catch(() => null);
      if (res?.status === 201) {
        const { code } = await res.json();
        btn.textContent = 'Reservado ✓';
        btn.disabled = true;
        note.textContent = `¡Reservado! Guarda tu código por si quieres liberarla: ${code}`;
        note.hidden = false;
        form.querySelector('input').remove();
        form.querySelector('button').remove();
      } else if (res?.status === 409) {
        btn.textContent = 'Reservado ✓';
        btn.disabled = true;
        note.textContent = 'Uy, alguien lo reservó justo antes que tú.';
        note.hidden = false;
      } else {
        note.textContent = 'No se pudo reservar ahora, inténtalo de nuevo en un rato.';
        note.hidden = false;
      }
    });
  });
});


// Menú: al hacer scroll la barra se reduce a hamburguesa a la izquierda
const topbar = document.getElementById('topbar');
const hamburger = document.getElementById('hamburger');
const menuPanel = document.getElementById('menu-panel');
const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 120);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
hamburger.addEventListener('click', () => {
  const open = menuPanel.hidden;
  menuPanel.hidden = !open;
  hamburger.setAttribute('aria-expanded', String(open));
});
menuPanel.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    menuPanel.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
  }),
);
