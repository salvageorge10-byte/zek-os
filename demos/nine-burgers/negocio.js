/* Nine Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "nine-burgers", nombre: "Nine Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5493513122360", // con 549 adelante, sin espacios
  // fotos ilustrativas: el local pone las suyas, con sus nombres y precios
  carta: [
    {"id": "bbq", "nombre": "Barbacoa", "texto": "Doble carne, cheddar, salsa barbacoa, cebolla y lechuga.", "foto": {"archivo": "bbq", "w": 1180, "h": 984}, "imagen": "carta-bbq", "precio": null},
    {"id": "huerta", "nombre": "La clásica", "texto": "Carne, queso, tomate, lechuga, cebolla y mayonesa.", "foto": {"archivo": "huerta", "w": 1180, "h": 883}, "imagen": "carta-huerta", "precio": null},
    {"id": "barra", "nombre": "Dos carnes", "texto": "Doble carne, cheddar, tomate y pepinillos.", "foto": {"archivo": "barra", "w": 1180, "h": 913}, "imagen": "carta-barra", "precio": null},
    {"id": "smash", "nombre": "Smash doble", "texto": "Dos carnes aplastadas, cheddar, pepinillos y salsa.", "foto": {"archivo": "smash", "w": 1180, "h": 867}, "imagen": "carta-smash", "precio": null},
    {"id": "pretzel", "nombre": "Queso fundido", "texto": "Carne y queso bien fundido en pan dorado.", "foto": {"archivo": "pretzel", "w": 1180, "h": 935}, "imagen": "carta-pretzel", "precio": null},
    {"id": "rustica", "nombre": "La rústica", "texto": "Pan colorado, carne, salsa y hojas verdes.", "foto": {"archivo": "rustica", "w": 1180, "h": 951}, "imagen": "carta-rustica", "precio": null},
    {"id": "fried", "nombre": "Pollo frito", "texto": "Pollo frito, cebolla morada y salsa.", "foto": {"archivo": "fried", "w": 1180, "h": 915}, "imagen": "carta-fried", "precio": null},
    {"id": "barroca", "nombre": "Panceta completa", "texto": "Carne, queso, panceta, tomate, cebolla y lechuga.", "foto": {"archivo": "barroca", "w": 1180, "h": 913}, "imagen": "carta-barroca", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "bbq", "escala": 1, "pared": "#2f6f66", "tinta": "#fff2de", "relieve": "#2e1a12", "palabra": ["Barbacoa", 5.626], "renglones": [["Barbacoa", 5.626]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "cheddar.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "lechuga.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "huerta", "escala": 1, "pared": "#f6b84a", "tinta": "#2f6f66", "relieve": "#2e1a12", "palabra": ["La clásica", 6.034], "renglones": [["Clásica", 4.471]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "lechuga.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "barra", "escala": 1, "pared": "#bc4b27", "tinta": "#fff2de", "relieve": "#2e1a12", "palabra": ["Dos carnes", 6.384], "renglones": [["Dos carnes", 6.384]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "tomate.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "pepino.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "bbq", "titulo": [["Barbacoa", 5.626]], "frase": "La barbacoa baja sola. Vas a necesitar servilletas.", "fondo": "#f6b84a", "tinta": "#2f6f66", "letra": "#2e1a12", "relieve": "#2e1a12"},
    {"id": "smash", "titulo": [["Smash", 3.826], ["doble", 3.244]], "frase": "Borde crocante, centro jugoso.", "fondo": "#2f6f66", "tinta": "#fff2de", "letra": "#fff2de", "relieve": "#2e1a12"},
    {"id": "pretzel", "titulo": [["Queso", 3.713], ["fundido", 4.281]], "frase": "El queso llega antes que el pan.", "fondo": "#bc4b27", "tinta": "#fff2de", "letra": "#fff2de", "relieve": "#2e1a12"}
  ]
};
