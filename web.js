// La web se pinta con los datos de mundos.js. Hay tres vistas: la portada, un apartado (todos usan la misma) y su historia.
// La dirección decide cuál: sin nada, la portada; #flamenca, #invitada, #bebe, #complementos o #historia, el resto.
{
  const $ = (s, en = document) => en.querySelector(s);
  const $$ = (s, en = document) => [...en.querySelectorAll(s)];
  const mundo = id => MUNDOS.find(m => m.id === id);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');

  // ---- Fotos: siempre dos tamaños, y el navegador elige ----
  const etiqueta = (src, grande, w1, w2, w, h, sizes, alt, extra = '') =>
    `<img src="${src}" srcset="${src} ${w1}w, ${grande} ${w2}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" decoding="async" draggable="false" ${extra}>`;
  const LUEGO = 'loading="lazy"';
  const fotoPieza = (p, sizes, alt, extra = LUEGO) =>
    etiqueta(`piezas/${p.foto}-800.webp`, `piezas/${p.foto}-1800.webp`, p.ancho, Math.round(p.ancho * 2.25), p.ancho, 800, sizes, alt, extra);
  const fotoDetalle = (p, i, sizes, extra = LUEGO) => {
    const [w, h] = p.detalles[i], menor = w > h ? 1000 : 700, base = `detalles/${p.foto}-${i + 1}-`;
    return etiqueta(`${base}${menor}.webp`, `${base}${w}.webp`, menor, w, w, h, sizes, `${p.nombre}, de cerca`, extra);
  };
  const escena = (n, sizes, extra = LUEGO) => etiqueta(`escenas/${n}-1000.webp`, `escenas/${n}-2200.webp`, 1000, 2200, 2200, 1500, sizes, '', extra);

  // ---- Vistas ----
  const pie = id => `
    <footer class="pie">
      <nav aria-label="Otros apartados">${MUNDOS.filter(m => m.id !== id).map(m => `<a href="#${m.id}">${m.nombre}</a>`).join('')}</nav>
      <div><a class="nombre" href="#">Teresa Sutilo</a>${id === 'historia' ? '' : '<a class="enlace" href="#historia">Su historia</a>'}<a class="enlace" href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a><a class="enlace" data-contacto>Contacto</a></div>
    </footer>`;

  const casa = () => {
    const puertas = [...MUNDOS, NOVIA];
    const marco = (src, id, alt = '') => `<img src="${src}" data-foto="${id}" alt="${alt}" ${id ? '' : 'class="visible" fetchpriority="high"'} decoding="async">`;
    return `
    <section class="casa">
      <div class="casa-centro">
        <h1 tabindex="-1"><span>Teresa</span> <span>Sutilo</span></h1>
        <div class="marco">${marco(`piezas/${CASA.puerta}-1800.webp`, '', 'Vestido rojo con el escote de volantes, en un patio con plantas')}
          ${puertas.map(m => marco(m === NOVIA ? 'fotos/novia.webp' : `piezas/${m.puerta}-1800.webp`, m.id)).join('')}</div>
      </div>
      <nav class="puertas" aria-label="Apartados">${puertas.map(m => m.aviso
        ? `<span data-puerta="${m.id}">${m.nombre}<small>${m.aviso}</small></span>`
        : `<a href="#${m.id}" data-puerta="${m.id}">${m.nombre}</a>`).join('')}</nav>
    </section>`;
  };

  const apartado = m => {
    const indice = f => m.piezas.findIndex(p => p.foto === f);
    const deCerca = (f, clase = '') => { const i = indice(f), p = m.piezas[i];
      return `
      <section class="cerca ${clase}">${fotoPieza(p, '(max-width:800px) 100vw, 58vw', p.nombre).replace('<img', '<img class="grande"')}
        <div class="lado"><div><h2>${p.nombre}</h2><p>${p.texto}.</p><button class="enlace" data-pieza="${i}">Ver las fotos</button></div>${fotoDetalle(p, 0, '(max-width:800px) 65vw, 430px')}</div>
      </section>`; };
    const ajuste = { flamenca: 23.4, invitada: 27.4, bebe: 38, complementos: 15.6 }[m.id];
    return `
    <section class="entrada" style="--letra:${ajuste}">${escena(m.entrada, '(max-width:800px) 160vw, 100vw', 'fetchpriority="high"')}<h1 tabindex="-1">${m.nombre}</h1></section>
    <section class="piezas">
      <div class="piezas-cabecera"><p>${m.texto}</p><div class="flechas"><button data-pasa="-1">Anterior</button><button data-pasa="1">Siguiente</button></div></div>
      <div class="tira" tabindex="0" aria-label="Piezas de ${m.nombre}">${m.piezas.map((p, i) => `<button class="pieza" data-pieza="${i}">${fotoPieza(p, '(max-width:800px) 80vw, 45vw', '')}<span>${p.nombre}</span></button>`).join('')}</div>
      <div class="avance"><i></i></div>
    </section>
    ${deCerca(m.destacados[0])}
    <section class="telas">${m.telas.map(t => escena(t, '(max-width:800px) 100vw, 50vw')).join('')}</section>
    ${deCerca(m.destacados[1], 'vuelta')}
    ${pie(m.id)}`;
  };

  const historia = () => `
    <section class="historia"><img src="fotos/etiqueta-1160.webp" width="1160" height="1160" alt="Etiqueta bordada con un clavel y el nombre Teresa Sutilo">
      <div><h1 tabindex="-1">Las cosas bien hechas</h1>
        <p>Teresa Sutilo cose en Sevilla. Flamenca por pasión, hace a medida trajes de flamenca, vestidos de invitada, ropa de bebé y complementos. También arregla prendas.</p>
        <p>Le encantan las flores. Las plantas que asoman en estas fotos son las de su patio, y las cuida ella.</p></div>
    </section>${pie('historia')}`;

  // ---- Color del apartado ----
  const pintaColor = ({ fondo, tinta }) => {
    document.documentElement.style.setProperty('--fondo', fondo);
    document.documentElement.style.setProperty('--tinta', tinta);
  };

  // ---- Lo que hace cada vista una vez pintada ----
  const activaCasa = () => {
    const fotos = $$('.marco img'), nombres = $$('[data-puerta]');
    const muestra = id => {
      pintaColor(id ? [...MUNDOS, NOVIA].find(m => m.id === id) : CASA);
      fotos.forEach(f => f.classList.toggle('visible', f.dataset.foto === (id || '')));
      nombres.forEach(n => n.classList.toggle('elegida', n.dataset.puerta === id));
    };
    nombres.forEach(n => {
      n.addEventListener('pointerenter', e => e.pointerType === 'mouse' && muestra(n.dataset.puerta));
      n.addEventListener('focus', () => n.matches(':focus-visible') && muestra(n.dataset.puerta));
    });
    $('.puertas').addEventListener('pointerleave', () => muestra());
    $('.puertas').addEventListener('focusout', e => e.currentTarget.contains(e.relatedTarget) || muestra());
    // En pantallas táctiles, Novia no lleva a ningún sitio: al tocarla solo enseña su tarjeta
    $('[data-puerta=novia]').addEventListener('click', () => muestra('novia'));
  };
  const activaApartado = () => {
    const tira = $('.piezas .tira'), marca = $('.avance i');
    const mide = () => {
      const visto = Math.min(1, tira.clientWidth / tira.scrollWidth), punto = tira.scrollLeft / Math.max(1, tira.scrollWidth - tira.clientWidth);
      marca.style.width = visto * 100 + '%'; marca.style.left = punto * (1 - visto) * 100 + '%';
    };
    tira.addEventListener('scroll', mide, { passive: true });
    new ResizeObserver(mide).observe(tira);
    $$('[data-pasa]').forEach(b => b.onclick = () => tira.scrollBy({ left: b.dataset.pasa * tira.clientWidth * .7, behavior: quieto.matches ? 'auto' : 'smooth' }));
    arrastrable(tira);
  };

  // ---- Ir de una vista a otra ----
  let actual = null, primera = true;
  const pinta = () => {
    const id = location.hash.slice(1);
    actual = mundo(id) || null;
    const enHistoria = id === HISTORIA.id, enCasa = !actual && !enHistoria;
    const cambia = () => {
      document.body.classList.toggle('en-casa', enCasa);
      pintaColor(actual || (enHistoria ? HISTORIA : CASA));
      $('#vista').innerHTML = actual ? apartado(actual) : enHistoria ? historia() : casa();
      $$('[data-contacto]').forEach(a => Object.assign(a, { href: CONTACTO, target: '_blank', rel: 'noopener' }));
      if (actual) activaApartado(); else if (enCasa) activaCasa();
      document.title = (actual ? actual.nombre + ', ' : enHistoria ? 'Su historia, ' : '') + 'Teresa Sutilo' + (enCasa ? ', hecho a mano y a medida en Sevilla' : '');
      scrollTo(0, 0);
      if (!primera) $('#vista h1').focus({ preventScroll: true });
      primera = false;
    };
    if (document.startViewTransition && !primera && !quieto.matches) document.startViewTransition(cambia); else cambia();
  };

  // ---- Arrastrar con el ratón ----
  let arrastre = null;
  const arrastrable = t => {
    t.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) arrastre = { t, x: e.clientX, desde: t.scrollLeft, movido: false }; });
    t.addEventListener('click', e => { if (t.dataset.movido) { e.stopPropagation(); e.preventDefault(); } }, true);
  };
  addEventListener('pointermove', e => {
    if (!arrastre) return;
    const d = e.clientX - arrastre.x;
    if (Math.abs(d) > 6 && !arrastre.movido) { arrastre.movido = true; arrastre.t.dataset.movido = 1; arrastre.t.classList.add('arrastrando'); }
    if (arrastre.movido) arrastre.t.scrollLeft = arrastre.desde - d;
  });
  const suelta = () => { if (!arrastre) return; const { t } = arrastre; arrastre = null; setTimeout(() => { delete t.dataset.movido; t.classList.remove('arrastrando'); }); };
  addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);

  // ---- Ficha de una pieza ----
  const ficha = $('#ficha');
  let i = 0;
  const abre = n => {
    i = (n + actual.piezas.length) % actual.piezas.length;
    const p = actual.piezas[i];
    $('#ficha-nombre').textContent = p.nombre;
    $('#ficha-texto').textContent = p.texto;
    $('#ficha-fotos').innerHTML = fotoPieza(p, '(max-width:800px) 92vw, 65vw', p.nombre, '') + p.detalles.map((_, k) => fotoDetalle(p, k, '(max-width:800px) 92vw, 55vw', '')).join('');
    $('#ficha-fotos').scrollLeft = 0;
    if (!ficha.open) ficha.showModal();
  };
  $('#vista').addEventListener('click', e => { const b = e.target.closest('[data-pieza]'); if (b) abre(+b.dataset.pieza); });
  $('#ficha-antes').onclick = () => abre(i - 1);
  $('#ficha-despues').onclick = () => abre(i + 1);
  $('#ficha-cerrar').onclick = () => ficha.close();
  arrastrable($('#ficha-fotos'));

  // ---- Menú ----
  const menu = $('#menu');
  $('#menu-lista').innerHTML = `<a href="#">Inicio</a>${MUNDOS.map(m => `<a href="#${m.id}">${m.nombre}</a>`).join('')}<span>${NOVIA.nombre}<small>${NOVIA.aviso}</small></span><a href="#historia">${HISTORIA.nombre}</a>`;
  $('#abrir-menu').onclick = () => menu.showModal();
  $('#cerrar-menu').onclick = () => menu.close();
  $('#menu-lista').addEventListener('click', e => e.target.closest('a') && menu.close());

  addEventListener('hashchange', () => { ficha.close(); menu.close(); pinta(); });
  pinta();
}
