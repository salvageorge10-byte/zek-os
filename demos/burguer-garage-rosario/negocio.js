/* Burguer Garage: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "burguer-garage-rosario", nombre: "Burguer Garage",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "torre", "nombre": "La torre", "texto": "Carne, cheddar, panceta, aros de cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "panceta", "aros de cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["cheddar", "Y más cheddar", 3], ["carne", "Y otro medallón", 3], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.",
     "viene": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["semillas", "Pan con sésamo"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null},
    {"id": "pepinillo", "nombre": "Pepino y cebolla", "texto": "Carne, pepinillos, cebolla morada, lechuga y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["pepinillos", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "pepinillo", "w": 1180, "h": 910}, "imagen": "carta-pepinillo", "precio": null},
    {"id": "repollo", "nombre": "Pollo y repollo", "texto": "Pollo frito con cebolla y repollo morado.",
     "viene": "Única",
     "sacar": ["cebolla", "repollo"],
     "capas": [["pan", "Pan"], ["cebolla", "Cebolla"], ["crocante", "Pollo frito"], ["repollo", "Repollo morado"], ["base", ""]], "foto": {"archivo": "repollo", "w": 1180, "h": 1115}, "imagen": "carta-repollo", "precio": null},
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.",
     "viene": "Triple",
     "sacar": ["cheddar", "cebolla", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "tomate", "lechuga", "cebolla", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["queso", "Y más queso", 3], ["carne", "Y otro medallón", 3], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "pretzel", "nombre": "Queso fundido", "texto": "Carne y queso bien fundido en pan dorado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "capas": [["pan", "Pan dorado"], ["queso", "Queso bien fundido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["queso", "Y más queso", 3], ["carne", "Y otro medallón", 3], ["base", ""]], "foto": {"archivo": "pretzel", "w": 1180, "h": 935}, "imagen": "carta-pretzel", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "torre", "escala": 1, "pared": "#ffc81f", "tinta": "#3a1a05", "relieve": "#fff7dd", "palabra": ["La torre", 3.598], "renglones": [["Torre", 2.569]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "lager", "escala": 1, "pared": "#ce351a", "tinta": "#fff3cf", "relieve": "#3a1a05", "palabra": ["Simple con cheddar", 8.344], "renglones": [["Cheddar", 3.752]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "pepinillo", "escala": 1, "pared": "#f5861f", "tinta": "#3a1a05", "relieve": "#fff7dd", "palabra": ["Pepino y cebolla", 6.813], "renglones": [["Pepino", 2.935]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "torre", "titulo": [["La", 1.067], ["torre", 2.431]], "frase": "Abrí grande.", "fondo": "#ce351a", "tinta": "#fff3cf", "letra": "#fff3cf", "relieve": "#3a1a05"},
    {"id": "repollo", "titulo": [["Pollo y", 2.812], ["repollo", 3.096]], "frase": "Alta, morada y difícil de morder.", "fondo": "#ffc81f", "tinta": "#3a1a05", "letra": "#3a1a05", "relieve": "#fff7dd"},
    {"id": "tripledoble", "titulo": [["La", 1.067], ["triple", 2.506]], "frase": "Tres pisos. El ascensor no funciona.", "fondo": "#f5861f", "tinta": "#3a1a05", "letra": "#3a1a05", "relieve": "#fff7dd"}
  ]
};
