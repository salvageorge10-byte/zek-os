/* ==========================================================================
   MAESTROS · Datos del negocio y la carta
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar precios, productos,
   sucursales o el número de WhatsApp. También se puede editar desde
   admin.html, que descarga este mismo archivo ya actualizado.

   - Los precios van en pesos, sin puntos: 11500 (no "11.500").
   - "disponible: false" oculta el producto sin borrarlo.
   - Los WhatsApp van con código de país, sin + ni espacios: 5492213181214.
   ========================================================================== */

window.MAESTROS = {
  negocio: {
    nombre: "Maestros",
    bajada: "Pizzas y empanadas",
    razon: "Cooperativa de trabajo Maestros Gastronómicos",
    instagram: "maestros.pizzeria",
    linktree: "https://linktr.ee/MaestrosPizzeria",
    whatsapp: "5492213181214",
    whatsappVisible: "221 318-1214",
    envio: "El costo de envío se coordina por WhatsApp según la zona."
  },

  sucursales: [
    {
      id: "tolosa",
      nombre: "Tolosa",
      direccion: "Calle 531 y 120",
      localidad: "Tolosa, La Plata",
      mapa: "Calle 531 y 120, Tolosa, La Plata, Buenos Aires, Argentina",
      whatsapp: "5492213181214",
      /* Horarios por día: ["apertura", "cierre"] o null si está cerrado.
         Si la sucursal no tiene horarios cargados, poner horarios: null.
         ⚠ Tomados de guías online (Broccolino, PedidosYa): confirmar con Maestros. */
      horarios: { lun: null, mar: ["19:00", "23:00"], mie: ["19:00", "23:00"], jue: ["19:00", "23:00"], vie: ["19:00", "23:00"], sab: ["19:00", "23:00"], dom: ["19:00", "23:00"] }
    },
    {
      id: "gonnet",
      nombre: "Gonnet",
      direccion: "Calle 25 e/ 506 y 507",
      localidad: "Manuel B. Gonnet, La Plata",
      mapa: "Calle 25 506, Manuel B. Gonnet, La Plata, Buenos Aires, Argentina",
      whatsapp: "5492213181214",
      horarios: null // ⚠ Sin datos: cargar cuando Maestros confirme el horario de Gonnet.
    }
  ],

  /* Fotos (en maestros/img/). Son fotos reales de Unsplash, de uso libre.
     Para usar fotos propias de Maestros, reemplazar el archivo con el mismo
     nombre o cambiar la ruta acá. */
  fotos: {
    hero: "img/hero.webp",
    viandas: "img/viandas.webp",
    catering: "img/catering.webp",
    promoMozzarella: "img/promo-mozzarella.webp",
    promoCombo: "img/promo-combo.webp"
  },

  /* Empanadas: se cobran por unidad y, cada 12 (surtidas), a precio de docena. */
  empanadas: {
    precioUnidad: 1900,
    precioDocena: 20400,
    sabores: [
      { id: "emp-carne-suave", foto: "img/empanadas/emp-carne-suave.webp", nombre: "Carne suave", descripcion: "Carne picada, cebolla y huevo. La de siempre.", disponible: true },
      { id: "emp-cuchillo", foto: "img/empanadas/emp-cuchillo.webp", nombre: "Carne cortada a cuchillo", descripcion: "Carne en cubos, jugosa y bien condimentada.", disponible: true },
      { id: "emp-bondiola", foto: "img/empanadas/emp-bondiola.webp", nombre: "Bondiola", descripcion: "Bondiola desmenuzada, tierna y sabrosa.", disponible: true },
      { id: "emp-pollo", foto: "img/empanadas/emp-pollo.webp", nombre: "Pollo", descripcion: "Pollo, cebolla y morrón.", disponible: true },
      { id: "emp-jyq", foto: "img/empanadas/emp-jyq.webp", nombre: "Jamón y queso", descripcion: "Jamón cocido y mozzarella.", disponible: true },
      { id: "emp-roquefort", foto: "img/empanadas/emp-roquefort.webp", nombre: "Roquefort", descripcion: "Roquefort y mozzarella.", disponible: true },
      { id: "emp-calabaza", foto: "img/empanadas/emp-calabaza.webp", nombre: "Calabaza, roquefort y nuez", descripcion: "Dulce, salada y crocante.", disponible: true }
    ]
  },

  /* Fatay y fatacho: precio por unidad. */
  otros: [
    { id: "fatay", foto: "img/empanadas/fatay.webp", nombre: "Fatay", descripcion: "Masa abierta con carne especiada al estilo árabe.", precio: 1400, disponible: true },
    { id: "fatacho", foto: "img/empanadas/fatacho.webp", nombre: "Fatacho", descripcion: "El fatay en versión grande, para compartir.", precio: 6500, disponible: true }
  ],

  /* Promos del carrusel.
     tema: rojo · mostaza · tiza · vino · madera
     accion: "agregar" (suma al pedido con su precio) · "empanadas" · "catering" · "whatsapp"
     precio: null = usa el precio de la docena de empanadas.
     ⚠ Las marcadas "ejemplo" tienen precio inventado: confirmar con Maestros. */
  promos: [
    { id: "promo-docena", tema: "rojo", kicker: "La más pedida", numero: "12", titulo: "Docena surtida", detalle: "Mezclá los sabores que quieras.", precio: null, accion: "empanadas", boton: "Armar mi docena", disponible: true },
    { id: "promo-2-mozza", tema: "mostaza", kicker: "Para compartir", numero: "2", titulo: "Mozzarellas grandes", detalle: "Dos pizzas de mozzarella con aceitunas.", precio: 21000, accion: "agregar", boton: "Sumar promo", ejemplo: true, disponible: true },
    { id: "promo-pizza-media", tema: "tiza", kicker: "Combo Maestro", numero: "1+6", titulo: "Pizza y media docena", detalle: "Una pizza clásica y 6 empanadas. Los gustos los aclarás en el pedido.", precio: 21500, accion: "agregar", boton: "Sumar combo", ejemplo: true, disponible: true },
    { id: "promo-cumple", tema: "vino", kicker: "Festejá con Maestros", numero: "20%", titulo: "En tu cumpleaños", detalle: "Presentando tu DNI. Consultá condiciones.", precio: 0, accion: "whatsapp", boton: "Consultar", disponible: true },
  ],

  /* Reseñas. ⚠ Son DE MUESTRA: reemplazarlas por reseñas reales (Google o
     Instagram) y poner ejemplo: false. Mientras sea true, la web lo avisa. */
  resenas: {
    ejemplo: true,
    nota: 4.8,
    cantidad: 0,          // cantidad de reseñas en Google; 0 = no se muestra
    fuente: "Google",
    items: [
      { nombre: "Lucía M.", texto: "La Maestro es otra cosa. La bondiola serrana con el morrón, impecable. Llegó caliente y antes de lo que nos dijeron.", estrellas: 5, pedido: "Pizza Maestro", sucursal: "Gonnet" },
      { nombre: "Martín R.", texto: "Pedimos tres docenas para el cumple de mi viejo y no sobró ni una. La de cortada a cuchillo, de lo mejor de La Plata.", estrellas: 5, pedido: "Empanadas", sucursal: "Tolosa" },
      { nombre: "Agus P.", texto: "Las viandas para la oficina nos resolvieron la semana. Comida casera, porciones buenas y siempre puntuales.", estrellas: 5, pedido: "Viandas", sucursal: "Tolosa" },
      { nombre: "Caro S.", texto: "La de calabaza, roquefort y nuez es adictiva. Y se nota que es una cooperativa: atención de gente que quiere lo que hace.", estrellas: 5, pedido: "Empanadas", sucursal: "Gonnet" },
      { nombre: "Nico F.", texto: "Fugazzeta roquefort bien cargada, masa finita y crocante. Pedir por WhatsApp desde la web es rapidísimo.", estrellas: 5, pedido: "Fugazzeta roquefort", sucursal: "Gonnet" },
      { nombre: "Vale T.", texto: "Hicimos el catering de fin de año con ellos: pizza party para 40 y todo salió perfecto. Ya los volvimos a llamar.", estrellas: 5, pedido: "Catering", sucursal: "Tolosa" }
    ]
  },

  /* Pizzas. Todas llevan salsa de tomate y mozzarella.
     etiquetas posibles: clasica · veggie · roquefort · casa
     foto: ruta de la foto de esa pizza. Sin foto se dibuja una ilustración
     con los ingredientes del gusto. */
  pizzas: [
    { id: "pz-mozzarella", foto: "img/pizzas/pz-mozzarella.webp", nombre: "Mozzarella", ingredientes: "Salsa de tomate, mozzarella y aceitunas", precio: 11500, etiquetas: ["clasica", "veggie"], disponible: true },
    { id: "pz-mozz-jamon", foto: "img/pizzas/pz-mozz-jamon.webp", nombre: "Mozzarella jamón", ingredientes: "Salsa de tomate, mozzarella, jamón y aceitunas", precio: 13000, etiquetas: ["clasica"], disponible: true },
    { id: "pz-napolitana", foto: "img/pizzas/pz-napolitana.webp", nombre: "Napolitana", ingredientes: "Salsa de tomate, mozzarella, tomate, morrón y aceitunas", precio: 13000, etiquetas: ["clasica", "veggie"], disponible: true },
    { id: "pz-especial", foto: "img/pizzas/pz-especial.webp", nombre: "Especial", ingredientes: "Salsa de tomate, mozzarella, jamón, morrón y aceitunas", precio: 14000, etiquetas: ["clasica"], disponible: true },
    { id: "pz-calabresa", foto: "img/pizzas/pz-calabresa.webp", nombre: "Calabresa", ingredientes: "Salsa de tomate, mozzarella y salame tipo tandilero", precio: 14000, etiquetas: ["clasica"], disponible: true },
    { id: "pz-primavera", foto: "img/pizzas/pz-primavera.webp", nombre: "Primavera", ingredientes: "Salsa de tomate, mozzarella, tomate, huevo, morrón y aceitunas", precio: 14500, etiquetas: ["veggie"], disponible: true },
    { id: "pz-maestro", foto: "img/pizzas/pz-maestro.webp", nombre: "Maestro", ingredientes: "Salsa de tomate, mozzarella, bondiola serrana, morrón y aceitunas", precio: 16500, etiquetas: ["casa"], disponible: true },
    { id: "pz-palmitos", foto: "img/pizzas/pz-palmitos.webp", nombre: "Palmitos", ingredientes: "Salsa de tomate, mozzarella, palmitos, morrón, jamón y aceitunas", precio: 16000, etiquetas: ["casa"], disponible: true },
    { id: "pz-caribena", foto: "img/pizzas/pz-caribena.webp", nombre: "Caribeña", ingredientes: "Salsa de tomate, mozzarella, ananá, azúcar negra y aceitunas", precio: 14500, etiquetas: ["veggie", "casa"], disponible: true },
    { id: "pz-roquefort", foto: "img/pizzas/pz-roquefort.webp", nombre: "Roquefort", ingredientes: "Salsa de tomate, mozzarella, roquefort y aceitunas", precio: 15000, etiquetas: ["veggie", "roquefort"], disponible: true },
    { id: "pz-fugazzeta", foto: "img/pizzas/pz-fugazzeta.webp", nombre: "Fugazzeta", ingredientes: "Salsa de tomate, mozzarella, cebolla y aceitunas", precio: 13000, etiquetas: ["clasica", "veggie"], disponible: true },
    { id: "pz-panceta", foto: "img/pizzas/pz-panceta.webp", nombre: "Panceta", ingredientes: "Salsa de tomate, mozzarella, panceta, morrón y aceitunas", precio: 15000, etiquetas: [], disponible: true },
    { id: "pz-fuga-roque", foto: "img/pizzas/pz-fuga-roque.webp", nombre: "Fugazzeta roquefort", ingredientes: "Salsa de tomate, mozzarella, cebolla, roquefort y aceitunas", precio: 15500, etiquetas: ["veggie", "roquefort"], disponible: true },
    { id: "pz-panceta-roque", foto: "img/pizzas/pz-panceta-roque.webp", nombre: "Panceta roquefort", ingredientes: "Salsa de tomate, mozzarella, panceta, roquefort, morrón y aceitunas", precio: 16500, etiquetas: ["roquefort", "casa"], disponible: true },
    { id: "pz-champinon", foto: "img/pizzas/pz-champinon.webp", nombre: "Champiñón", ingredientes: "Salsa de tomate, mozzarella, champiñones, morrón y aceitunas", precio: 15000, etiquetas: ["veggie"], disponible: true },
    { id: "pz-champi-panceta", foto: "img/pizzas/pz-champi-panceta.webp", nombre: "Champiñón y panceta", ingredientes: "Salsa de tomate, mozzarella, champiñón, morrón, panceta y aceitunas", precio: 16500, etiquetas: ["casa"], disponible: true },
    { id: "pz-verdura", foto: "img/pizzas/pz-verdura.webp", nombre: "Verdura", ingredientes: "Salsa de tomate, mozzarella, verdura, morrón y aceitunas", precio: 14000, etiquetas: ["veggie"], disponible: true },
    { id: "pz-pollo", foto: "img/pizzas/pz-pollo.webp", nombre: "Pollo", ingredientes: "Salsa de tomate, mozzarella, pollo, morrón y aceitunas", precio: 15000, etiquetas: [], disponible: true },
    { id: "pz-calabresa-fuga", foto: "img/pizzas/pz-calabresa-fuga.webp", nombre: "Calabresa fugazzeta", ingredientes: "Salsa de tomate, mozzarella, salame tandilero y cebolla", precio: 15500, etiquetas: [], disponible: true },
    { id: "pz-anchoa", foto: "img/pizzas/pz-anchoa.webp", nombre: "Anchoa", ingredientes: "Salsa de tomate, mozzarella, anchoas, morrón y aceitunas", precio: 15500, etiquetas: ["clasica"], disponible: true },
    { id: "pz-anana-panceta", foto: "img/pizzas/pz-anana-panceta.webp", nombre: "Ananá panceta", ingredientes: "Salsa de tomate, mozzarella, panceta, ananá y aceitunas", precio: 15500, etiquetas: [], disponible: true }
  ]
};
