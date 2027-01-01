/* Chicago Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "chicago-burgers-lujan", nombre: "Chicago Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.",
     "viene": "Triple",
     "sacar": ["cheddar", "cebolla", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "bbqalta", "nombre": "Glaseada", "texto": "Carne glaseada, tomate, cebolla morada, pepino, lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["tomate", "cebolla", "pepino", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["glaseada", "Carne glaseada"], ["glaseada", "Otra carne", 2], ["glaseada", "Y otra más", 3], ["pepinos", "Pepino"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bbqalta", "w": 1180, "h": 1020}, "imagen": "carta-bbqalta", "precio": null},
    {"id": "benedict", "nombre": "Benedict", "texto": "Carne, jamón, queso, huevo y salsa holandesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["jamón", "queso", "huevo", "salsa"],
     "capas": [["pan", "Pan"], ["holandesa", "Salsa holandesa"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["queso", "Y más queso", 3], ["carne", "Y otro medallón", 3], ["base", ""]], "foto": {"archivo": "benedict", "w": 1180, "h": 1157}, "imagen": "carta-benedict", "precio": null},
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["carne", "Y otro medallón", 3], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}, {"nombre": "Triple", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["cheddar", "Y más cheddar", 3], ["carne", "Y otro medallón", 3], ["lechuga", "Mucha lechuga"], ["base", ""]], "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "tripledoble", "escala": 1, "pared": "#ff4f6d", "tinta": "#20040c", "palabra": ["La triple", 4.549], "renglones": [["Triple", 3.228]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "bbqalta", "escala": 1, "pared": "#5ee0ff", "tinta": "#0c1530", "palabra": ["Glaseada", 5.141], "renglones": [["Glaseada", 5.141]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "benedict", "escala": 1, "pared": "#1a2a5c", "tinta": "#5ee0ff", "palabra": ["Benedict", 4.905], "renglones": [["Benedict", 4.905]], "sueltos": [{"i": "huevo.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "panceta.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "huevo.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "panceta.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "tripledoble", "titulo": [["La triple", 4.549]], "frase": "Tres pisos. El ascensor no funciona.", "fondo": "#5ee0ff", "tinta": "#0c1530"},
    {"id": "bigsauce", "titulo": [["Doble con", 5.342], ["salsa", 2.782]], "frase": "La salsa se escapa por el costado, y está bien.", "fondo": "#ff4f6d", "tinta": "#20040c"},
    {"id": "cebollada", "titulo": [["Dos quesos", 5.914]], "frase": "Un medallón alto y dos quesos arriba.", "fondo": "#1a2a5c", "tinta": "#5ee0ff"}
  ],
  lugares: []
};
