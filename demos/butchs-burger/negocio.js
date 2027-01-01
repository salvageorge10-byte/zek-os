/* Butch's Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "butchs-burger", nombre: "Butch's Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te pasa la dirección por el chat."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "queso", "nombre": "La derretida", "texto": "Carne, queso derretido y salsa en pan brioche.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa"],
     "capas": [["pan", "Pan brioche"], ["salsa", "Salsa"], ["queso", "Queso derretido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["queso", "Y más queso", 3], ["carne", "Y otro medallón", 3], ["base", ""]], "foto": {"archivo": "queso", "w": 1180, "h": 986}, "imagen": "carta-queso", "precio": null},
    {"id": "bbqalta", "nombre": "Glaseada", "texto": "Carne glaseada, tomate, cebolla morada, pepino, lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "cebolla", "pepino", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["glaseada", "Carne glaseada"], ["glaseada", "Otra carne", 2], ["glaseada", "Y otra más", 3], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bbqalta", "w": 1180, "h": 1020}, "imagen": "carta-bbqalta", "precio": null},
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.",
     "viene": "Triple",
     "sacar": ["cheddar", "cebolla", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.",
     "viene": "Única",
     "sacar": ["cebolla", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["crocante", "Pollo frito"], ["base", ""]], "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa", "hojas verdes"],
     "capas": [["pan", "Pan colorado"], ["salsa", "Salsa"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["hojas", "Hojas verdes"], ["base", ""]], "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "benedict", "nombre": "Benedict", "texto": "Carne, jamón, queso, huevo y salsa holandesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["jamón", "queso", "huevo", "salsa"],
     "capas": [["pan", "Pan"], ["holandesa", "Salsa holandesa"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["queso", "Y más queso", 3], ["carne", "Y otro medallón", 3], ["base", ""]], "foto": {"archivo": "benedict", "w": 1180, "h": 1157}, "imagen": "carta-benedict", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.",
     "viene": "Única",
     "sacar": ["pepinillos", "coleslaw", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["coleslaw", "Ensalada coleslaw"], ["crocante", "Pollo frito"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "queso", "escala": 1, "pared": "#ffcb4a", "tinta": "#0f6b70", "relieve": "#0b2f33", "palabra": ["La derretida", 7.573], "renglones": [["Derretida", 5.885]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "bbqalta", "escala": 1, "pared": "#f57f1f", "tinta": "#0b2f33", "relieve": "#fff5e5", "palabra": ["Glaseada", 5.855], "renglones": [["Glaseada", 5.855]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "tripledoble", "escala": 1, "pared": "#0f6b70", "tinta": "#fff1da", "relieve": "#0b2f33", "palabra": ["La triple", 5.132], "renglones": [["Triple", 3.428]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "queso", "titulo": [["La", 1.445], ["derretida", 5.826]], "frase": "Pan, carne, queso. Listo.", "fondo": "#f57f1f", "tinta": "#0b2f33", "letra": "#0b2f33", "relieve": "#fff5e5"},
    {"id": "fried", "titulo": [["Pollo", 3.061], ["frito", 2.729]], "frase": "Frito de verdad, con salsa de verdad.", "fondo": "#ffcb4a", "tinta": "#0f6b70", "letra": "#0b2f33", "relieve": "#0b2f33"},
    {"id": "rustica", "titulo": [["La", 1.445], ["rústica", 4.6]], "frase": "El pan ya avisa que es otra cosa.", "fondo": "#0f6b70", "tinta": "#fff1da", "letra": "#fff1da", "relieve": "#0b2f33"}
  ]
};
