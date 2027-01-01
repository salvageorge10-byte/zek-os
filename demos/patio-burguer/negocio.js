/* Patio Burguer: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "patio-burguer", nombre: "Patio Burguer",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493364404677", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "sesamo", "nombre": "Sésamo", "texto": "Carne, tomate, pepino y lechuga en pan con mucho sésamo.", "foto": {"archivo": "sesamo", "w": 1180, "h": 1082}, "imagen": "carta-sesamo", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.", "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "semillas", "nombre": "Doble con semillas", "texto": "Doble carne, cheddar, cebolla y pepinillos en pan con semillas.", "foto": {"archivo": "semillas", "w": 1180, "h": 937}, "imagen": "carta-semillas", "precio": null},
    {"id": "barra", "nombre": "Dos carnes", "texto": "Doble carne, cheddar, tomate y pepinillos.", "foto": {"archivo": "barra", "w": 1180, "h": 913}, "imagen": "carta-barra", "precio": null},
    {"id": "coleslaw", "nombre": "Pollo y coleslaw", "texto": "Pollo frito, pepinillos, ensalada coleslaw y salsa.", "foto": {"archivo": "coleslaw", "w": 1180, "h": 906}, "imagen": "carta-coleslaw", "precio": null},
    {"id": "crispy", "nombre": "Pollo crispy", "texto": "Pollo crocante, tomate, lechuga y mayonesa.", "foto": {"archivo": "crispy", "w": 979, "h": 1149}, "imagen": "carta-crispy", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "sesamo", "escala": 1, "pared": "#7cf2c0", "tinta": "#0d2a20", "palabra": ["Sésamo", 2.741], "renglones": [["Sésamo", 2.741]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "pepino.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "rustica", "escala": 1, "pared": "#1d2a2f", "tinta": "#7cf2c0", "palabra": ["La rústica", 3.981], "renglones": [["Rústica", 2.864]], "sueltos": [{"i": "lechuga.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "semillas", "escala": 1, "pared": "#ffdd57", "tinta": "#12181b", "palabra": ["Doble con semillas", 7.066], "renglones": [["Semillas", 3.048]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "sesamo", "titulo": [["Sésamo", 2.741]], "frase": "Sésamo hasta en los dedos.", "fondo": "#1d2a2f", "tinta": "#7cf2c0"},
    {"id": "barra", "titulo": [["Dos carnes", 4.152]], "frase": "Simple, por dos.", "fondo": "#7cf2c0", "tinta": "#0d2a20"},
    {"id": "coleslaw", "titulo": [["Pollo y", 2.674], ["coleslaw", 3.388]], "frase": "Crocante abajo, fresco arriba.", "fondo": "#ffdd57", "tinta": "#12181b"}
  ],
  lugares: []
};
