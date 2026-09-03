/* ==========================================================================
   ZEK OS · utilidades de interfaz
   --------------------------------------------------------------------------
   Iconos, escapado, chips, paneles, diálogos y avisos. Todo lo que las vistas
   comparten para no repetir markup.
   ========================================================================== */

window.ZEK = window.ZEK || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;

  /* --- Iconos ------------------------------------------------------------
     Trazos de 24×24 al estilo Lucide, embebidos para que la web funcione sin
     conexión y sin depender de ningún CDN. */
  var TRAZOS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    objetivo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    usuarios: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    llave: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    billete: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    tarea: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    chispa: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    cerrar: '<path d="M18 6L6 18M6 6l12 12"/>',
    flechaDer: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    lapiz: '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
    basura: '<path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    enlace: '<path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    mensaje: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alerta: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
    tilde: '<path d="M20 6L9 17l-5-5"/>',
    tabla: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    columnas: '<rect x="3" y="3" width="6" height="18" rx="1"/><rect x="10.5" y="3" width="6" height="13" rx="1"/><rect x="18" y="3" width="3" height="18" rx="1"/>',
    bajar: '<path d="M12 3v13M6 12l6 6 6-6"/><path d="M4 21h16"/>',
    subir: '<path d="M12 21V8M6 12l6-6 6 6"/><path d="M4 3h16"/>',
    fuego: '<path d="M12 22c4 0 7-2.7 7-6.5 0-4.5-4-6-4-9.5 0 0-3 1.5-3 5 0 1.5-1 2-1.5 1.2C10 11 10 9 10 9s-3 2.2-3 6.5C7 19.3 8 22 12 22z"/>',
    grafico: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
    documento: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
    copiar: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    martillo: '<path d="M15 12l-8.4 8.4a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 6.4l-4.2 4.2M14 3l7 7-2.5 2.5a1 1 0 0 1-1.4 0l-5.6-5.6a1 1 0 0 1 0-1.4L14 3z"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    usuario: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };

  function ico(nombre, clase) {
    var trazo = TRAZOS[nombre] || "";
    return '<svg class="' + (clase || "ico") + '" viewBox="0 0 24 24" fill="none" ' +
           'stroke="currentColor" stroke-width="1.75" stroke-linecap="round" ' +
           'stroke-linejoin="round" aria-hidden="true">' + trazo + "</svg>";
  }

  /* --- Escapado -----------------------------------------------------------
     Todo lo que escribe el usuario pasa por acá antes de entrar al HTML. */

  function esc(valor) {
    if (valor === null || valor === undefined) return "";
    return String(valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --- Chips --------------------------------------------------------------- */

  function chipEstado(idEstado) {
    return '<span class="chip vivo"><span class="punto" style="background:var(--e-' +
      esc(idEstado) + ')"></span>' + esc(M.nombreEstado(idEstado)) + "</span>";
  }

  function chipEstadoProyecto(idEstado) {
    return '<span class="chip vivo"><span class="punto" style="background:var(--p-' +
      esc(idEstado) + ')"></span>' + esc(M.nombreEstadoProyecto(idEstado)) + "</span>";
  }

  function chipPrioridad(idPrioridad) {
    return '<span class="chip vivo"><span class="punto" style="background:var(--pri-' +
      esc(idPrioridad) + ')"></span>' + esc(M.nombrePrioridad(idPrioridad)) + "</span>";
  }

  function chipPago(idPago) {
    var color = idPago === "pagado" ? "var(--exito)"
      : idPago === "parcial" ? "var(--alerta)" : "var(--low)";
    return '<span class="chip"><span class="punto" style="background:' + color +
      '"></span>' + esc(M.nombreEstadoPago(idPago)) + "</span>";
  }

  /* --- Estados vacíos ------------------------------------------------------ */

  function vacio(icono, titulo, texto, botonHtml) {
    return '<div class="vacio">' +
      '<div class="vacio-icono">' + ico(icono) + "</div>" +
      "<h3>" + esc(titulo) + "</h3><p>" + esc(texto) + "</p>" +
      (botonHtml
        ? '<div class="fila" style="margin-top:20px;justify-content:center">' +
          botonHtml + "</div>"
        : "") +
      "</div>";
  }

  /* --- Encabezado de página ------------------------------------------------
     Todas las secciones abren igual: rótulo, título, una línea de contexto y
     las acciones a la derecha. Entrar a una sección y caer directo sobre una
     tabla, sin saber dónde estás ni qué se puede hacer, era el mayor agujero
     del diseño anterior. */

  function encabezado(config) {
    var html = '<header class="encabezado">';
    html += '<div class="encabezado-texto">';
    if (config.rotulo) {
      html += '<span class="etiqueta">' + esc(config.rotulo) + "</span>";
    }
    html += "<h1>" + esc(config.titulo) + "</h1>";
    html += '<div class="encabezado-regla"></div>';
    if (config.descripcion) {
      html += "<p>" + esc(config.descripcion) + "</p>";
    }
    html += "</div>";
    if (config.acciones) {
      html += '<div class="encabezado-acciones">' + config.acciones + "</div>";
    }
    html += "</header>";
    return html;
  }

  /* --- Tarjeta de KPI ------------------------------------------------------
     Un solo constructor para todos los indicadores del sistema, así el
     Dashboard, Finanzas y las fichas no terminan con tres composiciones
     distintas para lo mismo. */

  function kpi(config) {
    var clases = "tarjeta kpi" + (config.destacado ? " kpi-destacado" : "");
    var html = '<div class="' + clases + '">';
    html += '<div class="kpi-cabecera">';
    html += '<p class="etiqueta">' + esc(config.etiqueta) + "</p>";
    if (config.icono) {
      html += '<span class="kpi-icono">' + ico(config.icono) + "</span>";
    }
    html += "</div>";
    html += '<p class="cifra valor"' +
      (config.color ? ' style="color:' + config.color + '"' : "") + ">" +
      esc(config.valor) + "</p>";
    if (config.pie) {
      html += '<p class="pie">' + esc(config.pie) + "</p>";
    }
    html += "</div>";
    return html;
  }

  /* --- Campos de formulario ------------------------------------------------ */

  function campo(opciones) {
    var o = opciones || {};
    var idCampo = "c-" + o.nombre;
    var html = '<div class="grupo-campo">';
    html += '<label class="etiqueta-campo" for="' + esc(idCampo) + '">' +
            esc(o.etiqueta) + "</label>";

    if (o.tipo === "textarea") {
      html += '<textarea class="campo" id="' + esc(idCampo) + '" name="' +
        esc(o.nombre) + '" placeholder="' + esc(o.placeholder || "") + '"' +
        (o.filas ? ' rows="' + o.filas + '"' : "") + ">" +
        esc(o.valor || "") + "</textarea>";
    } else if (o.tipo === "select") {
      html += '<select class="campo" id="' + esc(idCampo) + '" name="' +
        esc(o.nombre) + '">';
      (o.opciones || []).forEach(function (op) {
        var seleccionado = String(op.id) === String(o.valor) ? " selected" : "";
        html += '<option value="' + esc(op.id) + '"' + seleccionado + ">" +
          esc(op.nombre) + "</option>";
      });
      html += "</select>";
    } else {
      html += '<input class="campo" id="' + esc(idCampo) + '" name="' +
        esc(o.nombre) + '" type="' + esc(o.tipo || "text") + '" value="' +
        esc(o.valor === null || o.valor === undefined ? "" : o.valor) + '"' +
        ' placeholder="' + esc(o.placeholder || "") + '"' +
        (o.paso ? ' step="' + esc(o.paso) + '"' : "") +
        (o.min !== undefined ? ' min="' + esc(o.min) + '"' : "") +
        (o.max !== undefined ? ' max="' + esc(o.max) + '"' : "") +
        (o.requerido ? " required" : "") +
        (o.autofoco ? " autofocus" : "") + ">";
    }

    if (o.ayuda) {
      html += '<p class="chico low" style="margin-top:5px">' + esc(o.ayuda) + "</p>";
    }
    html += "</div>";
    return html;
  }

  /** Opciones de un <select> a partir de una lista {id, nombre}. */
  function opciones(lista, incluirVacio, textoVacio) {
    var salida = [];
    if (incluirVacio) salida.push({ id: "", nombre: textoVacio || "Sin asignar" });
    lista.forEach(function (item) {
      salida.push({ id: item.id, nombre: item.nombre });
    });
    return salida;
  }

  /* --- Panel lateral -------------------------------------------------------
     Se usa para altas y ediciones. Es un panel y no una página nueva a
     propósito: cargar un prospecto no debería sacarte de donde estabas. */

  var panelAbierto = null;

  function abrirPanel(config) {
    cerrarPanel();

    var velo = document.createElement("div");
    velo.className = "panel-velo";

    var panel = document.createElement("aside");
    panel.className = "panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", config.titulo);

    panel.innerHTML =
      '<header class="panel-cabecera">' +
        "<h2>" + esc(config.titulo) + "</h2>" +
        '<button class="boton boton-fantasma boton-icono" data-cerrar ' +
        'aria-label="Cerrar">' + ico("cerrar") + "</button>" +
      "</header>" +
      '<form class="panel-cuerpo" id="form-panel" novalidate>' + config.cuerpo + "</form>" +
      '<footer class="panel-pie">' +
        '<button type="button" class="boton boton-secundario" data-cerrar>Cancelar</button>' +
        '<button type="submit" form="form-panel" class="boton boton-primario">' +
          esc(config.textoGuardar || "Guardar") +
        "</button>" +
      "</footer>";

    document.body.appendChild(velo);
    document.body.appendChild(panel);
    panelAbierto = { velo: velo, panel: panel };

    velo.addEventListener("click", cerrarPanel);
    panel.querySelectorAll("[data-cerrar]").forEach(function (boton) {
      boton.addEventListener("click", cerrarPanel);
    });

    var form = panel.querySelector("#form-panel");
    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var datos = {};
      new FormData(form).forEach(function (valor, clave) {
        datos[clave] = typeof valor === "string" ? valor.trim() : valor;
      });
      if (config.alGuardar(datos, panel) !== false) cerrarPanel();
    });

    if (config.alMontar) config.alMontar(panel);

    var primero = panel.querySelector("input:not([type=hidden]), textarea, select");
    if (primero) primero.focus();

    return panel;
  }

  function cerrarPanel() {
    if (!panelAbierto) return;
    panelAbierto.velo.remove();
    panelAbierto.panel.remove();
    panelAbierto = null;
  }

  /* --- Diálogo de confirmación --------------------------------------------- */

  var dialogoAbierto = null;

  function confirmar(config) {
    cerrarDialogo();

    var velo = document.createElement("div");
    velo.className = "panel-velo";

    var caja = document.createElement("div");
    caja.className = "dialogo";
    caja.setAttribute("role", "dialog");
    caja.setAttribute("aria-modal", "true");
    caja.innerHTML =
      "<h2>" + esc(config.titulo) + "</h2>" +
      '<p class="mid chico" style="margin-top:8px">' + esc(config.mensaje) + "</p>" +
      '<div class="fila" style="margin-top:20px;justify-content:flex-end">' +
        '<button class="boton boton-secundario" data-no>Cancelar</button>' +
        '<button class="boton ' + (config.peligroso ? "boton-peligro" : "boton-primario") +
        '" data-si>' + esc(config.textoConfirmar || "Confirmar") + "</button>" +
      "</div>";

    document.body.appendChild(velo);
    document.body.appendChild(caja);
    dialogoAbierto = { velo: velo, caja: caja };

    velo.addEventListener("click", cerrarDialogo);
    caja.querySelector("[data-no]").addEventListener("click", cerrarDialogo);
    caja.querySelector("[data-si]").addEventListener("click", function () {
      cerrarDialogo();
      config.alConfirmar();
    });
    caja.querySelector("[data-si]").focus();
  }

  function cerrarDialogo() {
    if (!dialogoAbierto) return;
    dialogoAbierto.velo.remove();
    dialogoAbierto.caja.remove();
    dialogoAbierto = null;
  }

  /* --- Aviso efímero ------------------------------------------------------- */

  var brindisActual = null;

  function brindis(mensaje) {
    if (brindisActual) brindisActual.remove();
    var caja = document.createElement("div");
    caja.className = "brindis";
    caja.setAttribute("role", "status");
    caja.innerHTML = ico("tilde") + "<span>" + esc(mensaje) + "</span>";
    document.body.appendChild(caja);
    brindisActual = caja;
    setTimeout(function () {
      if (caja.parentNode) caja.remove();
      if (brindisActual === caja) brindisActual = null;
    }, 2600);
  }

  /* --- Escape cierra lo que esté abierto ----------------------------------- */

  document.addEventListener("keydown", function (evento) {
    if (evento.key !== "Escape") return;
    if (dialogoAbierto) { cerrarDialogo(); return; }
    if (panelAbierto) cerrarPanel();
  });

  /* --- Enlaces de contacto -------------------------------------------------
     Sin integraciones inventadas: son links directos que abren la app que ya
     usás. wa.me y instagram.com/usuario, nada más. */

  function enlaceInstagram(usuario) {
    if (!usuario) return "";
    return "https://instagram.com/" + encodeURIComponent(usuario);
  }

  function enlaceWhatsapp(numero) {
    if (!numero) return "";
    return "https://wa.me/" + encodeURIComponent(numero);
  }

  /* --- Descarga de archivos ------------------------------------------------ */

  function descargar(nombreArchivo, contenido, tipo) {
    var blob = new Blob([contenido], { type: tipo || "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function copiar(texto) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(function () {
        brindis("Copiado al portapapeles");
      });
      return;
    }
    // Respaldo para file:// en navegadores que bloquean el portapapeles.
    var area = document.createElement("textarea");
    area.value = texto;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); brindis("Copiado al portapapeles"); }
    catch (e) { brindis("No se pudo copiar"); }
    area.remove();
  }

  ZEK.ui = {
    ico: ico,
    esc: esc,
    chipEstado: chipEstado,
    chipEstadoProyecto: chipEstadoProyecto,
    chipPrioridad: chipPrioridad,
    chipPago: chipPago,
    vacio: vacio,
    encabezado: encabezado,
    kpi: kpi,
    campo: campo,
    opciones: opciones,
    abrirPanel: abrirPanel,
    cerrarPanel: cerrarPanel,
    confirmar: confirmar,
    brindis: brindis,
    enlaceInstagram: enlaceInstagram,
    enlaceWhatsapp: enlaceWhatsapp,
    descargar: descargar,
    copiar: copiar
  };
})(window.ZEK);
