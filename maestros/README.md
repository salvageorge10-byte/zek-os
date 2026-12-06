# Maestros · Pizzas y empanadas

Web de pedidos de **Maestros**, cooperativa de trabajo gastronómico de La Plata
(sucursales Tolosa y Gonnet). Se abre con doble clic en `index.html`: no hay que
instalar nada ni compilar nada. Para publicarla alcanza con subir la carpeta a
cualquier hosting estático (Vercel, Netlify, GitHub Pages).

## Qué tiene

| Sección | Qué hace |
|---|---|
| **Header** | Sello redondo de Maestros al centro, con texto que gira, y botones a los costados. Al bajar se achica. En el celular: menú, sello y carrito. |
| **Inicio** | Titular, pizza girando y precio de la docena. |
| **Promos** | Carrusel de placas de colores con flechas, puntos y arrastre. Las promos con precio se suman al pedido. |
| **Pizzas** | 21 gustos con filtros. Cada pizza tiene su disco ilustrado con sus propios ingredientes, y el precio es el botón para agregarla. |
| **Empanadas** | Docena surtida: mezclás sabores y cada 12 se cobran a precio de docena. Un medidor muestra cuántas faltan. Además, fatay y fatacho. |
| **Viandas y catering** | Formularios que arman la consulta y la mandan por WhatsApp. |
| **Reseñas** | Puntaje general, una reseña destacada que va rotando y comandas en movimiento. |
| **Sucursales** | Mapa, "Cómo llegar" y WhatsApp de cada local. |
| **Pedido** | Carrito con delivery o retiro, sucursal y forma de pago. Arma el mensaje y abre WhatsApp. |

## Cómo se cambian los precios

**Opción fácil:** abrí `admin.html`, cambiá lo que necesites, tocá **Ver cómo
queda** y después **Descargar menu.js**. Reemplazá `js/menu.js` por el archivo
descargado y volvé a subir la web.

**Opción directa:** editá `js/menu.js`. Ahí está todo: precios, productos,
promos, reseñas, sucursales, número de WhatsApp y fotos.

## ⚠ Antes de publicar, confirmar con Maestros

- **Precios.** Solo la docena de empanadas ($20.400) sale de su Instagram. El
  resto de los precios son de ejemplo.
- **Promos.** "2 Mozzarellas" y "Pizza y media docena" son ejemplos, con precio
  inventado. La docena y el 20% de cumpleaños sí son reales.
- **Reseñas.** Son **de muestra**: la web muestra un aviso hasta que se cargan
  reseñas reales en `js/menu.js` y se pone `ejemplo: false`.
- **Horarios** de cada sucursal (campo `horario`, hoy vacío) y si cada local
  tiene su propio WhatsApp.
- **Fotos.** Son fotos reales de pizzas de Unsplash (licencia libre, uso
  comercial permitido), elegidas por parecido con cada gusto. No son de
  Maestros: lo ideal es reemplazarlas por fotos propias con el mismo nombre de
  archivo en `img/` e `img/pizzas/`. La foto de empanadas es de Horacio Cambeiro
  (CC BY-SA 3.0, Wikimedia Commons): exige mantener el crédito en el pie.
- **Logo.** Está redibujado en SVG a partir del folleto y del Instagram. Si
  tienen el archivo original del logo, conviene usar ese.

## Estructura

```
index.html          La web
admin.html          Editor de carta y precios
css/maestros.css    Sistema visual: pizarra, tiza, bordó, rojo y mostaza
js/menu.js          Datos del negocio (lo único que hay que editar)
js/pizzas-svg.js    Dibuja cada pizza según sus ingredientes
js/app.js           Carta, promos, reseñas, carrito y WhatsApp
```
