/* Berisso Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "berisso-burgers", nombre: "Berisso Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "El local te pasa la dirección por el chat."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "smashadita", "nombre": "Smashadita doble", "texto": "Doble smash con cheddar y panceta. Con papas. En la promo de diciembre salió $10.900 en efectivo.",
     "viene": "Doble",
     "sacar": ["cheddar", "panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar"], ["smash", "Otra carne smash"], ["base", ""], ["papas", "Y papas"]],
     "nota": "En la promo de diciembre salió $10.900 en efectivo.", "foto": {"archivo": "smashadita", "w": 1180, "h": 1007}, "imagen": "carta-smashadita", "precio": null},
    {"id": "reina-roja", "nombre": "Reina Roja", "texto": "Pan de queso, doble carne, aros de cebolla, panceta, ketchup, mostaza y cebollita.",
     "viene": "Doble",
     "sacar": ["aros de cebolla", "panceta", "ketchup", "mostaza", "cebollita"],
     "capas": [["gratinado", "Pan de queso"], ["tres", "Ketchup y mostaza"], ["aros", "Aros de cebolla"], ["panceta", "Panceta"], ["carne", "Medallón de carne"], ["carne", "Otro medallón"], ["cebolla", "Cebollita"], ["base", ""]], "foto": {"archivo": "reina-roja", "w": 1180, "h": 1052}, "imagen": "carta-reina-roja", "precio": null},
    {"id": "cheeseburger-doble", "nombre": "Cheeseburger doble", "texto": "Con papas. En la reapertura salió $7.500.",
     "viene": "Doble",
     "capas": [["pan", "Pan"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]],
     "nota": "En la reapertura salió $7.500.", "imagen": null, "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "smashadita", "escala": 1, "pared": "#f2b517", "tinta": "#0d0d0d", "palabra": ["Smashadita", 7.109], "renglones": [["Smash", 3.817], ["adita", 3.332]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "papa.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "estrella-negra.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "panceta.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "estrella-negra.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "reina-roja", "escala": 1, "pared": "#a3140f", "tinta": "#ffc93a", "palabra": ["Reina Roja", 6.399], "renglones": [["Reina", 3.292], ["Roja", 2.961]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "estrella.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "estrella.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "smashadita", "titulo": [["Smash", 3.817], ["adita", 3.332]], "frase": "Doble, con panceta y el cheddar cayéndose.", "foto": "pedida-smash", "alt": "Smashadita doble con panceta y cheddar", "tinta": "#f2b517", "w": 851, "h": 1176},
    {"id": "reina-roja", "titulo": [["Reina", 3.292], ["Roja", 2.961]], "frase": "La burger del mes. Tiene aros de cebolla adentro.", "fondo": "#a3140f", "tinta": "#ffc93a"}
  ],
  lugares: []
};
