/* Barking Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "barking-burger", nombre: "Barking Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492612444707", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Diamante L 1057, Godoy Cruz."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.",
     "viene": "Doble",
     "sacar": ["cebolla", "tomate"],
     "capas": [["semillas", "Pan con semillas"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""]], "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Mucha lechuga"], ["base", ""]], "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null},
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "torre", "nombre": "La torre", "texto": "Carne, cheddar, panceta, aros de cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "sacar": ["cheddar", "panceta", "aros de cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.",
     "viene": "Doble",
     "sacar": ["cheddar", "pepinillos", "tomate", "cebolla", "lechuga", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "tomate", "pepino"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["panceta", "Panceta"], ["queso", "Un queso"], ["cheddar", "Y otro queso"], ["carne", "Carne alta"], ["carne", "Otro medallón", 2], ["pepinos", "Pepino"], ["base", ""]], "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "dobleched", "escala": 1, "pared": "#f57c1f", "tinta": "#1c1305", "palabra": ["Doble cheddar", 7.189], "renglones": [["Doble", 2.879]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "chedarlech", "escala": 1, "pared": "#0f3d47", "tinta": "#ffc07a", "palabra": ["La fresca", 4.657], "renglones": [["Fresca", 3.375]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "morada2", "escala": 1, "pared": "#ffdba6", "tinta": "#0f3d47", "palabra": ["Cebolla morada", 8.055], "renglones": [["Morada", 3.882]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "dobleched", "titulo": [["Doble", 2.879], ["cheddar", 4.133]], "frase": "Dos carnes, dos cheddar, cero dudas.", "fondo": "#0f3d47", "tinta": "#ffc07a"},
    {"id": "torre", "titulo": [["La torre", 4.276]], "frase": "Abrí grande.", "fondo": "#f57c1f", "tinta": "#1c1305"},
    {"id": "bigsauce", "titulo": [["Doble con", 4.875], ["salsa", 2.79]], "frase": "La salsa se escapa por el costado, y está bien.", "fondo": "#ffdba6", "tinta": "#0f3d47"}
  ],
  lugares: []
};
