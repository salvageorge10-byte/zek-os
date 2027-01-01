/* Chiche Hamburguesas: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "chiche-hamburguesas", nombre: "Chiche Hamburguesas",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Marcos A. Zar 227, Puerto Madryn."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "pepino", "lechuga"],
     "capas": [["semillas", "Pan con mucho sésamo"], ["tomate", "Tomate"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "smash", "nombre": "Smash doble", "texto": "Dos carnes aplastadas, cheddar, pepinillos y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar"], ["smash", "Otra carne smash"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "smash", "w": 1180, "h": 867}, "imagen": "carta-smash", "precio": null},
    {"id": "torre", "nombre": "La torre", "texto": "Carne, cheddar, panceta, aros de cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "panceta", "aros de cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Mucha lechuga"], ["base", ""]], "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null},
    {"id": "clasica2", "nombre": "Cheeseburger", "texto": "Carne, cheddar fundido, tomate y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar fundido"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "clasica2", "w": 1180, "h": 1080}, "imagen": "carta-clasica2", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "sesamo", "escala": 1, "pared": "#0a3f59", "tinta": "#a6e6ff", "palabra": ["Sésamo", 3.219], "renglones": [["Sésamo", 3.219]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "smash", "escala": 1, "pared": "#fff3cf", "tinta": "#0b5a7d", "palabra": ["Smash doble", 5.312], "renglones": [["Smash", 2.856]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "torre", "escala": 1, "pared": "#4fc3ea", "tinta": "#062c3f", "palabra": ["La torre", 3.602], "renglones": [["Torre", 2.413]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "sesamo", "titulo": [["Sésamo", 3.219]], "frase": "Sésamo hasta en los dedos.", "fondo": "#fff3cf", "tinta": "#0b5a7d"},
    {"id": "cebollada", "titulo": [["Dos quesos", 4.614]], "frase": "Un medallón alto y dos quesos arriba.", "fondo": "#0a3f59", "tinta": "#a6e6ff"},
    {"id": "chedarlech", "titulo": [["La fresca", 3.881]], "frase": "Más verde que muchas ensaladas.", "fondo": "#4fc3ea", "tinta": "#062c3f"}
  ],
  lugares: []
};
