/* Isla Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "isla-burger-ramos", nombre: "Isla Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491126467239", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "bbq", "nombre": "Barbacoa", "texto": "Doble carne, cheddar, salsa barbacoa, cebolla y lechuga.", "foto": {"archivo": "bbq", "w": 1180, "h": 984}, "imagen": "carta-bbq", "precio": null},
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.", "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.", "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null},
    {"id": "queso", "nombre": "La derretida", "texto": "Carne, queso derretido y salsa en pan brioche.", "foto": {"archivo": "queso", "w": 1180, "h": 986}, "imagen": "carta-queso", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.", "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null},
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.", "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.", "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null},
    {"id": "clasica2", "nombre": "Cheeseburger", "texto": "Carne, cheddar fundido, tomate y lechuga.", "foto": {"archivo": "clasica2", "w": 1180, "h": 1080}, "imagen": "carta-clasica2", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "bbq", "escala": 1, "pared": "#6b2c12", "tinta": "#fdeecf", "relieve": "#2c1306", "palabra": ["Barbacoa", 4.166], "renglones": [["Barbacoa", 4.166]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "tripledoble", "escala": 1, "pared": "#ffbe4d", "tinta": "#6b2c12", "relieve": "#2c1306", "palabra": ["La triple", 3.593], "renglones": [["Triple", 2.647]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "crispy", "escala": 1, "pared": "#c36c1d", "tinta": "#fdeecf", "relieve": "#2c1306", "palabra": ["Pollo crispy", 4.884], "renglones": [["Crispy", 2.728]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "bbq", "titulo": [["Barbacoa", 4.166]], "frase": "La barbacoa baja sola. Vas a necesitar servilletas.", "fondo": "#ffbe4d", "tinta": "#6b2c12", "letra": "#2c1306", "relieve": "#2c1306"},
    {"id": "queso", "titulo": [["La", 1.093], ["derretida", 3.993]], "frase": "Pan, carne, queso. Listo.", "fondo": "#6b2c12", "tinta": "#fdeecf", "letra": "#fdeecf", "relieve": "#2c1306"},
    {"id": "chedarlech", "titulo": [["La", 1.093], ["fresca", 2.569]], "frase": "Más verde que muchas ensaladas.", "fondo": "#c36c1d", "tinta": "#fdeecf", "letra": "#2c1306", "relieve": "#2c1306"}
  ]
};
