/* Milo Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "milo-burger", nombre: "Milo Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Rivadavia 1004, Simoca, Tucumán."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "doble", "nombre": "Doble con cheddar", "texto": "Medallón con cheddar bien derretido. Sale simple o doble.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Doble",
     "capas": [["pan", "Pan"], ["cheddar", "Cheddar bien derretido"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "doble", "w": 1180, "h": 734}, "imagen": "carta-doble", "precio": null},
    {"id": "boniatos", "nombre": "Boniatos fritos", "texto": "Bastones de boniato crocantes, con salsa para mojar.", "imagen": "carta-boniatos-foto", "entera": true, "foto": {"archivo": "boniatos", "w": 1152, "h": 1144}, "precio": null},
    {"id": "milo-kids", "nombre": "Milo Kids", "texto": "La cajita naranja para los más chicos.", "imagen": null, "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "doble", "escala": 1, "pared": "#f76b1c", "tinta": "#fff4e0", "palabra": ["Doble Milo", 8.198], "renglones": [["Doble", 4.469], ["Milo", 3.569]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "papa.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "aro.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "papa.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "pepino.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "doble", "titulo": [["Doble", 4.469], ["Milo", 3.569]], "frase": "Doble carne, doble cheddar y a otra cosa.", "fondo": "#f76b1c", "tinta": "#fff4e0"},
    {"id": "boniatos", "titulo": [["Boniatos", 7.262], ["fritos", 5.278]], "frase": "Más dulces que la papa, igual de crocantes.", "foto": "pedida-boniatos", "alt": "Bandeja de boniatos fritos con salsa, sobre papel de Milo Burger", "tinta": "#fff4e0", "w": 990, "h": 1440}
  ],
  lugares: []
};
