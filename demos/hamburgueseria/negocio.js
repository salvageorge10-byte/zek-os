/* TODO LO QUE CAMBIA DE UN NEGOCIO A OTRO ESTÁ ACÁ.
   Precios en pesos. Horarios "HH:MM"; si cierra después de medianoche, poné la hora igual ("02:00").
   whatsapp: solo números con código de país (ej. 5491122334455). Vacío = pide elegir a quién mandar el mensaje. */
window.NEGOCIO = {
  nombre: 'Trocha',
  rubro: 'Hamburguesas a la plancha',
  muestra: true,
  zona: 'America/Argentina/Buenos_Aires',
  whatsapp: '',
  instagram: '', tiktok: '', facebook: '',
  colores: { negro: '#120d0a', naranja: '#ff7a0f', ambar: '#ffb21c', papel: '#fdf1d8', rojo: '#d23a17' },

  // 0 = domingo
  horarios: { 0: ['12:00', '00:00'], 1: ['12:00', '00:00'], 2: ['12:00', '00:00'], 3: ['12:00', '00:00'], 4: ['12:00', '01:00'], 5: ['12:00', '02:00'], 6: ['12:00', '02:00'] },

  locales: [
    { id: 'palermo', nombre: 'Palermo', direccion: 'A una cuadra de la estación Palermo', mapa: 'Estación Palermo, Buenos Aires', dato: 'Barra larga y mesas en la vereda' },
    { id: 'caballito', nombre: 'Caballito', direccion: 'A media cuadra de la estación Caballito', mapa: 'Estación Caballito, Buenos Aires', dato: 'El primer local, con la plancha a la vista' },
    { id: 'quilmes', nombre: 'Quilmes', direccion: 'Frente a la estación Quilmes', mapa: 'Estación Quilmes, Buenos Aires', dato: 'El más grande, con patio y juegos' },
  ],
  envio: { costo: 2500, gratisDesde: 45000 },

  // Encabezado: la hamburguesa que se arma
  armador: {
    base: 9900, medallon: 3000,
    tamano: 'Trocha', // cómo le decís al tamaño
    trochas: ['Angosta', 'Media', 'Ancha'],
    ingredientes: [
      { id: 'cebolla', nombre: 'Cebolla', precio: 400 },
      { id: 'tomate', nombre: 'Tomate', precio: 600 },
      { id: 'lechuga', nombre: 'Lechuga', precio: 500 },
    ],
  },

  categorias: [
    { id: 'burgers', nombre: 'Hamburguesas' },
    { id: 'papas', nombre: 'Para compartir' },
    { id: 'bebidas', nombre: 'Para tomar' },
    { id: 'dulce', nombre: 'Algo dulce' },
  ],
  // medallones: cuántos trae (0 = no se puede cambiar). tren: true la sube a la formación.
  productos: [
    { id: 'rapido', cat: 'burgers', nombre: 'El Rápido', precio: 15900, medallones: 2, foto: 'rapido', tren: true, texto: 'Doble aplastada, cheddar fundido, pepinos y salsa de la casa.', trae: ['Cheddar', 'Pepinos', 'Salsa Trocha'] },
    { id: 'trochita', cat: 'burgers', nombre: 'La Trochita', precio: 12900, medallones: 1, foto: 'trochita', tren: true, texto: 'La de siempre: panceta crocante, cheddar y mucha salsa.', trae: ['Panceta', 'Cheddar', 'Pepinos', 'Salsa Trocha'] },
    { id: 'muerta', cat: 'burgers', nombre: 'Vía Muerta', precio: 19900, medallones: 3, foto: 'muerta', tren: true, texto: 'Triple con cebolla morada encurtida y cheddar. De acá no se vuelve.', trae: ['Cheddar', 'Cebolla encurtida', 'Pepinos', 'Mostaza'] },
    { id: 'jefe', cat: 'burgers', nombre: 'Jefe de Estación', precio: 16400, medallones: 1, foto: 'jefe', tren: true, texto: 'Huevo poché, panceta ahumada y queso que se cae solo.', trae: ['Huevo', 'Panceta', 'Queso fundido'] },
    { id: 'nivel', cat: 'burgers', nombre: 'Paso a Nivel', precio: 14400, medallones: 1, foto: 'nivel', texto: 'Completa: lechuga, tomate, cebolla, panceta y cheddar.', trae: ['Lechuga', 'Tomate', 'Cebolla', 'Panceta', 'Cheddar'] },
    { id: 'nocturno', cat: 'burgers', nombre: 'El Nocturno', precio: 15400, medallones: 1, foto: 'nocturno', tren: true, texto: 'Pan negro con sésamo, panceta, pepino y cheddar blanco.', trae: ['Panceta', 'Pepinos', 'Cebolla', 'Cheddar blanco'] },
    { id: 'fogonero', cat: 'burgers', nombre: 'El Fogonero', precio: 14900, medallones: 0, pica: true, foto: 'fogonero', texto: 'Pollo frito picante, cebolla morada y mayonesa de ajo.', trae: ['Cebolla morada', 'Mayonesa de ajo', 'Cheddar'] },
    { id: 'rieles', cat: 'burgers', nombre: 'Punta de Rieles', precio: 15900, medallones: 1, foto: 'rieles', texto: 'Hongos salteados, queso ahumado y repollo colorado.', trae: ['Hongos', 'Queso ahumado', 'Repollo colorado'] },
    { id: 'verde', cat: 'burgers', nombre: 'Vía Verde', precio: 13900, medallones: 0, sinCarne: true, foto: 'verde', tren: true, texto: 'Medallón de quinoa, palta, huevo, tomate y rúcula.', trae: ['Palta', 'Huevo', 'Tomate', 'Rúcula'] },
    { id: 'papas', cat: 'papas', nombre: 'Papas en canasta', precio: 6900, sinCarne: true, foto: 'papas', texto: 'Bastón fino, doble cocción, sal gruesa.' },
    { id: 'rusticas', cat: 'papas', nombre: 'Papas rústicas', precio: 7900, sinCarne: true, foto: 'rusticas', texto: 'Con cáscara, pimentón ahumado y perejil. Para dos.' },
    { id: 'aros', cat: 'papas', nombre: 'Aros de cebolla', precio: 7400, sinCarne: true, foto: 'aros', borde: true, texto: 'Rebozado de cerveza, bien crocantes.' },
    { id: 'pinta', cat: 'bebidas', nombre: 'Pinta tirada', precio: 5400, foto: 'pinta', texto: 'Rubia bien fría. Solo mayores de 18.' },
    { id: 'frutilla', cat: 'bebidas', nombre: 'Batido de frutilla', precio: 6400, sinCarne: true, foto: 'frutilla', texto: 'Helado de crema y frutillas de estación.' },
    { id: 'chocolate', cat: 'bebidas', nombre: 'Batido de chocolate', precio: 6900, sinCarne: true, foto: 'chocolate', texto: 'Con crema, galletita y salsa de chocolate.' },
    { id: 'donas', cat: 'dulce', nombre: 'Par de donas', precio: 5900, sinCarne: true, foto: 'donas', texto: 'Bañadas en chocolate, una con granas.' },
  ],
  // Se suman a cualquier hamburguesa
  extras: [
    { id: 'cheddar', nombre: 'Cheddar extra', precio: 1200 },
    { id: 'panceta', nombre: 'Panceta', precio: 1600 },
    { id: 'huevo', nombre: 'Huevo', precio: 1100 },
    { id: 'sintacc', nombre: 'Pan sin TACC', precio: 1500 },
  ],

  /* Promos: se aplican solas cuando están en horario (se usa la que más conviene).
     nombre: hasta 20 letras. beneficio: hasta 16. dias: 0 = domingo.
     tipo: 'porcentaje' (valor, cat o producto) | 'nxm' (lleva, paga, cat o producto) | 'gratis' (producto, minimo de burgers) */
  promos: [
    { nombre: 'Mediodía en hora', beneficio: '20% en burgers', dias: [1, 2, 3, 4, 5], desde: '12:00', hasta: '15:00', tipo: 'porcentaje', valor: 20, cat: 'burgers' },
    { nombre: 'Tren familiar', beneficio: '4x3 en burgers', dias: [0, 6], desde: '12:00', hasta: '16:00', tipo: 'nxm', lleva: 4, paga: 3, cat: 'burgers' },
    { nombre: 'Merienda en el andén', beneficio: '25% en batidos', dias: [0, 1, 2, 3, 4, 5, 6], desde: '16:00', hasta: '18:00', tipo: 'porcentaje', valor: 25, producto: ['frutilla', 'chocolate'] },
    { nombre: 'Tirada de las seis', beneficio: '2x1 en pintas', dias: [0, 1, 2, 3, 4, 5, 6], desde: '18:00', hasta: '20:00', tipo: 'nxm', lleva: 2, paga: 1, producto: ['pinta'] },
    { nombre: 'Lunes de Vía Verde', beneficio: '30% sin carne', dias: [1], desde: '20:00', hasta: '23:59', tipo: 'porcentaje', valor: 30, producto: ['verde'] },
    { nombre: 'Martes ida y vuelta', beneficio: '2x1 en Trochita', dias: [2], desde: '20:00', hasta: '23:59', tipo: 'nxm', lleva: 2, paga: 1, producto: ['trochita'] },
    { nombre: 'Miércoles de El Rápido', beneficio: '25% El Rápido', dias: [3], desde: '20:00', hasta: '23:59', tipo: 'porcentaje', valor: 25, producto: ['rapido'] },
    { nombre: 'El último tren', beneficio: 'Papas gratis', dias: [4, 5, 6], desde: '22:00', hasta: '01:00', tipo: 'gratis', producto: ['papas'], minimo: 2 },
    { nombre: 'Domingo de vuelta', beneficio: '20% en burgers', dias: [0], desde: '20:00', hasta: '23:59', tipo: 'porcentaje', valor: 20, cat: 'burgers' },
  ],

  itinerario: [
    { t: '0:00', titulo: 'Entra tu pedido', texto: 'Nada está hecho de antes. La bola de carne sale de la heladera recién ahí.' },
    { t: '0:40', titulo: 'Toca la plancha', texto: '90 gramos contra el hierro a 230 °C. Se aplasta una sola vez.' },
    { t: '3:00', titulo: 'Se da vuelta', texto: 'Con la costra hecha, va el cheddar arriba para que funda.' },
    { t: '4:30', titulo: 'Se tuesta el pan', texto: 'En la misma plancha, con lo que dejó la carne.' },
    { t: '6:00', titulo: 'Se arma', texto: 'De abajo para arriba, siempre en el mismo orden.' },
    { t: '8:00', titulo: 'Sale del andén', texto: 'Envuelta y caliente, a tu mesa o a la moto.' },
  ],
  resenas: [], // { nombre, texto }. Vacío = se muestran ejemplos marcados como tales.
};
