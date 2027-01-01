/* Perez Burger: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "perez-burger", nombre: "Perez Burger",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: null, // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Calle 470 y esquina 6, City Bell."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "doble-cheese", "nombre": "Doble Cheese", "texto": "Doble medallón, cuatro fetas de cheddar y panceta. Con papas.",
     "viene": "Doble",
     "sacar": ["panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["base", ""], ["papas", "Y papas"]], "precio": 13499, "foto": {"archivo": "doble-cheese", "w": 1030, "h": 861}, "imagen": "carta-doble-cheese"},
    {"id": "triple-encebollada", "nombre": "Triple Encebollada", "texto": "Tres medallones, cheddar, panceta ahumada, huevo, cebolla caramelizada y barbacoa. Con papas.",
     "viene": "Triple",
     "sacar": ["cheddar", "panceta", "huevo", "cebolla", "barbacoa"],
     "capas": [["pan", "Pan"], ["barbacoa", "Barbacoa"], ["grillada", "Cebolla caramelizada"], ["huevo", "Huevo"], ["panceta", "Panceta ahumada"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["base", ""], ["papas", "Y papas"]], "precio": 17499, "foto": {"archivo": "triple-encebollada", "w": 1053, "h": 900}, "imagen": "carta-triple-encebollada"},
    {"id": "lechuga-tomate", "nombre": "Con lechuga y tomate", "texto": "Cheddar, lechuga, tomate y panceta.",
     "viene": "Simple",
     "sacar": ["cheddar", "lechuga", "tomate", "panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "lechuga-tomate", "w": 1159, "h": 889}, "imagen": "carta-lechuga-tomate", "precio": null},
    {"id": "triple-cheese", "nombre": "Triple Cheese", "texto": "Tres medallones, cheddar y panceta. Con papas.",
     "viene": "Triple",
     "sacar": ["cheddar", "panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["cheddar", "Más cheddar"], ["carne", "Otro medallón"], ["cheddar", "Y más cheddar"], ["carne", "Y otro medallón"], ["base", ""], ["papas", "Y papas"]], "precio": 14999, "imagen": null},
    {"id": "cheese-bacon", "nombre": "Cheese Bacon", "texto": "Cheddar y panceta. Con papas.",
     "viene": "Simple",
     "sacar": ["cheddar", "panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["carne", "Medallón de carne"], ["base", ""], ["papas", "Y papas"]], "precio": 12999, "imagen": null},
    {"id": "gaseosa", "nombre": "Gaseosa 500 ml", "texto": "Para bajar la triple.", "precio": 2500, "imagen": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "doble-cheese", "escala": 1, "pared": "#1c2a78", "tinta": "#fff", "palabra": ["Doble Cheese", 8.452], "renglones": [["Doble", 3.777], ["Cheese", 4.415]], "sueltos": [{"i": "cheddar.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "estrella.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "panceta.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "estrella.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "estrella-roja.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "estrella-roja.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "triple-encebollada", "escala": 1, "pared": "#d0021b", "tinta": "#fff", "palabra": ["Encebollada", 8.419], "renglones": [["Triple", 4.144], ["cebolla", 5.154]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "estrella.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "estrella.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "estrella-azul.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "estrella-azul.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "lechuga-tomate", "escala": 0.95, "pared": "#f3ead9", "tinta": "#d0021b", "palabra": ["Bien fresca", 7.537], "renglones": [["Bien", 2.89], ["fresca", 4.387]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "estrella-azul.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "estrella-roja.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "estrella-azul.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "doble-cheese", "titulo": [["Doble", 3.777], ["Cheese", 4.415]], "frase": "Cuatro fetas de cheddar. Sí, cuatro.", "fondo": "#090706", "foto": "pedida-doble", "alt": "Dos hamburguesas dobles con cheddar, una arriba de la otra", "w": 864, "h": 1536},
    {"id": "lechuga-tomate", "titulo": [["Bien", 2.89], ["fresca", 4.387]], "frase": "Lechuga, tomate, cheddar y panceta.", "fondo": "#090706", "foto": "pedida-fresca", "alt": "Hamburguesa con lechuga, tomate, cheddar y panceta", "w": 941, "h": 1672}
  ],
  lugares: []
};
