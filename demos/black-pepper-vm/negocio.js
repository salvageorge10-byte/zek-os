/* Black Pepper: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "black-pepper-vm", nombre: "Black Pepper",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "doblecebolla", "nombre": "Cebolla caramelizada", "texto": "Doble carne, doble cheddar, cebolla caramelizada y tomate.", "foto": {"archivo": "doblecebolla", "w": 972, "h": 1180}, "imagen": "carta-doblecebolla", "precio": null},
    {"id": "barroca", "nombre": "Panceta completa", "texto": "Carne, queso, panceta, tomate, cebolla y lechuga.", "foto": {"archivo": "barroca", "w": 1180, "h": 913}, "imagen": "carta-barroca", "precio": null},
    {"id": "cebollada", "nombre": "Dos quesos", "texto": "Carne alta, dos quesos, panceta, tomate y pepino.", "foto": {"archivo": "cebollada", "w": 1180, "h": 991}, "imagen": "carta-cebollada", "precio": null},
    {"id": "morada2", "nombre": "Cebolla morada", "texto": "Carne, cheddar, tomate, cebolla morada y lechuga.", "foto": {"archivo": "morada2", "w": 1180, "h": 1111}, "imagen": "carta-morada2", "precio": null},
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.", "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "pretzel", "nombre": "Queso fundido", "texto": "Carne y queso bien fundido en pan dorado.", "foto": {"archivo": "pretzel", "w": 1180, "h": 935}, "imagen": "carta-pretzel", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.", "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null},
    {"id": "dobleched", "nombre": "Doble cheddar", "texto": "Doble carne, doble cheddar, cebolla y tomate en pan con semillas.", "foto": {"archivo": "dobleched", "w": 1180, "h": 849}, "imagen": "carta-dobleched", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "doblecebolla", "escala": 1, "pared": "#ff8c2e", "tinta": "#3f0617", "relieve": "#fff4ec", "palabra": ["Cebolla caramelizada", 11.45], "renglones": [["Cebolla", 3.999]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "tomate.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "tomate.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "barroca", "escala": 1, "pared": "#ffd152", "tinta": "#c9184a", "relieve": "#3f0617", "palabra": ["Panceta completa", 9.562], "renglones": [["Panceta", 4.327]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "panceta.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cebollada", "escala": 1, "pared": "#c9184a", "tinta": "#fff0e4", "relieve": "#3f0617", "palabra": ["Dos quesos", 5.942], "renglones": [["Dos quesos", 5.942]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "doblecebolla", "titulo": [["Cebolla", 3.999], ["caramelizada", 7.2]], "frase": "La cebolla tarda. Por eso sale así.", "fondo": "#ffd152", "tinta": "#c9184a", "letra": "#3f0617", "relieve": "#3f0617"},
    {"id": "morada2", "titulo": [["Cebolla", 3.999], ["morada", 4.164]], "frase": "La cebolla morada se luce.", "fondo": "#ff8c2e", "tinta": "#3f0617", "letra": "#3f0617", "relieve": "#fff4ec"},
    {"id": "sesamo", "titulo": [["Sésamo", 4.15]], "frase": "Sésamo hasta en los dedos.", "fondo": "#c9184a", "tinta": "#fff0e4", "letra": "#fff0e4", "relieve": "#3f0617"}
  ]
};
