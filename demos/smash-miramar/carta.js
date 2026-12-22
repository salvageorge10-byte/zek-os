/* ============================================================================
   CARTA Y DATOS DEL LOCAL. Este es el único archivo que hay que tocar.

   VERIFICADO (perfil público de Instagram y guía Puntoclick, dic. 2026):
     dirección, horario, delivery y take away, teléfono, usuario de Instagram.

   DE MUESTRA (falta que el local lo confirme):
     todos los productos, descripciones y precios.
   ========================================================================= */
var LOCAL = {
  whatsapp: '',              // Falta. Formato 5492291XXXXXX. Vacío: WhatsApp deja elegir el chat.
  telefono: '02291 46-4889',
  abre: '20:30',
  cierra: '00:30',
  cartaDeMuestra: true       // Pasar a false cuando la carta sea la real: saca los avisos.
};

/* capas: de arriba hacia abajo, entre los dos panes. "carne" se repite según
   el tamaño elegido, junto con el queso que tenga pegado abajo.
   Disponibles: carne cheddar panceta cebolla crispy lechuga tomate pepino huevo salsa bbq veggie */
var BURGERS = [
  { id: 'cheese',  nombre: 'Cheese',      precio: 9500,  capas: ['salsa', 'carne', 'cheddar'],
    detalle: 'Carne aplastada, cheddar, kétchup y mostaza.' },
  { id: 'okla',    nombre: 'Oklahoma',    precio: 10200, capas: ['cebolla', 'carne', 'cheddar'],
    detalle: 'La cebolla finita se aplasta junto con la carne. Cheddar y nada más.' },
  { id: 'bacon',   nombre: 'Panceta',     precio: 11400, capas: ['panceta', 'carne', 'cheddar', 'bbq'],
    detalle: 'Panceta crocante, cheddar y barbacoa.' },
  { id: 'clasica', nombre: 'Clásica',     precio: 10400, capas: ['lechuga', 'tomate', 'carne', 'cheddar', 'salsa'],
    detalle: 'Lechuga, tomate, cheddar y mayonesa de la casa.' },
  { id: 'crispy',  nombre: 'Crispy',      precio: 11600, capas: ['crispy', 'carne', 'cheddar', 'pepino', 'bbq'],
    detalle: 'Cebolla frita crocante, pepino agridulce, cheddar y barbacoa.' },
  { id: 'huevo',   nombre: 'A caballo',   precio: 11200, capas: ['huevo', 'panceta', 'carne', 'cheddar'],
    detalle: 'Huevo frito, panceta y cheddar.' }
];

var TAMANOS = [
  { nombre: 'Simple', carnes: 1, suma: 0 },
  { nombre: 'Doble',  carnes: 2, suma: 2800 },
  { nombre: 'Triple', carnes: 3, suma: 5400 }
];

var EXTRAS = [
  { titulo: 'Papas', items: [
    { id: 'p1', nombre: 'Papas clásicas',            precio: 5200 },
    { id: 'p2', nombre: 'Papas con cheddar',         precio: 6900 },
    { id: 'p3', nombre: 'Papas, cheddar y panceta',  precio: 7900 },
    { id: 'p4', nombre: 'Aros de cebolla',           precio: 6400 } ] },
  { titulo: 'Para compartir', items: [
    { id: 'c1', nombre: 'Dos dobles con papas',      precio: 27500 },
    { id: 'c2', nombre: 'Cuatro simples con papas grandes', precio: 44900 },
    { id: 'c3', nombre: 'Nuggets, 10 unidades',      precio: 7400 } ] },
  { titulo: 'Bebidas', items: [
    { id: 'b1', nombre: 'Gaseosa en lata',           precio: 2600 },
    { id: 'b2', nombre: 'Gaseosa de 1,5 litros',     precio: 4900 },
    { id: 'b3', nombre: 'Agua',                      precio: 2000 },
    { id: 'b4', nombre: 'Cerveza en lata',           precio: 3800 } ] }
];
