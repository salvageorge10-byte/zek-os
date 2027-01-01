/* Adriano Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "adriano-burgers", nombre: "Adriano Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491149756609", // con 549 adelante, sin espacios
  zonas: ["Piñeiro", "Avellaneda", "Valentín Alsina", "Lanús"],
  // sacar: lo que el cliente puede pedir que no le pongan
  // capas: lo que lleva, de arriba para abajo. Con un 2 al final, esa capa aparece recién en la doble
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "cheeseburger", "nombre": "Cheeseburger", "texto": "Medallones de carne, cheddar, mayonesa, ketchup y mostaza en pan de papa. Con papas.",
     "sacar": ["cheddar", "mayonesa", "ketchup", "mostaza"],
     "capas": [["pan", "Pan de papa"], ["tres", "Mayo, ketchup y mostaza"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["base", ""], ["papas", "Y papas"]],
     "foto_es": "Doble", "formas": [{"nombre": "Simple", "precio": 12500}, {"nombre": "Doble", "precio": 15800}], "foto": {"archivo": "cheeseburger", "w": 780, "h": 613}, "imagen": "carta-cheeseburger", "precio": null},
    {"id": "big-adriano", "nombre": "Big Adriano", "texto": "Cheddar, lechuga capuchina, cebolla, pepinillos y salsa Big en pan de papa. Con papas.",
     "sacar": ["cheddar", "lechuga", "cebolla", "pepinillos", "salsa Big"],
     "capas": [["pan", "Pan de papa"], ["salsa", "Salsa Big"], ["cebolla", "Cebolla"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga capuchina"], ["base", ""], ["papas", "Y papas"]],
     "foto_es": "Doble", "formas": [{"nombre": "Simple", "precio": 12900}, {"nombre": "Doble", "precio": 15900}], "foto": {"archivo": "big-adriano", "w": 1180, "h": 1010}, "imagen": "carta-big-adriano", "precio": null},
    {"id": "oklahoma", "nombre": "Oklahoma", "viene": "Doble", "texto": "Doble smash con cheddar y cebolla grillada, mayonesa, ketchup y mostaza. Con papas.",
     "sacar": ["cheddar", "cebolla", "mayonesa", "ketchup", "mostaza"],
     "capas": [["pan", "Pan"], ["tres", "Mayo, ketchup y mostaza"], ["cheddar", "Cheddar"], ["smash", "Smash de carne"], ["grillada", "Cebolla grillada"], ["cheddar", "Más cheddar"], ["smash", "Otro smash"], ["base", ""], ["papas", "Y papas"]],
     "precio": 14900, "foto": {"archivo": "oklahoma", "w": 1020, "h": 600}, "imagen": "carta-oklahoma"}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "cheeseburger", "escala": 0.94, "pared": "#e2351d", "tinta": "#ffe9bd", "palabra": ["Cheeseburger", 7.709], "renglones": [["Cheese", 3.892], ["burger", 3.857]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "tomate.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "papa.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "big-adriano", "escala": 1, "pared": "#f58a1f", "tinta": "#fff3d6", "palabra": ["Big Adriano", 6.339], "renglones": [["Big Adriano", 6.339]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "oklahoma", "escala": 0.9, "pared": "#ffc53a", "tinta": "#cf2a14", "palabra": ["Oklahoma", 5.431], "renglones": [["Oklahoma", 5.431]], "sueltos": [{"i": "papa.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "papa.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "big-adriano", "titulo": [["Big", 1.754], ["Adriano", 4.4]], "frase": "La de la casa: pepinillos, lechuga y salsa Big.", "fondo": "#f58a1f", "tinta": "#fff3d6"},
    {"id": "oklahoma", "titulo": [["Okla", 2.436], ["homa", 3.035]], "frase": "Dos carnes bien aplastadas y mucha cebolla grillada.", "fondo": "#ffc53a", "tinta": "#cf2a14"}
  ],
  lugares: []
};
