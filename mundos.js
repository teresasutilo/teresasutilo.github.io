// TODO EL CONTENIDO DE LA WEB. Para cambiar fotos, textos, colores u orden, basta con tocar este archivo.
//   puerta: foto que sale en la portada    entrada: primer plano con el que se abre el apartado
//   telas: tres fotos de la misma familia de color (se recortan con escenas.py)   destacados: dos piezas contadas de cerca
//   tarjeta: la tarjeta de lunares del pie, con los colores del apartado al revés (fondo, lunares y letra)
//   piezas: foto principal, ancho de su versión de 800 de alto y medidas de sus fotos de detalle
const CONTACTO = 'https://ig.me/m/teresutilo'; // abre un mensaje directo en Instagram
const INSTAGRAM = 'https://www.instagram.com/teresutilo';

const CASA = { fondo: '#e9e5dc', tinta: '#a3121c', puerta: 'i-organza' };
const HISTORIA = { id: 'historia', nombre: 'Su historia', fondo: '#a3121c', tinta: '#fbf2e8', tarjeta: ['#fbf2e8', '#a3121c', '#a3121c'] };
const NOVIA = { id: 'novia', nombre: 'Novia', fondo: '#161615', tinta: '#f1f0ee', aviso: 'Próximamente' };

const MUNDOS = [
  {
    id: "flamenca",
    nombre: "Flamenca",
    fondo: "#12342a",
    tinta: "#f4efe4",
    tarjeta: ["#f4efe4", "#12342a", "#12342a"],
    puerta: "verde",
    entrada: "volantes",
    texto: "Trajes a medida, con el volante como protagonista.",
    telas: ["t-verde", "t-lunares", "t-manton"],
    destacados: ["negro", "marinero"],
    piezas: [
      { foto: "verde", nombre: "Verde", texto: "Volantes amplios y mantoncillo dorado de flores", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "blanco", nombre: "Blanco", texto: "Mantoncillo verde con flecos", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "rojo", nombre: "Rojo", texto: "Lunares y mantoncillo gris bordado", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "negro", nombre: "Negro", texto: "Volantes rizados, flecos y escote de flores", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "lila", nombre: "Lila", texto: "Bajo y mangas de volantes rizados", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "lunares", nombre: "Blanco y verde", texto: "Lunares y manga abullonada", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "marinero", nombre: "Blanco y azul", texto: "Volantes de lunares y bolso a juego", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "manton", nombre: "Negro con mantoncillo", texto: "Mantoncillo bordado con flecos", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "turquesa", nombre: "Turquesa", texto: "Lunares blancos y mantoncillo fucsia", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "azul", nombre: "Azul", texto: "Mangas y bajo de volantes", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "menta", nombre: "Menta", texto: "Lunares y madroños morados", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "amarillo", nombre: "Amarillo", texto: "Lunares y flores en los hombros", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] }
    ],
  },
  {
    id: "invitada",
    nombre: "Invitada",
    fondo: "#16253d",
    tinta: "#f1ede6",
    tarjeta: ["#f1ede6", "#16253d", "#16253d"],
    puerta: "puerta-invitada",
    entrada: "botones",
    texto: "Vestidos y conjuntos hechos para una sola persona.",
    telas: ["t-rosa", "t-drapeado", "t-malva"],
    destacados: ["i-salvia", "i-morado"],
    piezas: [
      { foto: "i-tornasol", nombre: "Azul tornasol", texto: "Conjunto de dos piezas, abotonado a la espalda", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-organza", nombre: "Rojo de volantes", texto: "Escote de volantes superpuestos", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-salvia", nombre: "Verde drapeado", texto: "Escote cruzado y cuerpo drapeado", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-rosa", nombre: "Rosa", texto: "Cuerpo ceñido, falda fruncida y espalda abierta", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-morado", nombre: "Morado", texto: "Abotonado de arriba abajo, con remate en la manga", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-rojo", nombre: "Rojo asimétrico", texto: "Un solo hombro, con volantes", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-drapeado", nombre: "Rosa drapeado", texto: "Chaqueta asimétrica con el hombro drapeado", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-brocado", nombre: "Verde estampado", texto: "Cuello alzado y flecos en el bajo", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-esmeralda", nombre: "Esmeralda", texto: "Escote abotonado y fajín", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-malva", nombre: "Malva", texto: "Escote cruzado y manga abullonada", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "i-lunares", nombre: "Lunares", texto: "Escote cruzado, blanco y negro", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "i-chocolate", nombre: "Marrón", texto: "Abotonado de arriba abajo, con lazada en la cintura", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] }
    ],
  },
  {
    id: "bebe",
    nombre: "Bebé",
    fondo: "#f3ebdf",
    tinta: "#4a3b30",
    tarjeta: ["#4a3b30", "#f3ebdf", "#f3ebdf"],
    puerta: "puerta-tul",
    entrada: "tul-azul",
    texto: "Ropa de recién nacido y de cuna.",
    telas: ["t-puntilla", "t-tul", "t-guayabera"],
    destacados: ["b-faldon", "b-azul"],
    piezas: [
      { foto: "b-faldon", nombre: "Faldón blanco", texto: "Lazo y puntilla", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "b-azul", nombre: "Vestido de tul azul", texto: "Falda de capas de tul", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "b-lazos", nombre: "Vestido de lazos", texto: "Flores, volantes y dos lazos", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "b-vichy", nombre: "Vestido de cuadros", texto: "Cuadros rosas y volantes", ancho: 600, detalles: [[1400, 2100], [1400, 2100]] },
      { foto: "b-ganchillo", nombre: "Vestido de ganchillo", texto: "Canesú de ganchillo y falda clara", ancho: 600, detalles: [] },
      { foto: "b-guayabera", nombre: "Guayabera celeste", texto: "Cuatro bolsillos y jaretas", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "b-flores", nombre: "Vestido amarillo", texto: "Flores y tiras bordadas", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "b-celeste", nombre: "Vestido celeste", texto: "Lunares pequeños y volantes", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "b-cuadros", nombre: "Vestido rojo y blanco", texto: "Canesú de cuadros", ancho: 600, detalles: [[1400, 2100]] },
      { foto: "b-tul", nombre: "Conjunto de tul", texto: "Lazo de tul rosa", ancho: 600, detalles: [] }
    ],
  },
  {
    id: "complementos",
    nombre: "Complementos",
    fondo: "#dcc8c2",
    tinta: "#33121c",
    tarjeta: ["#33121c", "#dcc8c2", "#f6e9e4"],
    puerta: "c-rosa",
    entrada: "bolso-rosa",
    foco: "0%",
    texto: "Bolsos, tote bags y neceseres.",
    telas: ["t-cuero-rosa", "t-ciruela", "t-gris"],
    destacados: ["c-flecos", "c-morado"],
    piezas: [
      { foto: "c-rosa", nombre: "Bolso saco rosa", texto: "Terciopelo y cadena dorada", ancho: 1200, detalles: [[2000, 1333]] },
      { foto: "c-morado", nombre: "Bolso saco morado", texto: "Terciopelo y cadena plateada", ancho: 1200, detalles: [[2000, 1333], [2000, 1333]] },
      { foto: "c-negro", nombre: "Bolso de mano", texto: "Terciopelo oscuro y asa redonda", ancho: 1200, detalles: [[2000, 1333], [2000, 1333]] },
      { foto: "c-mosaico", nombre: "Bandolera de mosaico", texto: "Estampado de color", ancho: 1200, detalles: [] },
      { foto: "c-gris", nombre: "Bolso saco topo", texto: "Terciopelo y cadena plateada", ancho: 1200, detalles: [[2000, 1333]] },
      { foto: "c-flecos", nombre: "Bandolera de flecos", texto: "Rayas y flecos blancos", ancho: 1200, detalles: [[2000, 1333]] },
      { foto: "c-conjunto", nombre: "Bolso y neceser", texto: "Dos piezas a juego", ancho: 1200, detalles: [[2000, 1333]] },
      { foto: "c-rayas", nombre: "Bolso de rayas", texto: "Verdes y asas naranjas", ancho: 1200, detalles: [[2000, 1333]] }
    ],
  }
];
