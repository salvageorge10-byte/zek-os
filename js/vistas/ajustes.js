/* ==========================================================================
   ZEK OS · Ajustes
   --------------------------------------------------------------------------
   Lo que se configura una vez y se usa en todo el sistema: el catálogo de
   servicios, las etiquetas, la moneda y la copia de seguridad.

   La copia de seguridad no es un adorno: los datos viven en este navegador y
   si limpiás el historial se van. Bajar el archivo cada tanto es la única red.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  function render(contenedor) {
    var ajustes = D.ajustes();
    var servicios = D.servicios().slice().sort(function (a, b) {
      return a.orden - b.orden;
    });
    var etiquetas = D.etiquetas();

    var html = U.encabezado({
      rotulo: "Configuración",
      titulo: "Ajustes",
      descripcion: "Lo que configurás una vez y se usa en todo el sistema: tu " +
        "catálogo de servicios, las etiquetas del CRM y la copia de seguridad."
    });

    html += '<div class="apilado">';

    // --- general
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>General</h2></div>';
    html += '<div class="tarjeta-cuerpo">';
    html += '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">';
    html += "<div>" + U.campo({
      nombre: "monedaDefecto", etiqueta: "Moneda por defecto", tipo: "select",
      opciones: U.opciones(M.MONEDAS), valor: ajustes.monedaDefecto,
      ayuda: "Se propone al cargar. Cada ficha puede tener la suya."
    }) + "</div>";
    html += "<div>" + U.campo({
      nombre: "nombre", etiqueta: "Tu nombre", valor: ajustes.nombre,
      placeholder: "Salvador"
    }) + "</div>";
    html += "</div></div></div>";

    // --- servicios
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Servicios</h2>' +
      '<button class="boton boton-secundario boton-chico" data-nuevo-servicio>' +
      U.ico("mas") + "Agregar</button></div>";

    if (!servicios.length) {
      html += '<div class="tarjeta-cuerpo">' + U.vacio(
        "llave", "Sin servicios", "Agregá los servicios que vende ZEK."
      ) + "</div>";
    } else {
      html += '<div class="tabla-caja" style="border:0;border-radius:0">';
      html += '<table class="tabla"><thead><tr><th>Servicio</th>' +
        "<th>Precio base</th><th>Estado</th><th></th></tr></thead><tbody>";
      servicios.forEach(function (s) {
        html += '<tr data-servicio="' + s.id + '">';
        html += "<td><div class='celda-principal'>" + U.esc(s.nombre) + "</div>" +
          (s.descripcion
            ? "<div class='celda-sec'>" + U.esc(s.descripcion) + "</div>" : "") +
          "</td>";
        html += '<td class="num">' +
          (s.precioBase !== null ? U.esc(M.dinero(s.precioBase, s.moneda))
            : "<span class='low'>sin definir</span>") + "</td>";
        html += "<td>" + (s.activo
          ? '<span class="chip"><span class="punto" style="background:var(--exito)"></span>Activo</span>'
          : '<span class="chip">Inactivo</span>') + "</td>";
        html += '<td><button class="boton boton-fantasma boton-icono" ' +
          'data-borrar-servicio="' + s.id + '" aria-label="Eliminar servicio">' +
          U.ico("basura") + "</button></td>";
        html += "</tr>";
      });
      html += "</tbody></table></div>";
    }
    html += "</div>";

    // --- etiquetas
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Etiquetas</h2></div>';
    html += '<div class="tarjeta-cuerpo">';
    html += '<form class="fila" data-form-etiqueta style="gap:8px;margin-bottom:16px">' +
      '<input class="campo" name="nombre" style="flex:1;max-width:280px" ' +
      'placeholder="Nueva etiqueta…">' +
      '<button class="boton boton-secundario" type="submit">Agregar</button></form>';

    if (!etiquetas.length) {
      html += '<p class="low chico">Todavía no hay etiquetas. Se crean solas al ' +
        "escribirlas en la ficha de un prospecto.</p>";
    } else {
      html += '<div class="fila" style="gap:8px">';
      etiquetas.forEach(function (e) {
        html += '<span class="etiqueta-tag" style="height:26px;padding-right:4px">' +
          U.esc(e.nombre) +
          '<button class="boton boton-fantasma" data-borrar-etiqueta="' + e.id +
          '" style="height:18px;width:18px;padding:0;margin-left:6px;color:inherit" ' +
          'aria-label="Eliminar etiqueta ' + U.esc(e.nombre) + '">' +
          U.ico("cerrar") + "</button></span>";
      });
      html += "</div>";
    }
    html += "</div></div>";

    // --- copia de seguridad
    var d = D.cargar();
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Copia de seguridad</h2></div>';
    html += '<div class="tarjeta-cuerpo">';
    html += '<div class="aviso aviso-alerta" style="margin-bottom:16px">' +
      U.ico("alerta") +
      "<div>Los datos se guardan en este navegador y en esta computadora. " +
      "Si limpiás el historial o cambiás de máquina, se pierden. " +
      "Bajá una copia cada tanto.</div></div>";

    html += '<div class="fila" style="gap:20px;margin-bottom:18px">';
    html += "<div><p class='etiqueta'>Prospectos</p><p class='cifra' " +
      "style='font-size:19px;margin-top:5px'>" + d.cuentas.length + "</p></div>";
    html += "<div><p class='etiqueta'>Proyectos</p><p class='cifra' " +
      "style='font-size:19px;margin-top:5px'>" + d.proyectos.length + "</p></div>";
    html += "<div><p class='etiqueta'>Ventas</p><p class='cifra' " +
      "style='font-size:19px;margin-top:5px'>" + d.ventas.length + "</p></div>";
    html += "<div><p class='etiqueta'>Tareas</p><p class='cifra' " +
      "style='font-size:19px;margin-top:5px'>" + d.tareas.length + "</p></div>";
    html += "</div>";

    html += '<div class="fila">';
    html += '<button class="boton boton-primario" data-exportar>' +
      U.ico("bajar") + "Descargar copia</button>";
    html += '<button class="boton boton-secundario" data-importar>' +
      U.ico("subir") + "Restaurar copia</button>";
    html += '<input type="file" accept="application/json,.json" ' +
      'id="archivo-importar" style="display:none">';
    html += "</div>";
    html += "</div></div>";

    // --- zona peligrosa
    html += '<div class="tarjeta" style="border-color:var(--wash-peligro)">';
    html += '<div class="tarjeta-cuerpo">';
    html += '<div class="fila fila-entre">';
    html += "<div><h3 style='color:var(--peligro)'>Borrar todos los datos</h3>" +
      "<p class='chico low' style='margin-top:4px'>Deja ZEK OS como recién " +
      "instalado. No se puede deshacer.</p></div>";
    html += '<button class="boton boton-peligro" data-borrar-todo>' +
      U.ico("basura") + "Borrar todo</button>";
    html += "</div></div></div>";

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor);
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor) {
    var selMoneda = contenedor.querySelector('[name="monedaDefecto"]');
    if (selMoneda) {
      selMoneda.addEventListener("change", function () {
        D.actualizarAjustes({ monedaDefecto: this.value });
        U.brindis("Moneda por defecto actualizada");
      });
    }

    var campoNombre = contenedor.querySelector('[name="nombre"].campo');
    if (campoNombre) {
      campoNombre.addEventListener("change", function () {
        D.actualizarAjustes({ nombre: this.value.trim() });
      });
    }

    var nuevoServicio = contenedor.querySelector("[data-nuevo-servicio]");
    if (nuevoServicio) {
      nuevoServicio.addEventListener("click", function () {
        abrirFormularioServicio(null);
      });
    }

    contenedor.querySelectorAll("[data-servicio]").forEach(function (fila) {
      fila.addEventListener("click", function (evento) {
        if (evento.target.closest("[data-borrar-servicio]")) return;
        abrirFormularioServicio(this.getAttribute("data-servicio"));
      });
    });

    contenedor.querySelectorAll("[data-borrar-servicio]").forEach(function (boton) {
      boton.addEventListener("click", function (evento) {
        evento.stopPropagation();
        var s = D.servicio(this.getAttribute("data-borrar-servicio"));
        U.confirmar({
          titulo: "Eliminar " + s.nombre,
          mensaje: "Las fichas que lo tenían asignado quedan sin servicio. " +
            "Las ventas ya registradas no cambian de monto.",
          textoConfirmar: "Eliminar",
          peligroso: true,
          alConfirmar: function () {
            D.eliminarServicio(s.id);
            U.brindis("Servicio eliminado");
          }
        });
      });
    });

    var formEtiqueta = contenedor.querySelector("[data-form-etiqueta]");
    if (formEtiqueta) {
      formEtiqueta.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var entrada = this.querySelector('[name="nombre"]');
        if (!entrada.value.trim()) return;
        D.crearEtiqueta(entrada.value);
        U.brindis("Etiqueta agregada");
      });
    }

    contenedor.querySelectorAll("[data-borrar-etiqueta]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        D.eliminarEtiqueta(this.getAttribute("data-borrar-etiqueta"));
      });
    });

    var exportar = contenedor.querySelector("[data-exportar]");
    if (exportar) {
      exportar.addEventListener("click", function () {
        var fecha = M.hoyISO();
        U.descargar("zek-os-copia-" + fecha + ".json", D.exportar());
        U.brindis("Copia descargada");
      });
    }

    var importar = contenedor.querySelector("[data-importar]");
    var archivo = contenedor.querySelector("#archivo-importar");
    if (importar && archivo) {
      importar.addEventListener("click", function () { archivo.click(); });
      archivo.addEventListener("change", function () {
        var f = this.files && this.files[0];
        if (!f) return;
        var lector = new FileReader();
        lector.onload = function () {
          U.confirmar({
            titulo: "Restaurar copia",
            mensaje: "Se reemplazan TODOS los datos actuales por los del archivo. " +
              "Lo que tengas ahora se pierde.",
            textoConfirmar: "Restaurar",
            peligroso: true,
            alConfirmar: function () {
              try {
                D.importar(String(lector.result));
                U.brindis("Copia restaurada");
              } catch (e) {
                U.brindis("El archivo no es una copia válida de ZEK OS");
              }
            }
          });
        };
        lector.readAsText(f);
        this.value = "";
      });
    }

    var borrarTodo = contenedor.querySelector("[data-borrar-todo]");
    if (borrarTodo) {
      borrarTodo.addEventListener("click", function () {
        U.confirmar({
          titulo: "Borrar todos los datos",
          mensaje: "Se van los prospectos, clientes, proyectos, ventas, tareas " +
            "y todo el historial. Si no bajaste una copia, no hay vuelta atrás.",
          textoConfirmar: "Borrar todo",
          peligroso: true,
          alConfirmar: function () {
            D.borrarTodo();
            U.brindis("Datos borrados");
            window.location.hash = "#/";
          }
        });
      });
    }
  }

  /* --- Formulario de servicio ---------------------------------------------- */

  function abrirFormularioServicio(idServicio) {
    var s = idServicio ? D.servicio(idServicio) : null;
    var ajustes = D.ajustes();

    var cuerpo = "";
    cuerpo += U.campo({
      nombre: "nombre", etiqueta: "Nombre", requerido: true, autofoco: true,
      placeholder: "Desarrollo web", valor: s ? s.nombre : ""
    });
    cuerpo += U.campo({
      nombre: "descripcion", etiqueta: "Descripción", tipo: "textarea", filas: 2,
      placeholder: "Qué incluye", valor: s ? s.descripcion : ""
    });
    cuerpo += U.campo({
      nombre: "precioBase", etiqueta: "Precio base", tipo: "number",
      paso: "1000", min: 0, valor: s && s.precioBase !== null ? s.precioBase : "",
      ayuda: "Referencia para cargar prospectos. Cada trato puede tener otro precio."
    });
    cuerpo += U.campo({
      nombre: "moneda", etiqueta: "Moneda", tipo: "select",
      opciones: U.opciones(M.MONEDAS),
      valor: s ? s.moneda : ajustes.monedaDefecto
    });
    cuerpo += U.campo({
      nombre: "activo", etiqueta: "Estado", tipo: "select",
      opciones: [
        { id: "si", nombre: "Activo" },
        { id: "no", nombre: "Inactivo" }
      ],
      valor: s ? (s.activo ? "si" : "no") : "si",
      ayuda: "Los inactivos no aparecen al cargar un prospecto, pero se conservan en el historial."
    });

    U.abrirPanel({
      titulo: s ? "Editar servicio" : "Nuevo servicio",
      textoGuardar: s ? "Guardar cambios" : "Crear servicio",
      cuerpo: cuerpo,
      alGuardar: function (datos, panel) {
        if (!datos.nombre) {
          panel.querySelector('[name="nombre"]').focus();
          U.brindis("Falta el nombre del servicio");
          return false;
        }
        datos.activo = datos.activo === "si";
        if (s) {
          D.actualizarServicio(s.id, datos);
          U.brindis("Servicio actualizado");
        } else {
          D.crearServicio(datos);
          U.brindis("Servicio creado");
        }
      }
    });
  }

  ZEK.vistas.ajustes = { render: render };
})(window.ZEK);
