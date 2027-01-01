/* Buenas Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "buenas-burgers", nombre: "Buenas Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Arturo Illia 3010, San Justo."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "clasica2", "nombre": "Cheeseburger", "texto": "Carne, cheddar fundido, tomate y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar fundido"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "clasica2", "w": 1180, "h": 1080}, "imagen": "carta-clasica2", "precio": null},
    {"id": "queso", "nombre": "La derretida", "texto": "Carne, queso derretido y salsa en pan brioche.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa"],
     "capas": [["pan", "Pan brioche"], ["salsa", "Salsa"], ["queso", "Queso derretido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "queso", "w": 1180, "h": 986}, "imagen": "carta-queso", "precio": null},
    {"id": "repollo", "nombre": "Pollo y repollo", "texto": "Pollo frito con cebolla y repollo morado.",
     "viene": "Única",
     "sacar": ["cebolla", "repollo"],
     "capas": [["pan", "Pan"], ["cebolla", "Cebolla"], ["crocante", "Pollo frito"], ["repollo", "Repollo morado"], ["base", ""]], "foto": {"archivo": "repollo", "w": 1180, "h": 1115}, "imagen": "carta-repollo", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa", "hojas verdes"],
     "capas": [["pan", "Pan colorado"], ["salsa", "Salsa"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["hojas", "Hojas verdes"], ["base", ""]], "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "pepino", "lechuga"],
     "capas": [["semillas", "Pan con mucho sésamo"], ["tomate", "Tomate"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "smash", "nombre": "Smash doble", "texto": "Dos carnes aplastadas, cheddar, pepinillos y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar"], ["smash", "Otra carne smash"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "smash", "w": 1180, "h": 867}, "imagen": "carta-smash", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "clasica2", "escala": 1, "pared": "#ff9d80", "tinta": "#4a0d12", "palabra": ["Cheeseburger", 9.179], "renglones": [["Cheese", 4.601]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "queso", "escala": 1, "pared": "#5c141a", "tinta": "#ffc4b0", "palabra": ["La derretida", 8.489], "renglones": [["Derretida", 6.489]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "repollo", "escala": 1, "pared": "#ffe9d6", "tinta": "#8c1f1f", "palabra": ["Pollo y repollo", 9.819], "renglones": [["Crujiente", 6.292]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "clasica2", "titulo": [["Cheeseburger", 9.179]], "frase": "La de siempre, bien hecha.", "fondo": "#5c141a", "tinta": "#ffc4b0"},
    {"id": "rustica", "titulo": [["La rústica", 6.878]], "frase": "El pan ya avisa que es otra cosa.", "fondo": "#ff9d80", "tinta": "#4a0d12"},
    {"id": "sesamo", "titulo": [["Sésamo", 5.159]], "frase": "Sésamo hasta en los dedos.", "fondo": "#ffe9d6", "tinta": "#8c1f1f"}
  ],
  lugares: []
};
