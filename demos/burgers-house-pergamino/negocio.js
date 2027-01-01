/* Burger's House: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "burgers-house-pergamino", nombre: "Burger's House",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492477680348", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te confirma por el chat si se puede y por dónde pasás."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "tomate", "cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["morada", "Cebolla morada"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "tomate", "lechuga", "cebolla", "mayonesa"],
     "capas": [["pan", "Pan"], ["mayonesa", "Mayonesa"], ["cebolla", "Cebolla"], ["tomate", "Tomate"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.",
     "viene": "Simple",
     "sacar": ["cheddar", "tomate", "lechuga"],
     "capas": [["semillas", "Pan con sésamo"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null},
    {"id": "mesa", "nombre": "Crocante", "texto": "Medallón crocante, lechuga, tomate y salsa.",
     "viene": "Única",
     "sacar": ["lechuga", "tomate", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["tomate", "Tomate"], ["crocante", "Medallón crocante"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "mesa", "w": 1180, "h": 926}, "imagen": "carta-mesa", "precio": null},
    {"id": "morada", "nombre": "Queso y repollo", "texto": "Carne, queso fundido, cebolla dorada y repollo morado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "cebolla", "repollo"],
     "capas": [["pan", "Pan"], ["repollo", "Repollo morado"], ["grillada", "Cebolla dorada"], ["queso", "Queso fundido"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "morada", "w": 1180, "h": 1085}, "imagen": "carta-morada", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "panceta", "pepinillos", "salsa"],
     "capas": [["pan", "Pan"], ["salsa", "Salsa"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["base", ""]], "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "morada2", "escala": 1, "pared": "#ffc7a1", "tinta": "#5a1f0a", "palabra": ["Cebolla morada", 10.563], "renglones": [["Morada", 5.083]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "huerta", "escala": 1, "pared": "#3d1a73", "tinta": "#e5d0ff", "palabra": ["La clásica", 6.622], "renglones": [["Clásica", 4.696]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "lager", "escala": 1, "pared": "#c9a6f5", "tinta": "#2d1257", "palabra": ["Simple con cheddar", 13.167], "renglones": [["Cheddar", 5.585]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "morada2", "titulo": [["Cebolla", 4.936], ["morada", 5.244]], "frase": "La cebolla morada se luce.", "fondo": "#3d1a73", "tinta": "#e5d0ff"},
    {"id": "mesa", "titulo": [["Crocante", 6.099]], "frase": "Hace ruido y no pide perdón.", "fondo": "#ffc7a1", "tinta": "#5a1f0a"},
    {"id": "morada", "titulo": [["Queso y", 5.372], ["repollo", 4.793]], "frase": "Queso arriba, repollo abajo.", "fondo": "#c9a6f5", "tinta": "#2d1257"}
  ],
  lugares: []
};
