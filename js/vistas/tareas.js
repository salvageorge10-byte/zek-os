/* ==========================================================================
   ZEK OS · Tareas
   --------------------------------------------------------------------------
   Tareas sueltas o colgadas de un cliente o un proyecto. Lo que vence aparece
   solo en el Dashboard, así que cargarlas acá alcanza para no olvidarse.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  var CLAVE_VISTA = "zek-os:tareas-vista";
  var mostrarCompletadas = false;

  function vistaGuardada() {
    try {
      return window.localStorage.getItem(CLAVE_VISTA) === "kanban" ? "kanban" : "lista";
    } catch (e) {
      return "lista";
    }
  }

  function guardarVista(v) {
    try { window.localStorage.setItem(CLAVE_VISTA, v); } catch (e) { /* sin persistir */ }
  }

  function render(contenedor) {
    var todas = D.tareas();
    var vista = vistaGuardada();

    var pendientes = todas.filter(function (t) { return t.estado !== "completada"; });
    var vencidas = pendientes.filter(function (t) {
      return t.fechaLimite && M.diasDesde(t.fechaLimite) > 0;
    });

    var html = U.encabezado({
      rotulo: "Operación",
      titulo: "Tareas",
      descripcion: todas.length
        ? pendientes.length + " pendiente" + (pendientes.length === 1 ? "" : "s") +
          (vencidas.length
            ? " · " + vencidas.length + " vencida" + (vencidas.length === 1 ? "" : "s")
            : " · nada vencido")
        : "Sueltas o colgadas de un cliente y un proyecto. Lo que vence aparece solo en el Dashboard.",
      acciones: '<button class="boton boton-primario" data-nueva>' +
        U.ico("mas") + "Nueva tarea</button>"
    });

    if (!todas.length) {
      contenedor.innerHTML = html + '<div class="tarjeta">' + U.vacio(
        "tarea",
        "Sin tareas cargadas",
        "Renovar un dominio, mandar una demo, llamar a alguien. Todo lo que no querés que se te pase.",
        '<button class="boton boton-primario" data-nueva>' + U.ico("mas") +
        "Nueva tarea</button>"
      ) + "</div>";
      conectar(contenedor, vista);
      return;
    }

    html += '<div class="apilado">';

    html += '<div class="fila fila-entre">';
    html += '<div class="selector" role="group" aria-label="Cambiar vista">' +
      '<button data-vista="lista" class="' + (vista === "lista" ? "activo" : "") + '">' +
        U.ico("tabla") + "Lista</button>" +
      '<button data-vista="kanban" class="' + (vista === "kanban" ? "activo" : "") + '">' +
        U.ico("columnas") + "Kanban</button>" +
      "</div>";
    html += "</div>";

    html += vista === "lista" ? listaHtml(todas) : kanbanHtml(todas);

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor, vista);
  }

  /* --- Lista ---------------------------------------------------------------
     Ordenada por lo que importa: primero lo que vence antes, y a igual fecha,
     lo más prioritario. */

  function ordenar(lista) {
    var peso = { urgente: 0, alta: 1, media: 2, baja: 3 };
    return lista.slice().sort(function (a, b) {
      if (a.fechaLimite && b.fechaLimite && a.fechaLimite !== b.fechaLimite) {
        return a.fechaLimite.localeCompare(b.fechaLimite);
      }
      if (a.fechaLimite && !b.fechaLimite) return -1;
      if (!a.fechaLimite && b.fechaLimite) return 1;
      return peso[a.prioridad] - peso[b.prioridad];
    });
  }

  function listaHtml(todas) {
    var pendientes = ordenar(todas.filter(function (t) {
      return t.estado !== "completada";
    }));
    var completadas = todas.filter(function (t) { return t.estado === "completada"; });

    var html = '<div class="apilado" style="gap:8px">';
    pendientes.forEach(function (t) { html += filaTarea(t); });

    if (!pendientes.length) {
      html += '<div class="tarjeta">' + U.vacio(
        "tilde", "Nada pendiente", "Todas las tareas están completadas."
      ) + "</div>";
    }

    if (completadas.length) {
      html += '<button class="boton boton-fantasma" data-alternar-completadas ' +
        'style="align-self:flex-start;margin-top:10px">' +
        (mostrarCompletadas ? "Ocultar" : "Ver") + " completadas (" +
        completadas.length + ")</button>";
      if (mostrarCompletadas) {
        completadas
          .sort(function (a, b) {
            return (b.completadaAt || "").localeCompare(a.completadaAt || "");
          })
          .forEach(function (t) { html += filaTarea(t); });
      }
    }

    html += "</div>";
    return html;
  }

  function filaTarea(t) {
    var vencida = t.fechaLimite && M.diasDesde(t.fechaLimite) > 0 &&
      t.estado !== "completada";
    var completada = t.estado === "completada";
    var cuenta = t.cuentaId ? D.cuenta(t.cuentaId) : null;
    var proyecto = t.proyectoId ? D.proyecto(t.proyectoId) : null;

    var contexto = [];
    if (cuenta) contexto.push(cuenta.negocio);
    if (proyecto) contexto.push(proyecto.nombre);

    var html = '<div class="tarjeta" style="padding:12px 14px' +
      (completada ? ";opacity:.55" : "") + '">';
    html += '<div class="fila fila-entre">';

    html += '<div class="fila" style="gap:11px;min-width:0;flex:1">';
    html += '<input type="checkbox" data-check="' + t.id + '"' +
      (completada ? " checked" : "") +
      ' style="width:17px;height:17px;accent-color:var(--acento);cursor:pointer;flex-shrink:0"' +
      ' aria-label="Completar ' + U.esc(t.titulo) + '">';

    html += '<div style="min-width:0" data-editar="' + t.id + '" ' +
      'role="button" tabindex="0" style="cursor:pointer">';
    html += "<div" + (completada
      ? " style='text-decoration:line-through'" : "") + ">" + U.esc(t.titulo) + "</div>";
    if (contexto.length || t.fechaLimite) {
      html += '<div class="chico" style="margin-top:2px;color:' +
        (vencida ? "var(--peligro)" : "var(--low)") + '">';
      if (t.fechaLimite) {
        html += U.esc(M.fechaLarga(t.fechaLimite)) +
          (vencida ? " · vencida" : "") + (contexto.length ? " · " : "");
      }
      if (contexto.length) html += U.esc(contexto.join(" · "));
      html += "</div>";
    }
    html += "</div>";
    html += "</div>";

    html += '<div class="fila" style="flex-shrink:0">';
    html += U.chipPrioridad(t.prioridad);
    html += '<button class="boton boton-fantasma boton-icono" data-borrar="' + t.id +
      '" aria-label="Eliminar tarea">' + U.ico("basura") + "</button>";
    html += "</div>";

    html += "</div></div>";
    return html;
  }

  /* --- Kanban --------------------------------------------------------------- */

  function kanbanHtml(todas) {
    var html = '<div class="kanban">';
    M.ESTADOS_TAREA.forEach(function (e) {
      var enColumna = ordenar(todas.filter(function (t) { return t.estado === e.id; }));
      var colorColumna = e.id === "completada" ? "var(--exito)"
        : e.id === "en_progreso" ? "var(--acento)" : "var(--low)";
      html += '<section class="columna" data-columna="' + e.id +
        '" style="flex:0 0 306px">';
      html += '<header class="columna-cabecera" style="--color-columna:' +
        colorColumna + '">' +
        '<span class="nombre">' + U.esc(e.nombre) + "</span>" +
        '<span class="cuenta">' + enColumna.length + "</span></header>";
      html += '<div class="columna-lista">';

      enColumna.forEach(function (t) {
        var vencida = t.fechaLimite && M.diasDesde(t.fechaLimite) > 0 &&
          t.estado !== "completada";
        var cuenta = t.cuentaId ? D.cuenta(t.cuentaId) : null;

        // En Tareas la cinta marca prioridad, no estado: la columna ya dice el
        // estado, y lo que hay que ver de un golpe es qué es urgente.
        html += '<article class="tarjeta-kanban" draggable="true" data-id="' +
          t.id + '" style="--color-tarjeta:' +
          (vencida ? "var(--peligro)" : "var(--pri-" + t.prioridad + ")") + '">';
        html += '<div class="titulo">' + U.esc(t.titulo) + "</div>";
        html += '<div class="meta" style="margin-top:6px">';
        html += '<span style="display:inline-flex;align-items:center;gap:5px">' +
          '<span style="width:6px;height:6px;border-radius:99px;background:var(--pri-' +
          t.prioridad + ')"></span>' + U.esc(M.nombrePrioridad(t.prioridad)) + "</span>";
        if (cuenta) html += "<span>" + U.esc(cuenta.negocio) + "</span>";
        html += "</div>";
        if (t.fechaLimite) {
          html += '<div class="meta" style="margin-top:6px;color:' +
            (vencida ? "var(--peligro)" : "var(--low)") + '">' +
            U.ico("calendario") + "<span>" + U.esc(M.fechaCorta(t.fechaLimite)) +
            "</span></div>";
        }
        html += "</article>";
      });

      if (!enColumna.length) {
        html += '<p class="columna-vacia">Vacío</p>';
      }
      html += "</div></section>";
    });
    html += "</div>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor, vista) {
    contenedor.querySelectorAll("[data-nueva]").forEach(function (boton) {
      boton.addEventListener("click", function () { abrirFormulario(null); });
    });

    contenedor.querySelectorAll("[data-vista]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        guardarVista(this.getAttribute("data-vista"));
        ZEK.app.repintar();
      });
    });

    var alternar = contenedor.querySelector("[data-alternar-completadas]");
    if (alternar) {
      alternar.addEventListener("click", function () {
        mostrarCompletadas = !mostrarCompletadas;
        ZEK.app.repintar();
      });
    }

    contenedor.querySelectorAll("[data-check]").forEach(function (caja) {
      caja.addEventListener("change", function () {
        D.actualizarTarea(this.getAttribute("data-check"), {
          estado: this.checked ? "completada" : "pendiente"
        });
      });
    });

    contenedor.querySelectorAll("[data-editar]").forEach(function (zona) {
      zona.addEventListener("click", function () {
        abrirFormulario(this.getAttribute("data-editar"));
      });
      zona.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          abrirFormulario(this.getAttribute("data-editar"));
        }
      });
    });

    contenedor.querySelectorAll("[data-borrar]").forEach(function (boton) {
      boton.addEventListener("click", function (evento) {
        evento.stopPropagation();
        var t = D.tarea(this.getAttribute("data-borrar"));
        U.confirmar({
          titulo: "Eliminar tarea",
          mensaje: t.titulo,
          textoConfirmar: "Eliminar",
          peligroso: true,
          alConfirmar: function () {
            D.eliminarTarea(t.id);
            U.brindis("Tarea eliminada");
          }
        });
      });
    });

    if (vista === "kanban") conectarArrastre(contenedor);
  }

  function conectarArrastre(contenedor) {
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
        if (!id) return;
        var nuevoEstado = this.getAttribute("data-columna");
        var t = D.tarea(id);
        if (!t || t.estado === nuevoEstado) return;
        D.actualizarTarea(id, { estado: nuevoEstado });
      });
    });
  }

  /* --- Formulario ---------------------------------------------------------- */

  function abrirFormulario(idTarea, preseleccion) {
    var t = idTarea ? D.tarea(idTarea) : null;
    preseleccion = preseleccion || {};

    var cuentas = D.cuentas().map(function (c) {
      return { id: c.id, nombre: c.negocio };
    });
    var proyectos = D.proyectos().map(function (p) {
      return { id: p.id, nombre: p.nombre };
    });

    var cuerpo = "";
    cuerpo += U.campo({
      nombre: "titulo", etiqueta: "Tarea", requerido: true, autofoco: true,
      placeholder: "Renovar dominio de Lumen", valor: t ? t.titulo : ""
    });
    cuerpo += U.campo({
      nombre: "descripcion", etiqueta: "Descripción", tipo: "textarea", filas: 3,
      valor: t ? t.descripcion : ""
    });
    cuerpo += U.campo({
      nombre: "prioridad", etiqueta: "Prioridad", tipo: "select",
      opciones: U.opciones(M.PRIORIDADES), valor: t ? t.prioridad : "media"
    });
    cuerpo += U.campo({
      nombre: "estado", etiqueta: "Estado", tipo: "select",
      opciones: U.opciones(M.ESTADOS_TAREA), valor: t ? t.estado : "pendiente"
    });
    cuerpo += U.campo({
      nombre: "fechaLimite", etiqueta: "Fecha límite", tipo: "date",
      valor: t ? t.fechaLimite : ""
    });
    if (cuentas.length) {
      cuerpo += U.campo({
        nombre: "cuentaId", etiqueta: "Cliente", tipo: "select",
        opciones: U.opciones(cuentas, true, "Sin cliente"),
        valor: t ? t.cuentaId : (preseleccion.cuentaId || "")
      });
    }
    if (proyectos.length) {
      cuerpo += U.campo({
        nombre: "proyectoId", etiqueta: "Proyecto", tipo: "select",
        opciones: U.opciones(proyectos, true, "Sin proyecto"),
        valor: t ? t.proyectoId : (preseleccion.proyectoId || "")
      });
    }

    U.abrirPanel({
      titulo: t ? "Editar tarea" : "Nueva tarea",
      textoGuardar: t ? "Guardar cambios" : "Crear tarea",
      cuerpo: cuerpo,
      alGuardar: function (datos, panel) {
        if (!datos.titulo) {
          panel.querySelector('[name="titulo"]').focus();
          U.brindis("Falta el título de la tarea");
          return false;
        }
        if (t) {
          D.actualizarTarea(t.id, datos);
          U.brindis("Tarea actualizada");
        } else {
          D.crearTarea(datos);
          U.brindis("Tarea creada");
        }
      }
    });
  }

  ZEK.vistas.tareas = {
    render: render,
    abrirFormulario: abrirFormulario
  };
})(window.ZEK);
