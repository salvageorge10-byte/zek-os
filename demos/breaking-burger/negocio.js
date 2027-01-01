/* Breaking Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "breaking-burger", nombre: "Breaking Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492324507205", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.",
     "viene": "Única",
     "sacar": ["cebolla", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["crocante", "Pollo frito"], ["base", ""]], "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "semillas", "nombre": "Doble con semillas", "texto": "Doble carne, cheddar, cebolla y pepinillos en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cheddar", "cebolla", "pepinillos"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "semillas", "w": 1180, "h": 937}, "imagen": "carta-semillas", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["salsa", "hojas verdes"],
     "capas": [["pan", "Pan colorado"], ["salsa", "Salsa"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["hojas", "Hojas verdes"], ["base", ""]], "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "pepinillo", "nombre": "Pepino y cebolla", "texto": "Carne, pepinillos, cebolla morada, lechuga y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["pepinillos", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["morada", "Cebolla morada"], ["carne", "Medallón de carne"], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "pepinillo", "w": 1180, "h": 910}, "imagen": "carta-pepinillo", "precio": null},
    {"id": "benedict", "nombre": "Benedict", "texto": "Carne, jamón, queso, huevo y salsa holandesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["jamón", "queso", "huevo", "salsa"],
     "capas": [["pan", "Pan"], ["holandesa", "Salsa holandesa"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "benedict", "w": 1180, "h": 1157}, "imagen": "carta-benedict", "precio": null},
    {"id": "pretzel", "nombre": "Queso fundido", "texto": "Carne y queso bien fundido en pan dorado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "capas": [["pan", "Pan dorado"], ["queso", "Queso bien fundido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "pretzel", "w": 1180, "h": 935}, "imagen": "carta-pretzel", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "panceta", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null},
    {"id": "mesa", "nombre": "Crocante", "texto": "Medallón crocante, lechuga, tomate y salsa.",
     "viene": "Única",
     "sacar": ["lechuga", "tomate", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["tomate", "Tomate"], ["crocante", "Medallón crocante"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "mesa", "w": 1180, "h": 926}, "imagen": "carta-mesa", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "fried", "escala": 1, "pared": "#f7b733", "tinta": "#7a1f14", "relieve": "#2b0d0a", "palabra": ["Pollo frito", 3.325], "renglones": [["Pollo", 1.663]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "semillas", "escala": 1, "pared": "#7a1f14", "tinta": "#fff2dd", "relieve": "#2b0d0a", "palabra": ["Doble con semillas", 6.228], "renglones": [["Semillas", 2.883]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "rustica", "escala": 1, "pared": "#d52921", "tinta": "#fff2dd", "relieve": "#2b0d0a", "palabra": ["La rústica", 3.355], "renglones": [["Rústica", 2.511]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "fried", "titulo": [["Pollo frito", 3.325]], "frase": "Frito de verdad, con salsa de verdad.", "fondo": "#7a1f14", "tinta": "#fff2dd", "letra": "#fff2dd", "relieve": "#2b0d0a"},
    {"id": "pepinillo", "titulo": [["Pepino y", 2.897], ["cebolla", 2.414]], "frase": "Ácida, fresca y con aguante.", "fondo": "#f7b733", "tinta": "#7a1f14", "letra": "#2b0d0a", "relieve": "#2b0d0a"},
    {"id": "benedict", "titulo": [["Benedict", 2.939]], "frase": "Desayuno y cena en el mismo pan.", "fondo": "#d52921", "tinta": "#fff2dd", "letra": "#fff2dd", "relieve": "#2b0d0a"}
  ]
};
