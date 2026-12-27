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
  const marca = cual => `<i class="marca ${cual}" aria-hidden="true"></i>`; // los logos (carpeta marca/) toman el color del texto
  const fotoPieza = (p, sizes, alt, extra = LUEGO) =>
    etiqueta(`piezas/${p.foto}-800.webp`, `piezas/${p.foto}-1800.webp`, p.ancho, Math.round(p.ancho * 2.25), p.ancho, 800, sizes, alt, extra);
  const fotoDetalle = (p, i, sizes, extra = LUEGO) => {
    const [w, h] = p.detalles[i], menor = w > h ? 1000 : 700, base = `detalles/${p.foto}-${i + 1}-`;
    return etiqueta(`${base}${menor}.webp`, `${base}${w}.webp`, menor, w, w, h, sizes, `${p.nombre}, de cerca`, extra);
  };
  const escena = (n, sizes, extra = LUEGO) => etiqueta(`escenas/${n}-1000.webp`, `escenas/${n}-2200.webp`, 1000, 2200, 2200, 1500, sizes, '', extra);
  const tela = n => etiqueta(`escenas/${n}-700.webp`, `escenas/${n}-1400.webp`, 700, 1400, 1400, 2100, '(max-width:800px) 100vw, 33vw', '', LUEGO);

  // ---- Flechas en los extremos de una tira ----
  const flecha = (d, n) => `<button type="button" class="flecha" data-pasa="${d}" aria-label="${n}"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${d < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}"/></svg></button>`;
  const flechas = flecha(-1, 'Ver las anteriores') + flecha(1, 'Ver las siguientes');
  const activaFlechas = caja => {
    const tira = $('.tira', caja), [a, b] = $$('.flecha', caja);
    const mide = () => { a.disabled = tira.scrollLeft < 8; b.disabled = tira.scrollLeft > tira.scrollWidth - tira.clientWidth - 8; };
    tira.addEventListener('scroll', mide, { passive: true });
    new ResizeObserver(mide).observe(tira);
    [a, b].forEach(f => f.onclick = () => tira.scrollBy({ left: f.dataset.pasa * tira.clientWidth * .7, behavior: quieto.matches ? 'auto' : 'smooth' }));
    return mide;
  };

  // ---- Vistas ----
  const IG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/></svg>';
  const pie = m => `
    <footer class="pie">
      <nav aria-label="Otros apartados">${[...MUNDOS, HISTORIA].filter(x => x !== m).map(x => `<a href="#${x.id}">${x.nombre}</a>`).join('')}</nav>
      <div class="tarjeta" style="--t-fondo:${m.tarjeta[0]};--t-luna:${m.tarjeta[1]};--t-tinta:${m.tarjeta[2]}"><svg class="lunares" aria-hidden="true"><path/></svg>
        <div><a class="nombre" href="#">Teresa Sutilo</a><p>Hecho a mano y a medida en Sevilla</p>
          <div class="botones"><a class="boton" data-contacto>Contacto</a><a class="redondo" href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${IG}</a></div></div>
        ${m === HISTORIA ? '' : bordado('(max-width:800px) 62vw, 30vw')}</div>
    </footer>`;
  const bordado = (sizes, extra = LUEGO) => `<img class="bordado" src="fotos/bordado-500.webp" srcset="fotos/bordado-500.webp 500w, fotos/bordado-1160.webp 1160w" sizes="${sizes}" width="1160" height="783" alt="Bordado con un clavel y el nombre Teresa Sutilo" ${extra}>`;

  // ---- Lunares del pie: crecen hacia el lado libre (derecha en ordenador, abajo en móvil) ----
  const activaLunares = () => {
    const svg = $('.lunares');
    if (!svg) return;
    new ResizeObserver(() => {
      const w = svg.clientWidth, h = svg.clientHeight, alto = w < 800, P = alto ? 38 : Math.max(46, w / 27);
      let d = '';
      for (let f = -1; f * P * .86 < h + P; f++) for (let c = -1; c * P < w + P; c++) {
        const x = c * P + (f % 2 ? P / 2 : 0), y = f * P * .86, q = alto ? (y / h - .47) / .42 : (x / w - .46) / .42;
        const R = P * .285 * Math.min(1, Math.max(0, q)) ** .8;
        if (R > .8) d += `M${(x - R).toFixed(1)} ${y.toFixed(1)}a${R.toFixed(1)} ${R.toFixed(1)} 0 1 0 ${(2 * R).toFixed(1)} 0a${R.toFixed(1)} ${R.toFixed(1)} 0 1 0 ${(-2 * R).toFixed(1)} 0`;
      }
      svg.firstElementChild.setAttribute('d', d);
    }).observe(svg);
  };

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
    const deCerca = (f, clase = '') => { const i = indice(f), p = m.piezas[i], n = p.detalles.length + 1;
      return `
      <section class="cerca ${clase}">${fotoPieza(p, '(max-width:800px) 100vw, 58vw', p.nombre).replace('<img', '<img class="grande"')}
        <div class="lado"><div><h2>${p.nombre}</h2><p>${p.texto}.</p><button type="button" class="ver" data-pieza="${i}">Ver las ${n} fotos</button></div><figure>${fotoDetalle(p, 0, '(max-width:800px) 65vw, 430px')}</figure></div>
      </section>`; };
    const ajuste = { flamenca: 23.4, invitada: 27.4, bebe: 38, complementos: 15.6 }[m.id];
    return `
    <section class="entrada" style="--letra:${ajuste}">${escena(m.entrada, '(max-width:800px) 160vw, 100vw', 'fetchpriority="high"')}<h1 tabindex="-1">${m.nombre}</h1></section>
    <section class="piezas">
      <div class="piezas-cabecera"><p>${m.texto}</p>${marca('abanico')}</div>
      <div class="con-flechas">${flechas}<div class="tira" tabindex="0" aria-label="Piezas de ${m.nombre}">${m.piezas.map((p, i) => `<button type="button" class="pieza" data-pieza="${i}">${fotoPieza(p, '(max-width:800px) 80vw, 45vw', '')}<span>${p.nombre}</span></button>`).join('')}</div></div>
      <div class="avance"><i></i></div>
    </section>
    ${deCerca(m.destacados[0])}
    <section class="telas">${m.telas.map(tela).join('')}</section>
    ${deCerca(m.destacados[1], 'vuelta')}
    ${pie(m)}`;
  };

  const historia = () => `
    <section class="historia"><figure>${bordado('(max-width:800px) 84vw, 44vw', 'fetchpriority="high"')}<img class="lacre" src="marca/lacre.webp" width="640" height="640" alt="Sello de lacre con las iniciales TS"></figure>
      <div><h1 tabindex="-1">Las cosas bien hechas</h1>
        <p>Teresa Sutilo cose en Sevilla. Flamenca por pasión, hace a medida trajes de flamenca, vestidos de invitada, ropa de bebé y complementos. También arregla prendas.</p>
        <p>Le encantan las flores. Las plantas que asoman en estas fotos son las de su patio, y las cuida ella.</p></div>
    </section>${pie(HISTORIA)}`;

  // ---- Color del apartado ----
  const pintaColor = ({ fondo, tinta }) => {
    document.documentElement.style.setProperty('--fondo', fondo);
    document.documentElement.style.setProperty('--tinta', tinta);
  };

  // ---- Lo que hace cada vista una vez pintada ----
  const activaCasa = () => {
    const fotos = $$('.marco img'), nombres = $$('[data-puerta]');
    const muestra = id => {
      if (!document.body.classList.contains('en-casa')) return; // al salir, el nombre pulsado pierde el foco y no debe repintar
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
    activaFlechas($('.piezas .con-flechas'));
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
      activaLunares();
      document.title = (actual ? actual.nombre + ', ' : enHistoria ? 'Su historia, ' : '') + 'Teresa Sutilo' + (enCasa ? ', hecho a mano y a medida en Sevilla' : '');
      scrollTo(0, 0);
      if (!primera) $('#vista h1').focus({ preventScroll: true });
      primera = false;
    };
    if (document.startViewTransition && !primera && !quieto.matches) document.startViewTransition(cambia).ready.catch(() => {}); /* si se cambia muy rápido, la anterior se corta sin más */ else cambia();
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
    $$('#ficha-fotos img').forEach(f => f.complete || f.addEventListener('load', mideFicha));
    mideFicha();
  };
  $('#vista').addEventListener('click', e => { const b = e.target.closest('[data-pieza]'); if (b) abre(+b.dataset.pieza); });
  $('#ficha-antes').onclick = () => abre(i - 1);
  $('#ficha-despues').onclick = () => abre(i + 1);
  $('#ficha-cerrar').onclick = () => ficha.close();
  $('#ficha .con-flechas').insertAdjacentHTML('afterbegin', flechas);
  const mideFicha = activaFlechas($('#ficha .con-flechas'));
  arrastrable($('#ficha-fotos'));

  // ---- Lupa: la foto a pantalla completa. Un toque acerca o aleja; se mueve arrastrando y admite rueda y pellizco ----
  const lupa = $('#lupa'), lienzo = $('#lupa-lienzo'), grande = $('#lupa img');
  const dedos = new Map();
  let z = 1, tx = 0, ty = 0, recorrido = 0, previo = null;
  const tope = () => Math.max(2.4, Math.min(4, grande.naturalWidth / (grande.offsetWidth || 1) * 1.5));
  const coloca = () => {
    const mx = Math.max(0, (grande.offsetWidth * z - lienzo.clientWidth) / 2), my = Math.max(0, (grande.offsetHeight * z - lienzo.clientHeight) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    grande.style.transform = `translate(${tx}px,${ty}px) scale(${z})`;
    lupa.classList.toggle('cerca-ya', z > 1.01);
    $('#lupa-mas').disabled = z >= tope() - .01; $('#lupa-menos').disabled = z <= 1.01;
  };
  const acerca = (nuevo, x, y) => { // x, y: punto que no debe moverse, desde el centro
    nuevo = Math.min(tope(), Math.max(1, nuevo));
    tx = x - (x - tx) * nuevo / z; ty = y - (y - ty) * nuevo / z; z = nuevo; coloca();
  };
  const centro = e => { const c = lienzo.getBoundingClientRect(); return [e.clientX - c.left - c.width / 2, e.clientY - c.top - c.height / 2]; };
  const amplia = foto => {
    z = 1; tx = ty = 0; dedos.clear(); previo = null;
    const mayor = foto.srcset ? foto.srcset.split(',').pop().trim().split(' ')[0] : foto.src;
    grande.width = foto.getAttribute('width'); grande.height = foto.getAttribute('height');
    grande.style.setProperty('--forma', foto.naturalWidth / foto.naturalHeight || grande.width / grande.height); // la forma real, para que quepa entera
    grande.src = mayor; grande.alt = foto.alt || 'La tela, de cerca';
    lupa.showModal(); coloca();
  };
  const suave = () => grande.classList.add('suave');
  lienzo.addEventListener('pointerdown', e => {
    if (e.button) return;
    lienzo.setPointerCapture(e.pointerId); dedos.set(e.pointerId, centro(e)); if (dedos.size === 1) recorrido = 0; else recorrido = 99; previo = null; grande.classList.remove('suave');
  });
  lienzo.addEventListener('pointermove', e => {
    if (!dedos.has(e.pointerId)) return;
    const antes = dedos.get(e.pointerId), ahora = centro(e); dedos.set(e.pointerId, ahora);
    if (dedos.size === 1) { recorrido += Math.hypot(ahora[0] - antes[0], ahora[1] - antes[1]); if (z > 1) { tx += ahora[0] - antes[0]; ty += ahora[1] - antes[1]; coloca(); } return; }
    const [p, q] = [...dedos.values()], l = Math.hypot(p[0] - q[0], p[1] - q[1]), c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if (previo) { tx += c[0] - previo.c[0]; ty += c[1] - previo.c[1]; acerca(z * l / previo.l, ...c); }
    previo = { l, c };
  });
  const levanta = e => {
    if (!dedos.delete(e.pointerId)) return;
    previo = null;
    if (e.type === 'pointerup' && !dedos.size && recorrido < 8) { suave(); z > 1.01 ? acerca(1, 0, 0) : acerca(2.4, ...centro(e)); }
  };
  lienzo.addEventListener('pointerup', levanta); lienzo.addEventListener('pointercancel', levanta);
  lienzo.addEventListener('wheel', e => { e.preventDefault(); grande.classList.remove('suave'); acerca(z * Math.exp(-e.deltaY * .0016), ...centro(e)); }, { passive: false });
  lupa.addEventListener('keydown', e => {
    const paso = { ArrowLeft: [90, 0], ArrowRight: [-90, 0], ArrowUp: [0, 90], ArrowDown: [0, -90] }[e.key];
    if (paso) { tx += paso[0]; ty += paso[1]; suave(); coloca(); e.preventDefault(); }
  });
  $('#lupa-mas').onclick = () => { suave(); acerca(z * 1.5, 0, 0); };
  $('#lupa-menos').onclick = () => { suave(); acerca(z / 1.5, 0, 0); };
  $('#lupa-cerrar').onclick = () => lupa.close();
  addEventListener('resize', () => lupa.open && coloca());
  addEventListener('click', e => { const f = e.target.closest('#ficha-fotos img,.cerca img,.telas img'); if (f) amplia(f); });
  $('#ficha-ampliar').onclick = () => { // la foto que más se ve en ese momento
    const c = innerWidth / 2, dist = f => { const b = f.getBoundingClientRect(); return b.left > c ? b.left - c : b.right < c ? c - b.right : 0; };
    amplia($$('#ficha-fotos img').reduce((a, b) => dist(b) < dist(a) ? b : a));
  };

  // ---- Menú ----
  const menu = $('#menu');
  $('#menu-lista').innerHTML = `<a href="#">Inicio</a>${MUNDOS.map(m => `<a href="#${m.id}">${m.nombre}</a>`).join('')}<span>${NOVIA.nombre}<small>${NOVIA.aviso}</small></span><a href="#historia">${HISTORIA.nombre}</a>`;
  $('#abrir-menu').onclick = () => menu.showModal();
  $('#cerrar-menu').onclick = () => menu.close();
  $('#menu-lista').addEventListener('click', e => e.target.closest('a') && menu.close());

  addEventListener('hashchange', () => { lupa.close(); ficha.close(); menu.close(); pinta(); });
  pinta();
}
