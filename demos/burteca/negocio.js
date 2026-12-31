/* Todo lo que cambia de Burteca está en este archivo.
   precio: null  -> la web muestra "Precio a confirmar".
   precio: 16900 -> la web muestra $16.900 y el pedido suma el total. */
window.NEGOCIO = {
  nombre: 'Burteca',

  /* Mientras sea una propuesta, la web aclara arriba de todo que no es la oficial.
     Cuando el local la apruebe, poné false y se va el cartel. */
  muestra: true,

  /* Cuando el local confirme un dato, poné true y se va el "a confirmar" de la web. */
  confirmado: { whatsapp: false, direccion: false, horarios: false, carta: false, masPedidas: false },

  /* Número publicado por Tuco en 2024. Falta confirmarlo con el local. */
  whatsapp: '5492216948515',
  whatsappVisible: '221 694-8515',

  instagram: 'burteca_',
  direccion: 'Avenida 13 N° 142, La Plata',
  comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Avenida 13 142, La Plata, Buenos Aires'),

  /* Horario que figura en sus redes. 0 = domingo. */
  horarios: [
    { dia: 'Lunes', n: 1, horas: null },
    { dia: 'Martes', n: 2, horas: null },
    { dia: 'Miércoles', n: 3, horas: '19:30 a 23:00' },
    { dia: 'Jueves', n: 4, horas: '19:30 a 23:00' },
    { dia: 'Viernes', n: 5, horas: '19:30 a 23:00' },
    { dia: 'Sábado', n: 6, horas: '19:30 a 23:00' },
    { dia: 'Domingo', n: 0, horas: '19:30 a 23:00' }
  ],

  /* Cada hamburguesa se puede pedir de cualquiera de estas formas. */
  opciones: ['Carne', 'Pollo', 'Veggie'],

  /* Carta publicada en 2023. "capas" va de arriba hacia abajo y arma el dibujo. */
  carta: [
    {
      id: 'cantimpalo', nombre: 'La de Cantimpalo', precio: null,
      texto: 'Cantimpalo, cheddar, barbacoa, rúcula, aros de cebolla y tomates confitados. En pan de queso.',
      capas: ['panQueso', 'aros', 'hojas', 'fetas', 'medallon', 'queso', 'tomate', 'medallon', 'base'],
      foto: { archivo: 'cantimpalo', w: 1180, h: 1375 }
    },
    {
      id: 'hummus', nombre: 'La de Hummus', precio: null,
      texto: 'Hummus, cheddar y cremoso, cebolla crispy, coleslaw y salsa de morrones asados. En pan de papa.',
      capas: ['pan', 'crispy', 'repollo', 'queso', 'medallon', 'queso', 'medallon', 'crema', 'base'],
      foto: { archivo: 'hummus', w: 1180, h: 1091 }
    },
    {
      id: 'fresca', nombre: 'La Fresca', precio: null,
      texto: 'Cheddar, panceta, lechuga capuchina, cebolla, pepinillos y alioli. En pan de papa.',
      capas: ['pan', 'lechuga', 'pepinos', 'cebolla', 'medallon', 'queso', 'panceta', 'medallon', 'crema', 'base'],
      foto: { archivo: 'fresca', w: 1180, h: 1138 }
    },
    {
      id: 'provo', nombre: 'La de Provo', precio: null,
      texto: 'Doble provoleta, chimi, criolla y aros de cebolla. En pan de queso.',
      capas: ['panQueso', 'aros', 'criolla', 'provoleta', 'medallon', 'provoleta', 'medallon', 'chimi', 'base']
    },
    {
      id: 'huevito', nombre: 'La de Huevito', precio: null,
      texto: 'Huevo, cheddar, panceta, cebolla crispy y caramelizada, y barbacoa. En pan de papa.',
      capas: ['pan', 'huevo', 'crispy', 'panceta', 'queso', 'medallon', 'queso', 'medallon', 'salsa', 'base']
    },
    {
      id: 'roque', nombre: 'La de Roque', precio: null,
      texto: 'Queso azul y cremoso, portobellos a la provenzal, nuez, panceta y salsa de morrones asados. En pan de queso.',
      capas: ['panQueso', 'nueces', 'hongos', 'azul', 'medallon', 'panceta', 'medallon', 'salsa', 'base']
    },
    {
      id: 'nachos', nombre: 'La de Nachos', precio: null,
      texto: 'Doritos, cheddar, panceta, guacamole y salsa picante. En pan de papa.',
      capas: ['pan', 'nachos', 'crema', 'panceta', 'queso', 'medallon', 'queso', 'medallon', 'salsa', 'base']
    },
    {
      id: 'cheese', nombre: 'La Cheese', precio: null,
      texto: 'Cheddar, salsa de ajo y barbacoa. En pan de queso.',
      capas: ['panQueso', 'salsa', 'queso', 'medallon', 'queso', 'medallon', 'crema', 'base']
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
    { id: 'cantimpalo', foto: 'pedida-cantimpalo', alt: 'La de Cantimpalo en pan de queso, con aros de cebolla y tomates confitados', frase: 'Pan de queso tostado, aros de cebolla y barbacoa que chorrea.' },
    { id: 'fresca', foto: 'pedida-fresca', alt: 'La Fresca con papas fritas y un vaso de gaseosa sobre el mantel a cuadros', frase: 'Pepinillos, lechuga y alioli. Con las papas al lado, como corresponde.' }
  ]
};
