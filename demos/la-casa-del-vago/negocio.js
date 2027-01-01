/* La Casa Del Vago: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "la-casa-del-vago", nombre: "La Casa Del Vago",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491134329537", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.", "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "barra", "nombre": "Dos carnes", "texto": "Doble carne, cheddar, tomate y pepinillos.", "foto": {"archivo": "barra", "w": 1180, "h": 913}, "imagen": "carta-barra", "precio": null},
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.", "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.", "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null},
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.", "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "tripledoble", "nombre": "La triple", "texto": "Triple carne, cheddar, cebolla morada, pepinillos y salsa.", "foto": {"archivo": "tripledoble", "w": 1180, "h": 1103}, "imagen": "carta-tripledoble", "precio": null},
    {"id": "repollo", "nombre": "Pollo y repollo", "texto": "Pollo frito con cebolla y repollo morado.", "foto": {"archivo": "repollo", "w": 1180, "h": 1115}, "imagen": "carta-repollo", "precio": null},
    {"id": "barroca", "nombre": "Panceta completa", "texto": "Carne, queso, panceta, tomate, cebolla y lechuga.", "foto": {"archivo": "barroca", "w": 1180, "h": 913}, "imagen": "carta-barroca", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "sesamo", "escala": 1, "pared": "#ffd152", "tinta": "#c9184a", "relieve": "#3f0617", "palabra": ["Sésamo", 3.858], "renglones": [["Sésamo", 3.858]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "barra", "escala": 1, "pared": "#c9184a", "tinta": "#fff0e4", "relieve": "#3f0617", "palabra": ["Dos carnes", 5.526], "renglones": [["Dos carnes", 5.526]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "morada2", "escala": 1, "pared": "#ff8c2e", "tinta": "#3f0617", "relieve": "#fff4ec", "palabra": ["Cebolla morada", 8.005], "renglones": [["Morada", 3.868]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "sesamo", "titulo": [["Sésamo", 3.858]], "frase": "Sésamo hasta en los dedos.", "fondo": "#c9184a", "tinta": "#fff0e4", "letra": "#fff0e4", "relieve": "#3f0617"},
    {"id": "panceta", "titulo": [["Panceta y", 4.936], ["cheddar", 4.211]], "frase": "La panceta asoma por los dos lados.", "fondo": "#ffd152", "tinta": "#c9184a", "letra": "#3f0617", "relieve": "#3f0617"},
    {"id": "fried", "titulo": [["Pollo", 2.656], ["frito", 2.446]], "frase": "Frito de verdad, con salsa de verdad.", "fondo": "#ff8c2e", "tinta": "#3f0617", "letra": "#3f0617", "relieve": "#fff4ec"}
  ]
};
