/* Jazz Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "jazz-burgers", nombre: "Jazz Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491122663776", // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Virgen de Itatí 1644, Lomas de Zamora."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "cheese-simple", "nombre": "Cheese simple", "texto": "Un medallón con cheddar. Con papas. En el último Cheese Day salió $12.000.",
     "viene": "Simple",
     "capas": [["pan", "Pan"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["base", ""], ["papas", "Y papas"]],
     "nota": "En el último Cheese Day salió $12.000.", "foto": {"archivo": "cheese-simple", "w": 1180, "h": 517}, "imagen": "carta-cheese-simple", "precio": null},
    {"id": "cheese-doble", "nombre": "Cheese doble", "texto": "Dos medallones con cheddar. Con papas. En el último Cheese Day salió $13.000.",
     "viene": "Doble",
     "capas": [["pan", "Pan"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
     "nota": "En el último Cheese Day salió $13.000.", "foto": {"archivo": "cheese-doble", "w": 1180, "h": 779}, "imagen": "carta-cheese-doble", "precio": null},
    {"id": "cheese-triple", "nombre": "Cheese triple", "texto": "Tres medallones con cheddar. Con papas. En el último Cheese Day salió $14.000.",
     "viene": "Triple",
     "capas": [["pan", "Pan"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["base", ""], ["papas", "Y papas"]],
     "nota": "En el último Cheese Day salió $14.000.", "foto": {"archivo": "cheese-triple", "w": 1180, "h": 706}, "imagen": "carta-cheese-triple", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "cheese-doble", "escala": 1, "pared": "#ff6a13", "tinta": "#fff3dc", "palabra": ["Cheese doble", 6.536], "renglones": [["Cheese", 3.506], ["doble", 2.82]], "sueltos": [{"i": "nota.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "corchea-c.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "nota-c.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "corchea.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cheese-triple", "escala": 0.95, "pared": "#8c2f12", "tinta": "#ffb02e", "palabra": ["Cheese triple", 6.671], "renglones": [["Cheese", 3.506], ["triple", 2.955]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "nota-c.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "corchea-c.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "papa.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "nota-c.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cheese-simple", "escala": 0.86, "pared": "#ffb02e", "tinta": "#7a2509", "palabra": ["Cheese simple", 7.114], "renglones": [["Cheese", 3.506], ["simple", 3.398]], "sueltos": [{"i": "corchea.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "nota.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "nota-c.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "corchea-c.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "cheese-doble", "titulo": [["Cheese", 3.506], ["doble", 2.82]], "frase": "Con la que inauguraron el local nuevo.", "fondo": "#ff6a13", "tinta": "#fff3dc"},
    {"id": "cheese-triple", "titulo": [["Cheese", 3.506], ["triple", 2.955]], "frase": "Tres medallones. Un solo tema, bien fuerte.", "fondo": "#8c2f12", "tinta": "#ffb02e"}
  ],
  lugares: []
};
