// Colecciones y piezas, en orden. f: archivo; n: nombre; d: descripción; w: ancho con 800 de alto; det: medidas de sus fotos de detalle.
const COLECCIONES = [
  {id:"flamenca", n:"Flamenca", t:"Trajes a medida, con el volante como protagonista.", piezas:[
    {"f": "verde", "n": "Verde", "d": "Volantes amplios y mantoncillo dorado de flores", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "blanco", "n": "Blanco", "d": "Mantoncillo verde con flecos", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "rojo", "n": "Rojo", "d": "Lunares y mantoncillo gris bordado", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "negro", "n": "Negro", "d": "Volantes rizados, flecos y escote de flores", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "lila", "n": "Lila", "d": "Bajo y mangas de volantes rizados", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "lunares", "n": "Blanco y verde", "d": "Lunares y manga abullonada", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "marinero", "n": "Blanco y azul", "d": "Volantes de lunares y bolso a juego", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "manton", "n": "Negro con mantoncillo", "d": "Mantoncillo bordado con flecos", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "azul", "n": "Azul", "d": "Mangas y bajo de volantes", "w": 600, "det": [[1400, 2100]]},
    {"f": "turquesa", "n": "Turquesa", "d": "Lunares blancos y mantoncillo fucsia", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "menta", "n": "Menta", "d": "Lunares y madroños morados", "w": 600, "det": [[1400, 2100]]},
    {"f": "amarillo", "n": "Amarillo", "d": "Lunares y flores en los hombros", "w": 600, "det": [[1400, 2100], [1400, 2100]]}
  ]},
  {id:"invitada", n:"Invitada", t:"Vestidos y conjuntos hechos para una sola persona.", piezas:[
    {"f": "i-tornasol", "n": "Azul tornasol", "d": "Conjunto de dos piezas, abotonado a la espalda", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "i-rosa", "n": "Rosa", "d": "Cuerpo ceñido, falda fruncida y espalda abierta", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "i-salvia", "n": "Verde drapeado", "d": "Escote cruzado y cuerpo drapeado", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-rojo", "n": "Rojo asimétrico", "d": "Un solo hombro, con volantes", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-morado", "n": "Morado", "d": "Abotonado de arriba abajo, con remate en la manga", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-organza", "n": "Rojo de volantes", "d": "Escote de volantes superpuestos", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "i-brocado", "n": "Verde estampado", "d": "Cuello alzado y flecos en el bajo", "w": 600, "det": [[1400, 2100], [1400, 2100]]},
    {"f": "i-malva", "n": "Malva", "d": "Escote cruzado y manga abullonada", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-esmeralda", "n": "Esmeralda", "d": "Escote abotonado y fajín", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-drapeado", "n": "Rosa drapeado", "d": "Chaqueta asimétrica con el hombro drapeado", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-chocolate", "n": "Marrón", "d": "Abotonado de arriba abajo, con lazada en la cintura", "w": 600, "det": [[1400, 2100]]},
    {"f": "i-lunares", "n": "Lunares", "d": "Escote cruzado, blanco y negro", "w": 600, "det": [[1400, 2100]]}
  ]},
  {id:"bebe", n:"Bebé", t:"Ropa de recién nacido y de cuna.", piezas:[
    {"f": "b-faldon", "n": "Faldón blanco", "d": "Lazo y puntilla", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-lazos", "n": "Vestido de lazos", "d": "Flores, volantes y dos lazos", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-vichy", "n": "Vestido de cuadros", "d": "Cuadros rosas y volantes", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-guayabera", "n": "Guayabera celeste", "d": "Cuatro bolsillos y jaretas", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-flores", "n": "Vestido amarillo", "d": "Flores y tiras bordadas", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-tul", "n": "Conjunto de tul", "d": "Lazo de tul rosa", "w": 600, "det": []},
    {"f": "b-celeste", "n": "Vestido celeste", "d": "Lunares pequeños y volantes", "w": 600, "det": [[1400, 2100]]},
    {"f": "b-cuadros", "n": "Vestido rojo y blanco", "d": "Canesú de cuadros", "w": 600, "det": [[1400, 2100]]}
  ]},
  {id:"complementos", n:"Complementos", t:"Bolsos, tote bags y neceseres.", apaisada:true, piezas:[
    {"f": "c-morado", "n": "Bolso saco morado", "d": "Terciopelo y cadena plateada", "w": 1200, "det": [[2000, 1333], [2000, 1333]]},
    {"f": "c-negro", "n": "Bolso de mano", "d": "Terciopelo oscuro y asa redonda", "w": 1200, "det": [[2000, 1333], [2000, 1333]]},
    {"f": "c-rosa", "n": "Bolso saco rosa", "d": "Terciopelo y cadena dorada", "w": 1200, "det": []},
    {"f": "c-mosaico", "n": "Bandolera de mosaico", "d": "Estampado de color", "w": 1200, "det": []},
    {"f": "c-gris", "n": "Bolso saco topo", "d": "Terciopelo y cadena plateada", "w": 1200, "det": []},
    {"f": "c-flecos", "n": "Bandolera de flecos", "d": "Rayas y flecos blancos", "w": 1200, "det": []},
    {"f": "c-conjunto", "n": "Bolso y neceser", "d": "Dos piezas a juego", "w": 1200, "det": [[2000, 1333]]},
    {"f": "c-rayas", "n": "Bolso de rayas", "d": "Verdes y asas naranjas", "w": 1200, "det": [[2000, 1333]]}
  ]}
];
