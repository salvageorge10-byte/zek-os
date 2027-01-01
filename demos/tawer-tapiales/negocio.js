/* Tawer: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "tawer-tapiales", nombre: "Tawer",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491144774528", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "torre", "nombre": "La torre", "texto": "Carne, cheddar, panceta, aros de cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "panceta", "aros de cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.",
     "viene": "Única",
     "sacar": ["cebolla", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["crocante", "Pollo frito"], ["base", ""]], "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null},
    {"id": "queso", "nombre": "La derretida", "texto": "Carne, queso derretido y salsa en pan brioche.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa"],
     "capas": [["pan", "Pan brioche"], ["salsa", "Salsa"], ["queso", "Queso derretido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "queso", "w": 1180, "h": 986}, "imagen": "carta-queso", "precio": null},
    {"id": "clasica2", "nombre": "Cheeseburger", "texto": "Carne, cheddar fundido, tomate y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar fundido"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "clasica2", "w": 1180, "h": 1080}, "imagen": "carta-clasica2", "precio": null},
    {"id": "semillas", "nombre": "Doble con semillas", "texto": "Doble carne, cheddar, cebolla y pepinillos en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cheddar", "cebolla", "pepinillos"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "semillas", "w": 1180, "h": 937}, "imagen": "carta-semillas", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.",
     "viene": "Única",
     "sacar": ["tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["crocante", "Pollo crocante"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null},
    {"id": "benedict", "nombre": "Benedict", "texto": "Carne, jamón, queso, huevo y salsa holandesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["jamón", "queso", "huevo", "salsa"],
     "capas": [["pan", "Pan"], ["holandesa", "Salsa holandesa"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "benedict", "w": 1180, "h": 1157}, "imagen": "carta-benedict", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "torre", "escala": 1, "pared": "#2a6f97", "tinta": "#fff2de", "relieve": "#12293a", "palabra": ["La torre", 3.383], "renglones": [["Torre", 2.174]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "fried", "escala": 1, "pared": "#ffc94a", "tinta": "#2a6f97", "relieve": "#12293a", "palabra": ["Pollo frito", 4.049], "renglones": [["Pollo", 1.946]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "bigsauce", "escala": 1, "pared": "#ff6b35", "tinta": "#12293a", "relieve": "#fff6e8", "palabra": ["Doble con salsa", 5.962], "renglones": [["Salsa", 1.944]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "tomate.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "tomate.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "torre", "titulo": [["La torre", 3.383]], "frase": "Abrí grande.", "fondo": "#ffc94a", "tinta": "#2a6f97", "letra": "#12293a", "relieve": "#12293a"},
    {"id": "queso", "titulo": [["La", 1.02], ["derretida", 3.871]], "frase": "Pan, carne, queso. Listo.", "fondo": "#2a6f97", "tinta": "#fff2de", "letra": "#fff2de", "relieve": "#12293a"},
    {"id": "clasica2", "titulo": [["Cheeseburger", 5.549]], "frase": "La de siempre, bien hecha.", "fondo": "#ff6b35", "tinta": "#12293a", "letra": "#12293a", "relieve": "#fff6e8"}
  ]
};
