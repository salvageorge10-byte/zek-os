# ZEK OS

Sistema interno de **ZEK.WEBS**. Del prospecto a la entrega, en un solo lugar.

```
Prospecto → Contacto → Respuesta → Demo → Propuesta → Cierre → Proyecto → Cobro
```

## Cómo se usa

Doble clic en **`index.html`**. Nada más.

Sin instalar nada, sin terminal, sin cuenta, sin conexión. Los datos se guardan
en tu navegador.

## Qué tiene

| Sección | Qué hace |
|---|---|
| **Dashboard** | Los seguimientos vencidos y las tareas del día primero; después los números: ingresos del mes y totales, prospectos, leads calientes, clientes, proyectos activos, ventas y tasa de conversión. |
| **CRM** | Tabla con búsqueda, filtros y orden, o Kanban con las 8 etapas y arrastre. Alta, edición, borrado y cambio de estado. |
| **Clientes** | Los prospectos con la venta cerrada, con lo facturado y lo que falta cobrar. |
| **Proyectos** | Tablero por estado, progreso, fechas, URL de demo, URL final, dominio y hosting. |
| **Finanzas** | Cada venta con su estado de cobro. Ingresos por mes, ranking de servicios y estado de cobro, en gráficos propios. |
| **Tareas** | Lista o Kanban, con prioridad, vencimiento y vínculo a cliente o proyecto. |
| **ZEK AI** | Arma la instrucción con los datos reales de la ficha para pegarla en el modelo que uses, y guarda la respuesta en el prospecto. |
| **Ajustes** | Servicios, etiquetas, moneda y copia de seguridad. |

## La decisión que ordena todo

**Un prospecto y un cliente son la misma ficha.** No hay dos tablas ni datos
duplicados: hay una cuenta con un `estado` que atraviesa el pipeline entero.
Un cliente es una cuenta con estado `cerrado`.

Por eso al cerrar una venta no recargás nada, y por eso la timeline de un
cliente arranca el día que lo cargaste como prospecto:

```
02/09  Prospecto creado
02/09  Contacto registrado
03/09  Contactado → Respondió
04/09  Demo enviada
05/09  Venta cerrada — $180.000
06/09  Proyecto iniciado
```

## Atajos

| Tecla | Qué hace |
|---|---|
| `N` | Nuevo prospecto, desde cualquier pantalla |
| `/` | Ir a la búsqueda global |
| `Esc` | Cerrar el panel o el menú abierto |

## Copia de seguridad

Los datos viven en este navegador y en esta computadora. **Si limpiás el
historial, se van.**

En **Ajustes → Descargar copia** bajás un archivo `.json` con todo. Ese mismo
archivo se restaura desde **Restaurar copia**. Hacelo cada tanto.

Consecuencia de no tener servidor: tampoco hay acceso desde el celular. Es el
precio de que la web abra sin instalar nada.

## Sobre ZEK AI

No hay ningún modelo conectado, y la sección lo dice sin vueltas.

Una web que se abre desde un archivo no puede guardar una clave de API sin
dejarla a la vista de cualquiera que mire el código. Poner un botón que finja
generar sería mentir.

Lo que sí hace: arma la instrucción completa con los datos **reales** de la
ficha —con la regla explícita de que el modelo no invente nada que no esté
cargado—, te la deja lista para copiar, y guarda la respuesta que pegues en el
historial del prospecto. Cuando haya un backend, generar automáticamente es
reemplazar una función: el armado del prompt y el guardado ya están hechos.

## Estructura

```
index.html            Todo el shell
css/estilo.css        Sistema visual completo: tokens, primitivas, movimiento
js/
  modelo.js           Estados, prioridades, monedas, formato de fechas y dinero
  datos.js            Persistencia y reglas de negocio. Escribe la timeline.
  ui.js               Iconos, escapado, paneles, diálogos, avisos
  app.js              Router por hash, sidebar, búsqueda global, atajos
  vistas/             Una por sección, más ficha.js (compartida CRM/Clientes)
```

Sin dependencias, sin build, sin npm. Scripts clásicos en orden.

## Detalles que importan

- **Todo lo que escribís se escapa** antes de entrar al HTML: un nombre de
  negocio con `<script>` se muestra como texto, no se ejecuta.
- **El Instagram se normaliza** sin `@` y en minúsculas, y el WhatsApp queda
  solo con dígitos. Sin eso, `@Barberia` y `barberia` serían dos negocios.
- **Los colores del pipeline son una rampa**, no ocho colores sueltos: el
  indicador se aclara hacia el índigo de ZEK a medida que el trato avanza, se
  pone verde al cerrarse y se apaga al perderse.
- **Vender y cobrar están separados**: cada venta tiene monto y monto cobrado,
  así sabés cuánta plata facturaste y cuánta entró de verdad.
- **Contraste WCAG AA** verificado en todos los pares de texto y fondo, foco de
  teclado visible y `prefers-reduced-motion` respetado.

## Verificación

116 comprobaciones automáticas sobre la lógica de negocio y la interfaz:
alta de prospecto, normalización, cambio de estado, cierre de venta en un paso,
métricas, cobros, borrado en cascada, copia de seguridad, navegación por las
ocho secciones, pestañas, timeline, Kanban, búsqueda global y escapado de HTML.
