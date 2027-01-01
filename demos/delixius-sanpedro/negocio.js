/* Delixius: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "delixius-sanpedro", nombre: "Delixius",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493329599990", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.", "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.", "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.", "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "chedarlech", "nombre": "La fresca", "texto": "Carne, cheddar, tomate, mucha lechuga y mayonesa.", "foto": {"archivo": "chedarlech", "w": 1180, "h": 870}, "imagen": "carta-chedarlech", "precio": null},
    {"id": "barroca", "nombre": "Panceta completa", "texto": "Carne, queso, panceta, tomate, cebolla y lechuga.", "foto": {"archivo": "barroca", "w": 1180, "h": 913}, "imagen": "carta-barroca", "precio": null},
    {"id": "doblecebolla", "nombre": "Cebolla caramelizada", "texto": "Doble carne, doble cheddar, cebolla caramelizada y tomate.", "foto": {"archivo": "doblecebolla", "w": 972, "h": 1180}, "imagen": "carta-doblecebolla", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.", "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.", "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "cebollada", "escala": 1, "pared": "#ce351a", "tinta": "#fff3cf", "relieve": "#3a1a05", "palabra": ["Dos quesos", 4.799], "renglones": [["Dos quesos", 4.799]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "dobleched", "escala": 1, "pared": "#f5861f", "tinta": "#3a1a05", "relieve": "#fff7dd", "palabra": ["Doble cheddar", 6.135], "renglones": [["Doble", 2.471]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "coleslaw", "escala": 1, "pared": "#ffc81f", "tinta": "#3a1a05", "relieve": "#fff7dd", "palabra": ["Pollo y coleslaw", 6.804], "renglones": [["Coleslaw", 3.896]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "cebollada", "titulo": [["Dos", 1.638], ["quesos", 3.022]], "frase": "Un medallón alto y dos quesos arriba.", "fondo": "#f5861f", "tinta": "#3a1a05", "letra": "#3a1a05", "relieve": "#fff7dd"},
    {"id": "chedarlech", "titulo": [["La", 1.008], ["fresca", 2.714]], "frase": "Más verde que muchas ensaladas.", "fondo": "#ce351a", "tinta": "#fff3cf", "letra": "#fff3cf", "relieve": "#3a1a05"},
    {"id": "barroca", "titulo": [["Panceta", 3.478], ["completa", 3.997]], "frase": "Lleva de todo y se nota.", "fondo": "#ffc81f", "tinta": "#3a1a05", "letra": "#3a1a05", "relieve": "#fff7dd"}
  ]
};
