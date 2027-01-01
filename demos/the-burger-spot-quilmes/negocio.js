/* The Burger Spot: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "the-burger-spot-quilmes", nombre: "The Burger Spot",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te pasa la dirección por el chat."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "benedict", "nombre": "Benedict", "texto": "Carne, jamón, queso, huevo y salsa holandesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["jamón", "queso", "huevo", "salsa"],
     "capas": [["pan", "Pan"], ["holandesa", "Salsa holandesa"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "benedict", "w": 1180, "h": 1157}, "imagen": "carta-benedict", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Mucha lechuga"], ["base", ""]], "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null},
    {"id": "semillas", "nombre": "Doble con semillas", "texto": "Doble carne, cheddar, cebolla y pepinillos en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cheddar", "cebolla", "pepinillos"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "semillas", "w": 1180, "h": 937}, "imagen": "carta-semillas", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.",
     "viene": "Única",
     "sacar": ["pepinillos", "coleslaw", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["coleslaw", "Ensalada coleslaw"], ["crocante", "Pollo frito"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "smash", "nombre": "Smash doble", "texto": "Dos carnes aplastadas, cheddar, pepinillos y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar"], ["smash", "Otra carne smash"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "smash", "w": 1180, "h": 867}, "imagen": "carta-smash", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "tomate", "lechuga", "cebolla", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "morada", "nombre": "Queso y repollo", "texto": "Carne, queso fundido, cebolla dorada y repollo morado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "cebolla", "repollo"],
     "capas": [["pan", "Pan"], ["repollo", "Repollo morado"], ["grillada", "Cebolla dorada"], ["queso", "Queso fundido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "morada", "w": 1180, "h": 1085}, "imagen": "carta-morada", "precio": null},
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cebolla", "tomate"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""]], "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "benedict", "escala": 1, "pared": "#ffb52e", "tinta": "#1b2f0e", "relieve": "#fcf6e2", "palabra": ["Benedict", 4.59], "renglones": [["Benedict", 4.59]], "sueltos": [{"i": "huevo.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "panceta.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "huevo.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "panceta.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "chedarlech", "escala": 1, "pared": "#c43e23", "tinta": "#fbf2d6", "relieve": "#1b2f0e", "palabra": ["La fresca", 4.786], "renglones": [["Fresca", 3.46]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "semillas", "escala": 1, "pared": "#447b28", "tinta": "#fbf2d6", "relieve": "#1b2f0e", "palabra": ["Doble con semillas", 9.244], "renglones": [["Semillas", 4.28]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "benedict", "titulo": [["Benedict", 4.59]], "frase": "Desayuno y cena en el mismo pan.", "fondo": "#c43e23", "tinta": "#fbf2d6", "letra": "#fbf2d6", "relieve": "#1b2f0e"},
    {"id": "coleslaw", "titulo": [["Pollo y", 3.369], ["coleslaw", 4.465]], "frase": "Crocante abajo, fresco arriba.", "fondo": "#ffb52e", "tinta": "#1b2f0e", "letra": "#1b2f0e", "relieve": "#fcf6e2"},
    {"id": "smash", "titulo": [["Smash", 3.38], ["doble", 2.711]], "frase": "Borde crocante, centro jugoso.", "fondo": "#447b28", "tinta": "#fbf2d6", "letra": "#fbf2d6", "relieve": "#1b2f0e"}
  ]
};
