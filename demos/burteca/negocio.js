/* Todo lo que cambia de Burteca está en este archivo.
   precio: null  -> la web muestra "Precio a confirmar".
   precio: 16900 -> la web muestra $16.900 y el pedido suma el total. */
window.NEGOCIO = {
  nombre: 'Burteca',

  /* Mientras sea una propuesta, la web aclara arriba de todo que no es la oficial.
     Cuando el local la apruebe, poné false y se va el cartel. */
  muestra: true,

  /* Cuando el local confirme un dato, poné true y se va el "a confirmar" de la web. */
  confirmado: { whatsapp: true, direccion: true, horarios: false, carta: false, masPedidas: false },

  /* WhatsApp y dirección: del almanaque 2027 que publicó el local. */
  whatsapp: '5492216948515',
  whatsappVisible: '221 694-8515',

  instagram: 'burteca_',
  direccion: '13 N° 146, entre 34 y 35, La Plata',
  comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Avenida 13 146, La Plata, Buenos Aires'),

  /* De su Instagram, diciembre de 2026. Falta la hora de cierre: ponela en "hasta" y confirmado.horarios en true. */
  horario: { dias: 'De lunes a lunes', desde: '19:30', hasta: null },

  /* Cada hamburguesa se puede pedir de cualquiera de estas formas. */
  opciones: ['Carne', 'Pollo', 'Veggie'],

  /* Envío en false no aparece. El texto de retiro se ve al elegirlo. */
  entrega: { envio: true, retiro: 'Pasás por 13 N° 146, entre 34 y 35, La Plata.' },

  /* Menú de diciembre de 2026, más las dos últimas, que son de la carta de 2023.
     "imagen" es la foto de la carta; null muestra "Foto a confirmar". "foto" es la grande del inicio. */
  carta: [
    {
      id: 'roque', nombre: 'La de Roque', precio: null, imagen: 'carta-roque',
      sacar: ["nuez", "portobellos", "panceta", "salsa de morrón"],
      capas: [["pan", "Pan"], ["morrones", "Salsa de morrón"], ["panceta", "Panceta"], ["grillada", "Nuez y portobellos"], ["queso", "Queso roque"], ["queso", "Cremoso"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Queso roque y cremoso, nuez, portobellos, panceta y salsa de morrón.'
    },
    {
      id: 'huevito', nombre: 'La de Huevito', precio: null, imagen: 'carta-huevito',
      sacar: ["huevo", "cheddar", "panceta", "cebolla crispy", "barbacoa"],
      capas: [["pan", "Pan"], ["barbacoa", "Barbacoa"], ["grillada", "Cebolla crispy"], ["huevo", "Huevo"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Huevo, cheddar, panceta, cebolla crispy y barbacoa.'
    },
    {
      id: 'crispy', nombre: 'La Crispy', precio: null, imagen: 'carta-crispy',
      sacar: ["cheddar", "panceta", "cebolla crispy", "salsa mil islas"],
      capas: [["pan", "Pan"], ["salsa", "Salsa mil islas"], ["grillada", "Cebolla crispy"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Cheddar, panceta, cebolla crispy y salsa mil islas.'
    },
    {
      id: 'mielcita', nombre: 'La Mielcita', precio: null, imagen: 'carta-mielcita',
      sacar: ["cheddar", "salsa picante", "panceta"],
      nota: "Agridulce y picantona.",
      capas: [["pan", "Pan"], ["ketchup", "Salsa picante"], ["grillada", "Cebolla y miel"], ["panceta", "Panceta caramelizada"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Cheddar, salsa picante y panceta caramelizada con cebolla y miel. Agridulce y picantona.'
    },
    {
      id: 'cantimpalo', nombre: 'La de Cantimpalo', precio: null, imagen: 'carta-cantimpalo',
      sacar: ["cantimpalo", "cheddar", "rúcula", "aros de cebolla", "barbacoa"],
      nota: "Por tiempo limitado.",
      capas: [["pan", "Pan brioche"], ["barbacoa", "Barbacoa"], ["aros", "Aros de cebolla"], ["hojas", "Rúcula"], ["jamon", "Cantimpalo"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Cantimpalo, cheddar, rúcula, aros de cebolla y barbacoa. En pan brioche, por tiempo limitado.',
      foto: { archivo: 'cantimpalo', w: 1180, h: 1375 }
    },
    {
      id: 'cheese', nombre: 'La Cheese', precio: null, imagen: null,
      capas: [["pan", "Pan"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Cheddar y nada más.'
    },
    {
      id: 'hummus', nombre: 'La de Hummus', precio: null, imagen: 'carta-hummus',
      sacar: ["hummus", "cheddar", "cebolla crispy", "coleslaw", "salsa de morrones"],
      capas: [["pan", "Pan"], ["morrones", "Salsa de morrones asados"], ["repollo", "Coleslaw"], ["grillada", "Cebolla crispy"], ["queso", "Cremoso"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["holandesa", "Hummus"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Hummus, cheddar y cremoso, cebolla crispy, coleslaw y salsa de morrones asados.',
      foto: { archivo: 'hummus', w: 1180, h: 1091 }
    },
    {
      id: 'fresca', nombre: 'La Fresca', precio: null, imagen: 'carta-fresca',
      sacar: ["cheddar", "panceta", "lechuga", "cebolla", "pepinillos", "alioli"],
      capas: [["pan", "Pan"], ["mayonesa", "Alioli"], ["cebolla", "Cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de 120 g"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga capuchina"], ["base", ""], ["papas", "Y papas"]],
      texto: 'Cheddar, panceta, lechuga capuchina, cebolla, pepinillos y alioli.',
      foto: { archivo: 'fresca', w: 1180, h: 1138 }
    }
  ],

  /* Las que protagonizan el inicio. "renglones" es para el celular, "palabra" para la compu.
     "escala" achica un poco las más anchas en el celular, para que se lea la palabra de atrás.
     "sueltos" son los ingredientes que flotan: [posición a lo ancho %, a lo alto %, tamaño px] en celular y en compu. */
  protagonistas: [
    { id: 'cantimpalo', pared: '#b31a20', palabra: ['CantimpalO', 7.955], renglones: [['CantiM', 4.837], ['PalO', 3.248]],
    sueltos: [
      { i: 'suelto-albahaca', celu: [10, 38, 72], compu: [28.5, 42, 138], gira: -14, v: 1.3 },
      { i: 'suelto-cheddar', celu: [92, 44, 60], compu: [71.5, 47, 112], gira: 22, v: 1.6, t: 7 },
      { i: 'suelto-aro', celu: [8, 50.5, 58], compu: [23, 57, 118], gira: 34, v: .9, t: 6.6, d: 2 },
      { i: 'lejos-hoja', celu: [91, 32, 66], compu: [78, 34, 112], gira: -38, v: .5, t: 8, d: 3, atras: true },
      { i: 'lejos-albahaca', celu: [95, 53, 46], compu: [81, 58, 84], gira: 120, v: .4, t: 9, d: 1, atras: true }
    ] },
    { id: 'hummus', escala: .93, pared: '#6d2a6b', palabra: ['HummuS', 5.725], renglones: [['HuM', 3.138], ['MuS', 2.734]],
    sueltos: [
      { i: 'suelto-repollo', celu: [9, 37, 64], compu: [27, 40, 134], gira: -10, v: 1.3 },
      { i: 'suelto-crispy', celu: [93, 41, 48], compu: [73.5, 44, 104], gira: 28, v: 1.6, t: 7 },
      { i: 'suelto-cheddar', celu: [92, 52, 44], compu: [78, 58, 88], gira: -58, v: .9, t: 6.6, d: 2 },
      { i: 'lejos-repollo2', celu: [91, 30, 72], compu: [80, 32, 128], gira: 16, v: .5, t: 8, d: 3, atras: true },
      { i: 'lejos-crispy', celu: [6, 50, 58], compu: [20, 57, 104], gira: 140, v: .4, t: 9, d: 1, atras: true }
    ] },
    { id: 'fresca', escala: .91, pared: '#47701f', palabra: ['FrescA', 4.447], renglones: [['FrE', 2.29], ['ScA', 2.38]],
    sueltos: [
      { i: 'suelto-lechuga', celu: [10, 38, 70], compu: [27, 41, 142], gira: -8, v: 1.3 },
      { i: 'suelto-pepino', celu: [92, 42, 58], compu: [73, 45, 118], gira: -16, v: 1.6, t: 7 },
      { i: 'suelto-pepino', celu: [7, 51, 42], compu: [21, 58, 84], gira: 152, v: .9, t: 6.6, d: 2 },
      { i: 'lejos-cheddar', celu: [92, 31, 62], compu: [79, 32, 108], gira: 64, v: .5, t: 8, d: 3, atras: true },
      { i: 'lejos-lechuga', celu: [94, 53, 58], compu: [81, 59, 100], gira: 90, v: .4, t: 9, d: 1, atras: true }
    ] }
  ],

  /* El local tiene que confirmar cuáles se piden más. Hummus es la que nombró su creadora en la nota de Tuco. */
  masPedidas: [
    { id: 'hummus', foto: 'pedida-hummus', alt: 'La de Hummus: el coleslaw violeta y la cebolla crispy se escapan del pan', frase: 'Se desarma de lo cargada que viene. Coleslaw y crispy por todos lados.' },
    { id: 'cantimpalo', foto: 'pedida-cantimpalo', alt: 'La de Cantimpalo en pan de queso, con aros de cebolla y tomates confitados', frase: 'Rúcula, aros de cebolla y barbacoa que chorrea. Por tiempo limitado.' },
    { id: 'fresca', foto: 'pedida-fresca', alt: 'La Fresca con papas fritas y un vaso de gaseosa sobre el mantel a cuadros', frase: 'Pepinillos, lechuga y alioli. Con las papas al lado, como corresponde.' }
  ]
};
