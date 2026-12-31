/* Mc Gurú: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "mc-guru", nombre: "Mc Gurú",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492346302222", // con 549 adelante, sin espacios
  carta: [
    {"id": "california", "nombre": "California", "texto": "Carne, queso, pepinillos, cebolla y lechuga.", "foto": {"archivo": "california", "w": 1180, "h": 878}, "imagen": "carta-california", "precio": null},
    {"id": "completa", "nombre": "Completa", "texto": "Carne, queso, jamón, huevo, tomate y lechuga. La clásica.", "imagen": "carta-completa", "entera": true, "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "california", "escala": 1, "pared": "#0a7a1f", "tinta": "#fff", "palabra": ["California", 5.917], "renglones": [["California", 5.917]], "sueltos": [{"i": "pepino.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "lechuga.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "pepino.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "california", "titulo": [["Cali", 2.38], ["fornia", 3.577]], "frase": "Pepinillos y cebolla para tirar al techo.", "fondo": "#0a7a1f", "tinta": "#fff"}
  ],
  lugares: []
};
