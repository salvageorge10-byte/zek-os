/* Savage Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "savage-burger", nombre: "Savage Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te pasa la dirección por el chat."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.",
     "viene": "Triple",
     "sacar": ["cheddar", "cebolla", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa", "hojas verdes"],
     "capas": [["pan", "Pan colorado"], ["salsa", "Salsa"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["hojas", "Hojas verdes"], ["base", ""]], "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "pepino", "lechuga"],
     "capas": [["semillas", "Pan con mucho sésamo"], ["tomate", "Tomate"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "barra", "nombre": "Dos carnes", "texto": "Doble carne, cheddar, tomate y pepinillos.",
     "viene": "Doble",
     "sacar": ["cheddar", "tomate", "pepinillos"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "barra", "w": 1180, "h": 913}, "imagen": "carta-barra", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.",
     "viene": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["semillas", "Pan con sésamo"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "tripledoble", "escala": 1, "pared": "#2b1210", "tinta": "#ff8a4a", "palabra": ["La triple", 2.998], "renglones": [["Triple", 2.062]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "rustica", "escala": 1, "pared": "#ffb31a", "tinta": "#1d0500", "palabra": ["La rústica", 3.676], "renglones": [["Rústica", 2.74]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "sesamo", "escala": 1, "pared": "#f04a14", "tinta": "#1d0500", "palabra": ["Sésamo", 2.782], "renglones": [["Sésamo", 2.782]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "tripledoble", "titulo": [["La triple", 2.998]], "frase": "Tres pisos. El ascensor no funciona.", "fondo": "#ffb31a", "tinta": "#1d0500"},
    {"id": "barra", "titulo": [["Dos carnes", 4.117]], "frase": "Simple, por dos.", "fondo": "#2b1210", "tinta": "#ff8a4a"},
    {"id": "cebollada", "titulo": [["Dos quesos", 4.242]], "frase": "Un medallón alto y dos quesos arriba.", "fondo": "#f04a14", "tinta": "#1d0500"}
  ],
  lugares: []
};
