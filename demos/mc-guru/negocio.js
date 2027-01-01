/* Mc Gurú: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "mc-guru", nombre: "Mc Gurú",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492346302222", // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: false, retiro: "Pasás por 9 de Julio 46, Chivilcoy."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "california", "nombre": "California", "texto": "Carne, queso, pepinillos, cebolla y lechuga.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "pepinillos", "cebolla", "lechuga"],
     "capas": [["pan", "Pan"], ["cebolla", "Cebolla"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["pepinos", "Pepinillos"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "california", "w": 1180, "h": 878}, "imagen": "carta-california", "precio": null},
    {"id": "completa", "nombre": "Completa", "texto": "Carne, queso, jamón, huevo, tomate y lechuga. La clásica.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["queso", "jamón", "huevo", "tomate", "lechuga"],
     "capas": [["pan", "Pan"], ["huevo", "Huevo"], ["jamon", "Jamón"], ["tomate", "Tomate"], ["queso", "Queso"], ["carne", "Medallón de carne"], ["queso", "Más queso", 2], ["carne", "Otro medallón", 2], ["lechuga", "Lechuga"], ["base", ""]],
     "nota": "La clásica.", "imagen": "carta-completa", "entera": true, "precio": null}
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
