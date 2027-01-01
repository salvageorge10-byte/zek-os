/* Burga: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "burga-chivilcoy", nombre: "Burga",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492346605909", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.", "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null},
    {"id": "fresca", "nombre": "La completa", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.", "foto": {"archivo": "fresca", "w": 1180, "h": 714}, "imagen": "carta-fresca", "precio": null},
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.", "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.", "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "lager", "nombre": "Simple con cheddar", "texto": "Carne, cheddar, tomate y lechuga en pan con sésamo.", "foto": {"archivo": "lager", "w": 1180, "h": 1160}, "imagen": "carta-lager", "precio": null},
    {"id": "mesa", "nombre": "Crocante", "texto": "Medallón crocante, lechuga, tomate y salsa.", "foto": {"archivo": "mesa", "w": 1180, "h": 926}, "imagen": "carta-mesa", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "dobleched", "escala": 1, "pared": "#1c1c1c", "tinta": "#ff5f4f", "palabra": ["Doble cheddar", 10.994], "renglones": [["Doble", 4.476]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "fresca", "escala": 1, "pared": "#f4f1ec", "tinta": "#c21d12", "palabra": ["La completa", 9.291], "renglones": [["Completa", 7.333]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "fried", "escala": 1, "pared": "#e12a1f", "tinta": "#ffffff", "palabra": ["Pollo frito", 8.896], "renglones": [["Pollo", 4.415]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "dobleched", "titulo": [["Doble", 4.476], ["cheddar", 6.338]], "frase": "Dos carnes, dos cheddar, cero dudas.", "fondo": "#f4f1ec", "tinta": "#c21d12"},
    {"id": "huerta", "titulo": [["La clásica", 8.177]], "frase": "No hace falta inventar nada.", "fondo": "#1c1c1c", "tinta": "#ff5f4f"},
    {"id": "lager", "titulo": [["Simple con", 8.31], ["cheddar", 6.338]], "frase": "Para una noche tranquila.", "fondo": "#e12a1f", "tinta": "#ffffff"}
  ],
  lugares: []
};
