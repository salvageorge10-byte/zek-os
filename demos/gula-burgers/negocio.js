/* Gula Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "gula-burgers", nombre: "Gula Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5491124881274", // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Av. Caseros 1354, Bernal."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "panceta", "nombre": "Panceta y cheddar", "texto": "Carne, panceta y cheddar chorreado, en pan con queso gratinado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["panceta", "cheddar"],
     "capas": [["gratinado", "Pan con queso gratinado"], ["panceta", "Panceta"], ["cheddar", "Cheddar chorreado"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "panceta", "w": 1180, "h": 973}, "imagen": "carta-panceta", "precio": null},
    {"id": "cebolla", "nombre": "Cebolla y cheddar", "texto": "Carne, cheddar, cebolla y ketchup, en pan con queso gratinado.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "cebolla", "ketchup"],
     "capas": [["gratinado", "Pan con queso gratinado"], ["ketchup", "Ketchup"], ["cebolla", "Cebolla"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar", 2], ["carne", "Otro medallón", 2], ["base", ""]], "foto": {"archivo": "cebolla", "w": 1180, "h": 1143}, "imagen": "carta-cebolla", "precio": null},
    {"id": "navidad", "nombre": "Burger de Navidad", "texto": "Con vitel toné. Edición limitada de las fiestas.", "foto": {"archivo": "navidad", "w": 1180, "h": 800}, "imagen": "carta-navidad", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "panceta", "escala": 1, "pared": "#e39a1c", "tinta": "#1a0f07", "palabra": ["Panceta", 3.262], "renglones": [["Panceta", 3.262]], "sueltos": [{"i": "panceta-n.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar-n.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa-n.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "panceta-n.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar-n.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa-n.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "cebolla", "escala": 1, "pared": "#1d1410", "tinta": "#e8a22b", "palabra": ["Cebolla", 3.171], "renglones": [["Cebolla", 3.171]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "tomate.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "papa.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "navidad", "escala": 0.95, "pared": "#8a1216", "tinta": "#f6c25a", "palabra": ["Navidad", 3.191], "renglones": [["Navidad", 3.191]], "sueltos": [{"i": "papa.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "aro.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "papa.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "panceta", "titulo": [["Panceta", 3.262], ["y cheddar", 4.054]], "frase": "El pan sale con queso gratinado encima.", "fondo": "#e39a1c", "tinta": "#1a0f07"},
    {"id": "navidad", "titulo": [["De", 0.945], ["Navidad", 3.191]], "frase": "Vitel toné adentro de una hamburguesa. Pasa una vez al año.", "fondo": "#8a1216", "tinta": "#f6c25a"}
  ],
  lugares: []
};
