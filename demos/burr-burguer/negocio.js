/* Burr Burguer: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "burr-burguer", nombre: "Burr Burguer",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493624088161", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te pasa la dirección por el chat."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cebolla", "tomate"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""]], "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null},
    {"id": "fresca", "nombre": "La completa", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "fresca", "w": 1180, "h": 714}, "imagen": "carta-fresca", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.",
     "viene": "Única",
     "sacar": ["pepinillos", "coleslaw", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["coleslaw", "Ensalada coleslaw"], ["crocante", "Pollo frito"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "bbqalta", "nombre": "Glaseada", "texto": "Carne glaseada, tomate, cebolla morada, pepino, lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "cebolla", "pepino", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["glaseada", "Carne glaseada"], ["glaseada", "Otra carne", 2], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bbqalta", "w": 1180, "h": 1020}, "imagen": "carta-bbqalta", "precio": null},
    {"id": "torre", "nombre": "La torre", "texto": "Carne, cheddar, panceta, aros de cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "panceta", "aros de cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "pepinillo", "nombre": "Pepino y cebolla", "texto": "Carne, pepinillos, cebolla morada, lechuga y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["pepinillos", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "pepinillo", "w": 1180, "h": 910}, "imagen": "carta-pepinillo", "precio": null},
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "dobleched", "escala": 1, "pared": "#d62139", "tinta": "#fff1e0", "relieve": "#4a0b18", "palabra": ["Doble cheddar", 7.219], "renglones": [["Doble", 2.909]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "fresca", "escala": 1, "pared": "#5cc2a5", "tinta": "#4a0b18", "relieve": "#fff5e9", "palabra": ["La completa", 6.123], "renglones": [["Completa", 4.844]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cebollada", "escala": 1, "pared": "#ffc94f", "tinta": "#d62139", "relieve": "#4a0b18", "palabra": ["Dos quesos", 5.603], "renglones": [["Dos quesos", 5.603]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "dobleched", "titulo": [["Doble", 2.909], ["cheddar", 4.163]], "frase": "Dos carnes, dos cheddar, cero dudas.", "fondo": "#5cc2a5", "tinta": "#4a0b18", "letra": "#4a0b18", "relieve": "#fff5e9"},
    {"id": "coleslaw", "titulo": [["Pollo y", 3.646], ["coleslaw", 4.732]], "frase": "Crocante abajo, fresco arriba.", "fondo": "#d62139", "tinta": "#fff1e0", "letra": "#fff1e0", "relieve": "#4a0b18"},
    {"id": "bbqalta", "titulo": [["Glaseada", 4.673]], "frase": "Brillo por fuera, jugo por dentro.", "fondo": "#ffc94f", "tinta": "#d62139", "letra": "#4a0b18", "relieve": "#4a0b18"}
  ]
};
