/* BF Burguer: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "bf-burguer", nombre: "BF Burguer",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491128998510", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.", "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "repollo", "nombre": "Pollo y repollo", "texto": "Pollo frito con cebolla y repollo morado.", "foto": {"archivo": "repollo", "w": 1180, "h": 1115}, "imagen": "carta-repollo", "precio": null},
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, cheddar, panceta crocante, pepinillos y salsa.", "foto": {"archivo": "panceta", "w": 1180, "h": 1021}, "imagen": "carta-panceta", "precio": null},
    {"id": "barra", "nombre": "Dos carnes", "texto": "Doble carne, cheddar, tomate y pepinillos.", "foto": {"archivo": "barra", "w": 1180, "h": 913}, "imagen": "carta-barra", "precio": null},
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.", "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.", "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "bbqalta", "nombre": "Glaseada", "texto": "Carne glaseada, tomate, cebolla morada, pepino, lechuga y mayonesa.", "foto": {"archivo": "bbqalta", "w": 1180, "h": 1020}, "imagen": "carta-bbqalta", "precio": null},
    {"id": "pretzel", "nombre": "Queso fundido", "texto": "Carne y queso bien fundido en pan dorado.", "foto": {"archivo": "pretzel", "w": 1180, "h": 935}, "imagen": "carta-pretzel", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "morada2", "escala": 1, "pared": "#b3272d", "tinta": "#fff0e3", "relieve": "#4a1013", "palabra": ["Cebolla morada", 10.593], "renglones": [["Morada", 5.113]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "repollo", "escala": 1, "pared": "#ffc65a", "tinta": "#b3272d", "relieve": "#4a1013", "palabra": ["Pollo y repollo", 9.849], "renglones": [["Crujiente", 6.322]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "papa.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "panceta", "escala": 1, "pared": "#f47a5c", "tinta": "#4a1013", "relieve": "#fff4eb", "palabra": ["Panceta y cheddar", 12.513], "renglones": [["Bacon", 4.21]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "panceta.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "morada2", "titulo": [["Cebolla", 4.966], ["morada", 5.274]], "frase": "La cebolla morada se luce.", "fondo": "#ffc65a", "tinta": "#b3272d", "letra": "#4a1013", "relieve": "#4a1013"},
    {"id": "barra", "titulo": [["Dos", 2.439], ["carnes", 4.46]], "frase": "Simple, por dos.", "fondo": "#b3272d", "tinta": "#fff0e3", "letra": "#fff0e3", "relieve": "#4a1013"},
    {"id": "sesamo", "titulo": [["Sésamo", 5.189]], "frase": "Sésamo hasta en los dedos.", "fondo": "#f47a5c", "tinta": "#4a1013", "letra": "#4a1013", "relieve": "#fff4eb"}
  ]
};
