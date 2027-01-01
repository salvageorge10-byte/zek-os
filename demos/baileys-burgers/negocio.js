/* Bailey's Smash Burgers: todo lo que cambia seguido está acá.
   Precio en null muestra "Precio a confirmar". WhatsApp en null abre WhatsApp para elegir a quién mandarlo. */
window.NEGOCIO = {
  id: "baileys-burgers", nombre: "Bailey's Smash Burgers",
  muestra: true, // en false saca los carteles de "Muestra de ZEK.WEBS"
  whatsapp: "5492645058160", // con 549 adelante, sin espacios
  // entrega: en false esa opción no aparece. El texto de retiro se ve al elegirlo
  entrega: {envio: true, retiro: "Pasás por Mendoza antes de calle 5, Villa Krause."},
  // sacar: lo que se puede pedir sin. capas: lo que lleva, de arriba para abajo (con 2 o 3 al final, solo en la doble o la triple)
  carta: [
    {"id": "cebolla-crispy", "nombre": "Cebolla crispy", "texto": "Carne smash, cheddar y una montaña de cebolla crocante.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "cebolla"],
     "capas": [["pan", "Pan"], ["grillada", "Cebolla crocante"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["base", ""]], "foto": {"archivo": "cebolla-crispy", "w": 1180, "h": 1025}, "imagen": "carta-cebolla-crispy", "precio": null},
    {"id": "baileys", "nombre": "Bailey's", "texto": "Carne smash, panceta, huevo, cheddar y salsa barbacoa. Lleva el nombre de la casa.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "panceta", "huevo", "barbacoa"],
     "capas": [["pan", "Pan"], ["barbacoa", "Salsa barbacoa"], ["huevo", "Huevo"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["base", ""]],
     "nota": "Lleva el nombre de la casa.", "imagen": null, "precio": null},
    {"id": "lechuga-tomate", "nombre": "Lechuga y tomate", "texto": "Carne smash, cheddar, lechuga y tomate.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "lechuga", "tomate"],
     "capas": [["pan", "Pan"], ["tomate", "Tomate"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["lechuga", "Lechuga"], ["base", ""]], "foto": {"archivo": "lechuga-tomate", "w": 984, "h": 700}, "imagen": "carta-lechuga-tomate", "precio": null},
    {"id": "panceta", "nombre": "Panceta", "texto": "Carne smash, cheddar y panceta.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "panceta"],
     "capas": [["pan", "Pan"], ["panceta", "Panceta"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["base", ""]], "foto": {"archivo": "panceta", "w": 1120, "h": 756}, "imagen": "carta-panceta", "precio": null},
    {"id": "huevo", "nombre": "Huevo", "texto": "Carne smash, cheddar y huevo.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "huevo"],
     "capas": [["pan", "Pan"], ["huevo", "Huevo"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["base", ""]], "foto": {"archivo": "huevo", "w": 1056, "h": 712}, "imagen": "carta-huevo", "precio": null},
    {"id": "morrones", "nombre": "Morrones", "texto": "Carne smash, cheddar y morrones.",
     "formas": [{"nombre": "Simple", "precio": null}, {"nombre": "Doble", "precio": null}],
     "foto_es": "Simple",
     "sacar": ["cheddar", "morrones"],
     "capas": [["pan", "Pan"], ["morrones", "Morrones"], ["cheddar", "Cheddar"], ["smash", "Carne smash"], ["cheddar", "Más cheddar", 2], ["smash", "Otra carne smash", 2], ["base", ""]], "foto": {"archivo": "morrones", "w": 1012, "h": 748}, "imagen": "carta-morrones", "precio": null}
  ],
  // las del inicio. El número al lado de cada palabra es su ancho, para que llene la pantalla
  protagonistas: [
    {"id": "cebolla-crispy", "escala": 1, "pared": "#8c1116", "tinta": "#140405", "palabra": ["Crocante", 6.05], "renglones": [["Crispy", 4.187], ["cebolla", 5.043]], "sueltos": [{"i": "aro.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "panceta.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "cheddar.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "aro.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "tomate.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "aro.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "lechuga-tomate", "escala": 0.95, "pared": "#b3261c", "tinta": "#140405", "palabra": ["Lechuga y tomate", 11.315], "renglones": [["Tomate", 4.639], ["lechuga", 5.272]], "sueltos": [{"i": "tomate.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "lechuga.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "pepino.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "lechuga.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "cheddar.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "tomate.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]},
    {"id": "panceta", "escala": 0.95, "pared": "#560a0e", "tinta": "#140405", "palabra": ["Panceta", 5.27], "renglones": [["Panceta", 5.27], ["cheddar", 5.417]], "sueltos": [{"i": "panceta.svg", "celu": [10, 38, 66], "compu": [28, 42, 130], "gira": -34, "v": 1.3, "t": 6.0, "d": 0, "atras": false}, {"i": "cheddar.svg", "celu": [92, 44, 58], "compu": [72, 46, 112], "gira": 13, "v": 1.6, "t": 6.7, "d": 1, "atras": false}, {"i": "huevo.svg", "celu": [7, 52, 48], "compu": [21.5, 58, 98], "gira": -10, "v": 0.9, "t": 7.4, "d": 2, "atras": false}, {"i": "panceta.svg", "celu": [91, 31, 62], "compu": [78, 33, 112], "gira": -33, "v": 0.5, "t": 6.0, "d": 3, "atras": true}, {"i": "aro.svg", "celu": [93, 56, 44], "compu": [78, 60, 90], "gira": 14, "v": 1.2, "t": 6.7, "d": 4, "atras": false}, {"i": "cheddar.svg", "celu": [11, 29, 50], "compu": [22, 30, 96], "gira": -9, "v": 0.6, "t": 7.4, "d": 5, "atras": true}]}
  ],
  masPedidas: [
    {"id": "cebolla-crispy", "titulo": [["Cebolla", 5.043], ["crispy", 4.187]], "frase": "Hace ruido cuando la mordés.", "fondo": "#8c1116", "tinta": "#140405"},
    {"id": "lechuga-tomate", "titulo": [["Lechuga", 5.272], ["y tomate", 5.733]], "frase": "La clásica, pero con la carne bien aplastada.", "fondo": "#560a0e", "tinta": "#140405"}
  ],
  lugares: [
    {"nombre": "Villa Krause", "direccion": "Mendoza antes de calle 5, Villa Krause", "plano": "plano-baileys-vk", "alt": "Mapa de Villa Krause, San Juan", "comoLlegar": "https://www.google.com/maps/search/?api=1&query=Mendoza+y+Agust%C3%ADn+G%C3%B3mez%2C+Villa+Krause%2C+San+Juan"},
    {"nombre": "Trinidad", "direccion": "Lateral de Acceso Sur y Abraham Tapia, Trinidad", "plano": "plano-baileys-tr", "alt": "Mapa de Trinidad, San Juan", "comoLlegar": "https://www.google.com/maps/search/?api=1&query=Abraham+Tapia+y+Lateral+Acceso+Sur%2C+Trinidad%2C+San+Juan"}
  ]
};
