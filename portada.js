// Portada: la tarjeta principal, los mundos y su historia
const VISTAS = {};
VISTAS.casa = () => {
  const p = (f, alt, c = '') => `<img class="${c}" src="piezas/${f}-1800.webp" alt="${alt}">`;
  return `
<section class="tarjeta">
  <div class="c"><h1><span>Teresa</span> <span>Sutilo</span></h1>
    <div class="marco">
      ${p('i-organza', 'Vestido rojo con el escote de volantes, en un patio con plantas', 'v')}
      <img data-de="flamenca" src="piezas/negro-1800.webp" alt=""><img data-de="invitada" src="piezas/i-rosa-1800.webp" alt=""><img data-de="bebe" src="piezas/b-faldon-1800.webp" alt=""><img data-de="complementos" src="piezas/c-rosa-1800.webp" alt=""><img data-de="novia" class="bn" src="detalles/blanco-2-1400.webp" alt="">
    </div></div>
  <nav class="puertas" aria-label="Apartados">
    <a href="#flamenca" data-a="flamenca">Flamenca</a><a href="#invitada" data-a="invitada">Invitada</a><a href="#bebe" data-a="bebe">Bebé</a><a href="#complementos" data-a="complementos">Complementos</a><span data-a="novia">Novia <small>Próximamente</small></span>
  </nav>
</section>
<section class="mundos">
  <a class="flam s" href="#flamenca"><img loading="lazy" src="escenas/volantes-2200.webp" alt="Volantes verdes de un traje de flamenca"><h2>Flamenca</h2></a>
  <a class="s" href="#invitada"><img loading="lazy" src="piezas/i-tornasol-1800.webp" alt="Conjunto azul tornasol en el patio"><h2>Invitada</h2></a>
  <div class="tres">
    <a class="s" href="#bebe"><img loading="lazy" src="piezas/b-faldon-1800.webp" alt="Faldón blanco de bebé"><h2>Bebé</h2></a>
    <a class="s" href="#complementos"><img loading="lazy" src="escenas/cadena-2200.webp" alt="Bolso de terciopelo morado con cadena"><h2>Complementos</h2></a>
    <div class="novia s"><img loading="lazy" src="detalles/blanco-2-1400.webp" alt="Volantes blancos, en blanco y negro"><h2>Novia<small>Próximamente</small></h2></div>
  </div>
</section>
<section class="historia"><img loading="lazy" src="fotos/etiqueta-1160.webp" width="1160" height="1160" alt="Etiqueta bordada con un clavel y el nombre Teresa Sutilo">
  <div><h2>Las cosas bien hechas</h2>
  <p>Teresa Sutilo cose en Sevilla. Flamenca por pasión, hace a medida trajes de flamenca, vestidos de invitada, ropa de bebé y complementos. También arregla prendas.</p>
  <p>Le encantan las flores. Las plantas que asoman en estas fotos son las de su patio, y las cuida ella.</p></div></section>`;
};
VISTAS.casa.lista = raiz => { // al señalar una puerta cambian la foto y el ambiente
  const fotos = raiz.querySelectorAll('.marco img');
  const pon = m => { ambiente(m || 'casa');
    fotos.forEach(f => f.classList.toggle('v', m ? f.dataset.de === m : !f.dataset.de)); };
  raiz.querySelectorAll('.puertas [data-a]').forEach(a => {
    a.addEventListener('pointerenter', () => pon(a.dataset.a)); a.addEventListener('focus', () => pon(a.dataset.a)); });
  raiz.querySelector('.puertas').addEventListener('pointerleave', () => pon());
  raiz.querySelector('.puertas').addEventListener('focusout', e => { if (!e.currentTarget.contains(e.relatedTarget)) pon(); });
};
