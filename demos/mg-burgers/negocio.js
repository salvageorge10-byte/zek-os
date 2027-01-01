/* MG.Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "mg-burgers", nombre: "MG.Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493412762322", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null},
    {"id": "clasica2", "nombre": "Cheeseburger", "texto": "Carne, cheddar fundido, tomate y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar fundido"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "clasica2", "w": 1180, "h": 1080}, "imagen": "carta-clasica2", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.",
     "viene": "Única",
     "sacar": ["pepinillos", "coleslaw", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["coleslaw", "Ensalada coleslaw"], ["crocante", "Pollo frito"], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.",
     "viene": "Única",
     "sacar": ["tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["crocante", "Pollo crocante"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null},
    {"id": "doblecebolla", "nombre": "Cebolla caramelizada", "texto": "Carne, cheddar, cebolla caramelizada y tomate.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "cebolla", "tomate"],
     "capas": [["pan", "Pan"], ["grillada", "Cebolla caramelizada"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "doblecebolla", "w": 972, "h": 1180}, "imagen": "carta-doblecebolla", "precio": null},
    {"id": "fresca", "nombre": "La completa", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "fresca", "w": 1180, "h": 714}, "imagen": "carta-fresca", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "bigsauce", "escala": 1, "pared": "#e12a1f", "tinta": "#ffffff", "palabra": ["Doble con salsa", 6.544], "renglones": [["Salsa", 2.325]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "tomate.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "tomate.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "clasica2", "escala": 1, "pared": "#1c1c1c", "tinta": "#ff5f4f", "palabra": ["Cheeseburger", 5.524], "renglones": [["Cheese", 2.705]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "coleslaw", "escala": 1, "pared": "#f4f1ec", "tinta": "#c21d12", "palabra": ["Pollo y coleslaw", 7.029], "renglones": [["Coleslaw", 3.855]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "bigsauce", "titulo": [["Doble con", 4.004], ["salsa", 2.325]], "frase": "La salsa se escapa por el costado, y está bien.", "fondo": "#1c1c1c", "tinta": "#ff5f4f"},
    {"id": "crispy", "titulo": [["Pollo", 2.273], ["crispy", 2.592]], "frase": "Se escucha cuando la mordés.", "fondo": "#e12a1f", "tinta": "#ffffff"},
    {"id": "doblecebolla", "titulo": [["Cebolla", 3.17], ["caramelizada", 5.631]], "frase": "La cebolla tarda. Por eso sale así.", "fondo": "#f4f1ec", "tinta": "#c21d12"}
  ],
  lugares: []
};
