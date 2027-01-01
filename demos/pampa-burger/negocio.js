/* Pampa Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "pampa-burger", nombre: "Pampa Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Remigio López 3988."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "tomate", "lechuga", "cebolla", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "panceta", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null},
    {"id": "pepinillo", "nombre": "Pepino y cebolla", "texto": "Carne, pepinillos, cebolla morada, lechuga y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["pepinillos", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "pepinillo", "w": 1180, "h": 910}, "imagen": "carta-pepinillo", "precio": null},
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
     "capas": [["pan", "Pan colorado"], ["salsa", "Salsa"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["hojas", "Hojas verdes"], ["base", ""]], "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "huerta", "escala": 1, "pared": "#a8d32b", "tinta": "#1b2a05", "palabra": ["La clásica", 3.997], "renglones": [["Clásica", 2.92]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "panceta", "escala": 1, "pared": "#2a4008", "tinta": "#cdf05a", "palabra": ["Panceta y cheddar", 7.575], "renglones": [["Bacon", 2.517]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "panceta.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "pepinillo", "escala": 1, "pared": "#ffe45c", "tinta": "#2b3a08", "palabra": ["Pepino y cebolla", 6.702], "renglones": [["Pepino", 2.725]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "huerta", "titulo": [["La clásica", 3.997]], "frase": "No hace falta inventar nada.", "fondo": "#2a4008", "tinta": "#cdf05a"},
    {"id": "queso", "titulo": [["La derretida", 5.155]], "frase": "Pan, carne, queso. Listo.", "fondo": "#a8d32b", "tinta": "#1b2a05"},
    {"id": "repollo", "titulo": [["Pollo y", 2.976], ["repollo", 3.201]], "frase": "Alta, morada y difícil de morder.", "fondo": "#ffe45c", "tinta": "#2b3a08"}
  ],
  lugares: []
};
