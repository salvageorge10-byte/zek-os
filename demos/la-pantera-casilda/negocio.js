/* La Pantera: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "la-pantera-casilda", nombre: "La Pantera",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493464518466", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "bigsauce", "nombre": "Doble con salsa", "texto": "Doble carne, cheddar, pepinillos, tomate, cebolla, lechuga y salsa.", "foto": {"archivo": "bigsauce", "w": 1180, "h": 964}, "imagen": "carta-bigsauce", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.", "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "bbqalta", "nombre": "Glaseada", "texto": "Carne glaseada, tomate, cebolla morada, pepino, lechuga y mayonesa.", "foto": {"archivo": "bbqalta", "w": 1180, "h": 1020}, "imagen": "carta-bbqalta", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.", "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null},
    {"id": "torre", "nombre": "La torre", "texto": "Doble carne, cheddar, panceta, aros de cebolla y lechuga.", "foto": {"archivo": "torre", "w": 1180, "h": 1081}, "imagen": "carta-torre", "precio": null},
    {"id": "semillas", "nombre": "Doble con semillas", "texto": "Doble carne, cheddar, cebolla y pepinillos en pan con semillas.", "foto": {"archivo": "semillas", "w": 1180, "h": 937}, "imagen": "carta-semillas", "precio": null},
    {"id": "repollo", "nombre": "Pollo y repollo", "texto": "Pollo frito con cebolla y repollo morado.", "foto": {"archivo": "repollo", "w": 1180, "h": 1115}, "imagen": "carta-repollo", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.", "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "bigsauce", "escala": 1, "pared": "#ffb01f", "tinta": "#2b59c3", "relieve": "#14224f", "palabra": ["Doble con salsa", 7.039], "renglones": [["Salsa", 2.577]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "tomate.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "tomate.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cebollada", "escala": 1, "pared": "#2b59c3", "tinta": "#fff3d6", "relieve": "#14224f", "palabra": ["Dos quesos", 5.237], "renglones": [["Dos quesos", 5.237]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "bbqalta", "escala": 1, "pared": "#d23017", "tinta": "#fff3d6", "relieve": "#14224f", "palabra": ["Glaseada", 4.288], "renglones": [["Glaseada", 4.288]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "bigsauce", "titulo": [["Doble", 2.615], ["con salsa", 4.292]], "frase": "La salsa se escapa por el costado, y está bien.", "fondo": "#2b59c3", "tinta": "#fff3d6", "letra": "#fff3d6", "relieve": "#14224f"},
    {"id": "crispy", "titulo": [["Pollo", 2.253], ["crispy", 2.972]], "frase": "Se escucha cuando la mordés.", "fondo": "#ffb01f", "tinta": "#2b59c3", "letra": "#14224f", "relieve": "#14224f"},
    {"id": "torre", "titulo": [["La", 1.203], ["torre", 2.577]], "frase": "Abrí grande.", "fondo": "#d23017", "tinta": "#fff3d6", "letra": "#fff3d6", "relieve": "#14224f"}
  ]
};
