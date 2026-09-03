/* ==========================================================================
   ZEK OS · Proyectos
   --------------------------------------------------------------------------
   Las webs y automatizaciones en desarrollo, en un tablero por estado.
   Todo lo técnico que hoy vive en la cabeza —dominio, hosting, URL final—
   queda escrito acá.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  function render(contenedor) {
    var proyectos = D.proyectos();

    var activos = proyectos.filter(function (p) {
      return M.PROYECTOS_ACTIVOS.indexOf(p.estado) !== -1;
    });
    var entregados = proyectos.filter(function (p) {
      return M.PROYECTOS_ACTIVOS.indexOf(p.estado) === -1;
    });
    var atrasados = activos.filter(function (p) {
      return p.fechaEntrega && M.diasDesde(p.fechaEntrega) > 0;
    });

    var html = U.encabezado({
      rotulo: "Producción",
      titulo: "Proyectos",
      descripcion: proyectos.length
        ? activos.length + " en curso, " + entregados.length + " cerrado" +
          (entregados.length === 1 ? "" : "s") +
          (atrasados.length
            ? " · " + atrasados.length + " pasado" +
              (atrasados.length === 1 ? "" : "s") + " de fecha de entrega"
            : "")
        : "Las webs y automatizaciones que estás desarrollando, con su estado real de avance.",
      acciones: '<button class="boton boton-primario" data-nuevo>' +
        U.ico("mas") + "Nuevo proyecto</button>"
    });

    if (!proyectos.length) {
      contenedor.innerHTML = html + '<div class="tarjeta">' + U.vacio(
        "llave",
        "Todavía no hay proyectos",
        "Al cerrar una venta se crea el proyecto solo. También podés agregar uno a mano si ya estabas trabajando en algo.",
        '<button class="boton boton-primario" data-nuevo>' + U.ico("mas") +
        "Nuevo proyecto</button>"
      ) + "</div>";
      conectar(contenedor);
      return;
    }

    html += '<div class="apilado">';

    html += '<div class="kanban">';
    M.ESTADOS_PROYECTO.forEach(function (e) {
      var enColumna = proyectos.filter(function (p) { return p.estado === e.id; });
      html += '<section class="columna" data-columna="' + e.id + '">';
      html += '<header class="columna-cabecera" style="--color-columna:var(--p-' +
        e.id + ')">' +
        '<span class="nombre">' + U.esc(e.nombre) + "</span>" +
        '<span class="cuenta">' + enColumna.length + "</span></header>";
      html += '<div class="columna-lista">';

      enColumna.forEach(function (p) {
        html += tarjetaProyecto(p);
      });
      if (!enColumna.length) {
        html += '<p class="columna-vacia">Vacío</p>';
      }
      html += "</div></section>";
    });
    html += "</div>";

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor);
  }

  function tarjetaProyecto(p) {
    var cuenta = D.cuenta(p.cuentaId);
    var atrasado = p.fechaEntrega && M.diasDesde(p.fechaEntrega) > 0 &&
      p.estado !== "entregado" && p.estado !== "finalizado";

    // La cinta de la tarjeta se pone roja si pasó la fecha de entrega: el
    // atraso tiene que verse desde el tablero, sin abrir el proyecto.
    var html = '<article class="tarjeta-kanban" draggable="true" data-id="' + p.id +
      '" style="--color-tarjeta:' +
      (atrasado ? "var(--peligro)" : "var(--p-" + p.estado + ")") + '">';
    html += '<div class="titulo">' + U.esc(p.nombre) + "</div>";
    html += '<div class="meta">' +
      U.esc(cuenta ? cuenta.negocio : "Sin cliente") + "</div>";

    html += '<div class="fila" style="margin-top:9px;gap:8px">';
    html += '<div class="barra" style="flex:1"><span style="--valor:' +
      (p.progreso / 100) + '"></span></div>';
    html += '<span class="num low" style="font-size:11px">' + p.progreso + "%</span>";
    html += "</div>";

    if (p.fechaEntrega) {
      html += '<div class="meta" style="margin-top:8px;color:' +
        (atrasado ? "var(--peligro)" : "var(--low)") + '">' +
        U.ico("calendario") + "<span>" + U.esc(M.fechaCorta(p.fechaEntrega)) +
        (atrasado ? " · atrasado" : "") + "</span></div>";
    }
    if (p.precio) {
      html += '<div class="meta num" style="margin-top:6px">' +
        U.esc(M.dinero(p.precio, p.moneda)) + "</div>";
    }
    html += "</article>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor) {
    contenedor.querySelectorAll("[data-nuevo]").forEach(function (boton) {
      boton.addEventListener("click", function () { abrirFormulario(null); });
    });

    var arrastrando = null;

    contenedor.querySelectorAll(".tarjeta-kanban").forEach(function (tarjeta) {
      tarjeta.addEventListener("dragstart", function (evento) {
        arrastrando = this.getAttribute("data-id");
        this.classList.add("arrastrando");
        evento.dataTransfer.effectAllowed = "move";
        evento.dataTransfer.setData("text/plain", arrastrando);
      });
      tarjeta.addEventListener("dragend", function () {
        this.classList.remove("arrastrando");
        arrastrando = null;
      });
      tarjeta.addEventListener("click", function () {
        abrirFormulario(this.getAttribute("data-id"));
      });
    });

    contenedor.querySelectorAll(".columna").forEach(function (columna) {
      columna.addEventListener("dragover", function (evento) {
        evento.preventDefault();
        this.classList.add("recibiendo");
      });
      columna.addEventListener("dragleave", function () {
        this.classList.remove("recibiendo");
      });
      columna.addEventListener("drop", function (evento) {
        evento.preventDefault();
        this.classList.remove("recibiendo");
        var id = evento.dataTransfer.getData("text/plain") || arrastrando;
        var nuevoEstado = this.getAttribute("data-columna");
        if (!id) return;
        var p = D.proyecto(id);
        if (!p || p.estado === nuevoEstado) return;

        var cambios = { estado: nuevoEstado };
        // Mover a "entregado" o "finalizado" y dejar el progreso en 40% sería
        // incoherente: el tablero y la barra tienen que decir lo mismo.
        if (nuevoEstado === "entregado" || nuevoEstado === "finalizado") {
          cambios.progreso = 100;
        } else if (nuevoEstado === "en_progreso" && p.progreso === 0) {
          cambios.progreso = 10;
        }
        D.actualizarProyecto(id, cambios);
        U.brindis(p.nombre + " → " + M.nombreEstadoProyecto(nuevoEstado));
      });
    });
  }

  /* --- Formulario ---------------------------------------------------------- */

  function abrirFormulario(idProyecto, cuentaPreseleccionada) {
    var p = idProyecto ? D.proyecto(idProyecto) : null;
    var servicios = D.serviciosActivos();
    var ajustes = D.ajustes();

    // Un proyecto siempre cuelga de un cliente: sin cuentas cerradas no hay
    // de qué colgarlo. Se ofrecen todas las cuentas, no solo los clientes,
    // porque a veces se arranca a trabajar antes de formalizar el cierre.
    var cuentas = D.cuentas().map(function (c) {
      return {
        id: c.id,
        nombre: c.negocio + (c.estado === "cerrado" ? "" : " · " + M.nombreEstado(c.estado))
      };
    });

    if (!cuentas.length) {
      U.brindis("Primero cargá un prospecto en el CRM");
      return;
    }

    var cuerpo = "";
    cuerpo += U.campo({
      nombre: "nombre", etiqueta: "Nombre del proyecto", requerido: true,
      autofoco: true, placeholder: "Web Barbería Ejemplo",
      valor: p ? p.nombre : ""
    });
    cuerpo += U.campo({
      nombre: "cuentaId", etiqueta: "Cliente", tipo: "select",
      opciones: cuentas,
      valor: p ? p.cuentaId : (cuentaPreseleccionada || cuentas[0].id)
    });
    cuerpo += U.campo({
      nombre: "servicioId", etiqueta: "Servicio", tipo: "select",
      opciones: U.opciones(servicios, true, "Sin definir"),
      valor: p ? p.servicioId : ""
    });
    cuerpo += U.campo({
      nombre: "estado", etiqueta: "Estado", tipo: "select",
      opciones: U.opciones(M.ESTADOS_PROYECTO), valor: p ? p.estado : "pendiente"
    });
    cuerpo += U.campo({
      nombre: "progreso", etiqueta: "Progreso (%)", tipo: "number",
      min: 0, max: 100, paso: "5", valor: p ? p.progreso : 0
    });
    cuerpo += U.campo({
      nombre: "precio", etiqueta: "Precio", tipo: "number", paso: "1000", min: 0,
      valor: p && p.precio !== null ? p.precio : ""
    });
    cuerpo += U.campo({
      nombre: "moneda", etiqueta: "Moneda", tipo: "select",
      opciones: U.opciones(M.MONEDAS),
      valor: p ? p.moneda : ajustes.monedaDefecto
    });
    cuerpo += U.campo({
      nombre: "fechaInicio", etiqueta: "Fecha de inicio", tipo: "date",
      valor: p ? p.fechaInicio : M.hoyISO()
    });
    cuerpo += U.campo({
      nombre: "fechaEntrega", etiqueta: "Fecha de entrega", tipo: "date",
      valor: p ? p.fechaEntrega : ""
    });

    cuerpo += '<hr style="border:0;border-top:1px solid var(--line);margin:20px 0 18px">';
    cuerpo += '<p class="etiqueta" style="margin-bottom:14px">Técnico</p>';

    cuerpo += U.campo({
      nombre: "demoUrl", etiqueta: "URL de la demo",
      placeholder: "demo.zek.webs/barberia", valor: p ? p.demoUrl : ""
    });
    cuerpo += U.campo({
      nombre: "urlFinal", etiqueta: "URL final", placeholder: "barberiaejemplo.com",
      valor: p ? p.urlFinal : ""
    });
    cuerpo += U.campo({
      nombre: "dominio", etiqueta: "Dominio", placeholder: "barberiaejemplo.com",
      valor: p ? p.dominio : "", ayuda: "Dónde está registrado y cuándo vence."
    });
    cuerpo += U.campo({
      nombre: "hosting", etiqueta: "Hosting", placeholder: "Vercel, Hostinger…",
      valor: p ? p.hosting : ""
    });
    cuerpo += U.campo({
      nombre: "notas", etiqueta: "Notas", tipo: "textarea", filas: 3,
      valor: p ? p.notas : ""
    });

    U.abrirPanel({
      titulo: p ? "Editar proyecto" : "Nuevo proyecto",
      textoGuardar: p ? "Guardar cambios" : "Crear proyecto",
      cuerpo: cuerpo,
      alMontar: function (panel) {
        if (!p) return;
        // Botón de borrado solo al editar: en un alta no tiene sentido.
        var pie = panel.querySelector(".panel-pie");
        var borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "boton boton-peligro";
        borrar.style.flex = "0 0 auto";
        borrar.innerHTML = U.ico("basura");
        borrar.setAttribute("aria-label", "Eliminar proyecto");
        borrar.addEventListener("click", function () {
          U.cerrarPanel();
          U.confirmar({
            titulo: "Eliminar proyecto",
            mensaje: "Se borra " + p.nombre + ". Las ventas asociadas quedan, " +
              "pero dejan de estar vinculadas a un proyecto.",
            textoConfirmar: "Eliminar",
            peligroso: true,
            alConfirmar: function () {
              D.eliminarProyecto(p.id);
              U.brindis("Proyecto eliminado");
            }
          });
        });
        pie.insertBefore(borrar, pie.firstChild);
      },
      alGuardar: function (datos, panel) {
        if (!datos.nombre) {
          panel.querySelector('[name="nombre"]').focus();
          U.brindis("Falta el nombre del proyecto");
          return false;
        }
        if (p) {
          D.actualizarProyecto(p.id, datos);
          U.brindis("Proyecto actualizado");
        } else {
          D.crearProyecto(datos);
          U.brindis("Proyecto creado");
        }
      }
    });
  }

  ZEK.vistas.proyectos = {
    render: render,
    abrirFormulario: abrirFormulario
  };
})(window.ZEK);
