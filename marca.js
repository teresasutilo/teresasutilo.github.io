// Lo común a toda la marca: pasar de un mundo a otro, el menú, la ficha de cada pieza y las tiras que se arrastran.
const $ = s => document.querySelector(s);
const MUNDOS = [['flamenca', 'Flamenca'], ['invitada', 'Invitada'], ['bebe', 'Bebé'], ['complementos', 'Complementos']];
const foto = (p, sizes, alt = p.n) => `<img loading="lazy" decoding="async" draggable="false" src="piezas/${p.f}-800.webp" srcset="piezas/${p.f}-800.webp ${p.w}w, piezas/${p.f}-1800.webp ${Math.round(p.w * 2.25)}w" sizes="${sizes}" width="${p.w}" height="800" alt="${alt}">`;
const otros = id => `<nav class="otros" aria-label="Otros apartados">${MUNDOS.filter(m => m[0] !== id).map(m => `<a href="#${m[0]}">${m[1]}</a>`).join('')}</nav>`;
// Pone los colores de un mundo sin salir de donde estamos (lo usa la portada); los colores están en marca.css
const ambiente = m => { document.body.dataset.tono = m; };

// Boceto común para los mundos que aún no tienen su propio diseño
const boceto = id => { const c = COLECCIONES.find(c => c.id === id);
  return `<section class="boceto"><h1>${c.n}</h1><div class="${c.apaisada ? 'ap' : ''}">${c.piezas.map((p, i) => `<button data-c="${id}" data-i="${i}">${foto(p, c.apaisada ? '50vw' : '(max-width:800px) 46vw, 31vw', '')}<span>${p.n}</span></button>`).join('')}</div></section>${otros(id)}`; };

function pinta() {
  let id = location.hash.slice(1); if (id === 'cita') return;
  if (!MUNDOS.some(m => m[0] === id)) id = 'casa';
  const cambia = () => {
    delete document.body.dataset.tono;
    document.body.dataset.mundo = id;
    const v = VISTAS[id]; $('#vista').innerHTML = v ? v() : boceto(id); v?.lista?.($('#vista'));
    document.querySelectorAll('.tira').forEach(arrastra);
    scrollTo({ top: 0, behavior: 'instant' });
  };
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.startViewTransition && !quieto && $('#vista').children.length ? document.startViewTransition(cambia) : cambia();
}

// Tiras: con el ratón se arrastran; con el dedo y el teclado van solas
function arrastra(t) {
  if (t.dataset.lista) return; t.dataset.lista = 1;
  let x = null, s = 0, mov = false;
  t.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { x = e.clientX; s = t.scrollLeft; mov = false; } });
  addEventListener('pointermove', e => { if (x === null) return; const d = e.clientX - x; if (Math.abs(d) > 6) { mov = true; t.classList.add('arrastra'); } if (mov) t.scrollLeft = s - d; });
  addEventListener('pointerup', () => { x = null; setTimeout(() => t.classList.remove('arrastra')); });
  t.addEventListener('click', e => { if (mov) { e.stopPropagation(); e.preventDefault(); mov = false; } }, true);
}

// Ficha
let fCol, fI = 0;
function verPieza(c, i) {
  fCol = c; fI = (i + c.piezas.length) % c.piezas.length; const p = c.piezas[fI];
  $('#f-n').textContent = p.n; $('#f-d').textContent = p.d;
  $('#f-tira').innerHTML = `<img draggable="false" src="piezas/${p.f}-1800.webp" width="${p.w}" height="800" alt="${p.n}, foto entera">` + p.det.map(([a, h], k) => `<img draggable="false" src="detalles/${p.f}-${k + 1}-${a}.webp" width="${a}" height="${h}" alt="${p.n}, detalle ${k + 1}">`).join('');
  $('#f-tira').scrollLeft = 0; if (!$('#ficha').open) $('#ficha').showModal();
}
$('#f-a').onclick = () => verPieza(fCol, fI - 1); $('#f-s').onclick = () => verPieza(fCol, fI + 1); $('#f-c').onclick = () => $('#ficha').close();
document.addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (b) return verPieza(COLECCIONES.find(c => c.id === b.dataset.c), +b.dataset.i);
  if (e.target.closest('[data-baja]')) { e.preventDefault(); $('#cita').scrollIntoView(); }
});

// Menú
$('#menu nav').innerHTML = `<a href="#">Inicio</a>` + MUNDOS.map(m => `<a href="#${m[0]}">${m[1]}</a>`).join('') + '<span>Novia<small>Próximamente</small></span>';
$('#abrir').onclick = () => $('#menu').showModal(); $('#cerrar').onclick = () => $('#menu').close();
$('#menu nav').addEventListener('click', e => e.target.closest('a') && $('#menu').close());
document.addEventListener('click', e => { const a = e.target.closest('a[href="#"]'); if (a) { e.preventDefault(); if (location.hash && location.hash !== '#') location.hash = ''; else scrollTo({ top: 0, behavior: 'smooth' }); } });
arrastra($('#f-tira'));
addEventListener('hashchange', pinta); pinta();
