/* Porta: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "porta-burger", nombre: "Porta",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  carta: [
    {"id": "badbo", "nombre": "Badbo", "texto": "Smash con cheddar, cebolla salteada, pepinillo y salsa Porta en pan de papa.", "foto": {"archivo": "badbo", "w": 1180, "h": 854}, "imagen": "carta-badbo", "precio": null},
    {"id": "jackson", "nombre": "Combo Jackson", "texto": "Qué trae y cuánto sale, a confirmar.", "imagen": null, "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "badbo", "escala": 1, "pared": "#b557f2", "tinta": "#0c0810", "palabra": ["Badbo", 3.448], "renglones": [["Badbo", 3.448]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "spray.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "destello.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "destello.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "badbo", "titulo": [["Badbo", 3.448]], "frase": "Pan de papa, salsa Porta y nada de verso.", "fondo": "#b557f2", "tinta": "#0c0810"}
  ],
  lugares: []
};
