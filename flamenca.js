// Mundo Flamenca
VISTAS.flamenca = () => {
  const c = COLECCIONES.find(c => c.id === 'flamenca'), n = f => c.piezas.findIndex(p => p.f === f);
  const traje = (f, d, clase = '') => { const p = c.piezas[n(f)];
    return `<section class="f-traje ${clase}"><img class="g" loading="lazy" src="piezas/${f}-1800.webp" width="1350" height="1800" alt="Traje de flamenca. ${p.n}: ${p.d.toLowerCase()}">
      <div class="l"><div class="x"><h2>${p.n}</h2><p>${p.d}.</p><button data-c="flamenca" data-i="${n(f)}">Ver el traje</button></div><img loading="lazy" src="detalles/${f}-${d}-1400.webp" width="1400" height="2100" alt="${p.n}, de cerca"></div></section>`; };
  return `
<section class="f-entrada"><img src="escenas/volantes-2200.webp" alt="Volantes verdes de un traje de flamenca, de cerca"><h1>Flamenca</h1></section>
<section class="f-desfile">
  <div class="cab"><p>${c.t}</p><div class="f-flechas"><button data-pasa="-1">Anterior</button><button data-pasa="1">Siguiente</button></div></div>
  <div class="tira" id="desfile" tabindex="0" aria-label="Trajes de flamenca">${c.piezas.map((p, i) => `<button data-c="flamenca" data-i="${i}">${foto(p, '(max-width:800px) 82vw, 44vw', '')}<span>${p.n}</span></button>`).join('')}</div>
  <div class="f-hilo"><i id="hilo"></i></div>
</section>
${traje('negro', 1)}
<section class="f-telas" aria-hidden="true"><img loading="lazy" src="escenas/turquesa-2200.webp" alt=""><img loading="lazy" src="escenas/rojo-2200.webp" alt=""><img loading="lazy" src="escenas/azul-2200.webp" alt=""></section>
${traje('marinero', 2, 'r')}
<section class="f-manton"><h2>Mantoncillos</h2>
  <img loading="lazy" src="detalles/rojo-1-1400.webp" width="1400" height="2100" alt="Mantoncillo gris bordado sobre un traje rojo"><img loading="lazy" src="detalles/blanco-1-1400.webp" width="1400" height="2100" alt="Mantoncillo verde de encaje y flecos sobre un traje blanco"><img loading="lazy" src="detalles/manton-1-1400.webp" width="1400" height="2100" alt="Mantoncillo gris bordado con flecos sobre un traje negro"></section>
${otros('flamenca')}`;
};
VISTAS.flamenca.lista = raiz => {
  const t = raiz.querySelector('#desfile'), h = raiz.querySelector('#hilo');
  const mide = () => { const a = t.clientWidth / t.scrollWidth, r = t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth); h.style.width = a * 100 + '%'; h.style.left = r * (1 - a) * 100 + '%'; };
  t.addEventListener('scroll', mide, { passive: true }); new ResizeObserver(mide).observe(t); mide();
  raiz.querySelectorAll('[data-pasa]').forEach(b => b.onclick = () => t.scrollBy({ left: b.dataset.pasa * (t.firstElementChild.offsetWidth + 12) * 2, behavior: 'smooth' }));
};
