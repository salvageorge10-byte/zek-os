/* ==========================================================================
   ZEK OS · ficha de cuenta
   --------------------------------------------------------------------------
   La misma ficha sirve para un prospecto y para un cliente, porque son la
   misma fila. Lo único que cambia es que un cliente ya tiene pagos y
   proyectos que mostrar.

   La timeline arranca el día que lo cargaste como prospecto y no se corta
   nunca: eso es lo que se gana con no duplicar la ficha al cerrar la venta.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  var pestanaActiva = "resumen";

  var PESTANAS = [
    { id: "resumen", nombre: "Resumen" },
    { id: "proyectos", nombre: "Proyectos" },
    { id: "pagos", nombre: "Pagos" },
    { id: "tareas", nombre: "Tareas" },
    { id: "notas", nombre: "Notas" },
    { id: "historial", nombre: "Historial" }
  ];

  function render(contenedor, idCuenta, volverA) {
    var c = D.cuenta(idCuenta);

    if (!c) {
      contenedor.innerHTML = '<div class="tarjeta">' + U.vacio(
        "alerta", "Esa ficha ya no existe",
        "Puede que la hayas eliminado. Volvé al listado para seguir."
      ) + "</div>";
      return;
    }

    var esCliente = c.estado === "cerrado";
    var html = '<div class="apilado entrada">';

    // --- volver
    html += '<div><a href="' + U.esc(volverA) + '" class="fila chico low" ' +
      'style="gap:6px;width:fit-content">' +
      '<span style="transform:rotate(180deg);display:flex">' + U.ico("chevron") +
      "</span>Volver</a></div>";

    // --- cabecera
    html += '<div class="tarjeta"><div class="tarjeta-cuerpo">';
    html += '<div class="fila fila-entre" style="align-items:flex-start">';

    html += "<div style='min-width:0'>";
    html += '<div class="fila" style="gap:10px">';
    html += "<h1>" + U.esc(c.negocio) + "</h1>";
    html += U.chipEstado(c.estado);
    html += "</div>";

    var sub = [];
    if (c.rubro) sub.push(c.rubro);
    if (c.ciudad) sub.push(c.ciudad);
    if (c.nombreContacto) sub.push(c.nombreContacto);
    if (sub.length) {
      html += '<p class="mid chico" style="margin-top:5px">' +
        U.esc(sub.join(" · ")) + "</p>";
    }

    if (c.etiquetas && c.etiquetas.length) {
      html += '<div class="fila" style="gap:6px;margin-top:10px">';
      c.etiquetas.forEach(function (e) {
        html += '<span class="etiqueta-tag">' + U.esc(e) + "</span>";
      });
      html += "</div>";
    }
    html += "</div>";

    html += '<div class="fila">';
    html += '<button class="boton boton-secundario boton-chico" data-editar>' +
      U.ico("lapiz") + "Editar</button>";
    if (!esCliente && c.estado !== "perdido") {
      html += '<button class="boton boton-primario boton-chico" data-cerrar-venta>' +
        U.ico("tilde") + "Cerrar venta</button>";
    }
    html += "</div>";
    html += "</div>";

    // --- accesos de contacto: links directos, sin integraciones inventadas
    var accesos = [];
    if (c.instagram) {
      accesos.push('<a class="boton boton-secundario boton-chico" target="_blank" ' +
        'rel="noreferrer" href="' + U.esc(U.enlaceInstagram(c.instagram)) + '">' +
        U.ico("instagram") + "@" + U.esc(c.instagram) + "</a>");
    }
    if (c.whatsapp) {
      accesos.push('<a class="boton boton-secundario boton-chico" target="_blank" ' +
        'rel="noreferrer" href="' + U.esc(U.enlaceWhatsapp(c.whatsapp)) + '">' +
        U.ico("mensaje") + "WhatsApp</a>");
    }
    if (c.sitioWebUrl) {
      accesos.push('<a class="boton boton-secundario boton-chico" target="_blank" ' +
        'rel="noreferrer" href="' + U.esc(M.urlConEsquema(c.sitioWebUrl)) + '">' +
        U.ico("enlace") + "Web actual</a>");
    }
    if (c.demoUrl) {
      accesos.push('<a class="boton boton-secundario boton-chico" target="_blank" ' +
        'rel="noreferrer" href="' + U.esc(M.urlConEsquema(c.demoUrl)) + '">' +
        U.ico("enlace") + "Demo</a>");
    }
    if (c.email) {
      accesos.push('<a class="boton boton-secundario boton-chico" href="mailto:' +
        U.esc(c.email) + '">' + U.ico("inbox") + "Email</a>");
    }
    if (accesos.length) {
      html += '<div class="fila" style="margin-top:16px">' + accesos.join("") + "</div>";
    }

    html += "</div></div>";

    // --- barra de acción rápida del pipeline
    if (!esCliente) {
      html += '<div class="tarjeta"><div class="tarjeta-cuerpo">';
      html += '<div class="fila fila-entre">';
      html += '<div class="fila">';
      html += '<span class="etiqueta">Estado</span>';
      html += '<select class="campo" id="ficha-estado" style="width:auto">';
      M.ESTADOS.forEach(function (e) {
        html += '<option value="' + e.id + '"' +
          (c.estado === e.id ? " selected" : "") + ">" + U.esc(e.nombre) + "</option>";
      });
      html += "</select>";
      html += '<button class="boton boton-secundario boton-chico" data-contacto>' +
        U.ico("mensaje") + "Registrar contacto</button>";
      html += "</div>";
      html += '<div class="fila chico mid">';
      html += "<span>Último contacto: " +
        U.esc(c.ultimoContactoAt ? M.relativo(c.ultimoContactoAt) : "nunca") + "</span>";
      html += "</div>";
      html += "</div>";
      html += "</div></div>";
    }

    // --- pestañas
    html += '<div class="tarjeta">';
    html += '<div class="pestanas">';
    PESTANAS.forEach(function (p) {
      html += '<button class="pestana ' + (pestanaActiva === p.id ? "activa" : "") +
        '" data-pestana="' + p.id + '">' + U.esc(p.nombre) + "</button>";
    });
    html += "</div>";
    html += '<div class="tarjeta-cuerpo">' + contenidoPestana(c) + "</div>";
    html += "</div>";

    // --- eliminar
    html += '<div class="fila" style="justify-content:flex-end">' +
      '<button class="boton boton-peligro boton-chico" data-eliminar>' +
      U.ico("basura") + "Eliminar ficha</button></div>";

    html += "</div>";
    contenedor.innerHTML = html;

    conectar(contenedor, c, volverA);
  }

  /* --- Contenido de cada pestaña ------------------------------------------- */

  function contenidoPestana(c) {
    if (pestanaActiva === "resumen") return pestanaResumen(c);
    if (pestanaActiva === "proyectos") return pestanaProyectos(c);
    if (pestanaActiva === "pagos") return pestanaPagos(c);
    if (pestanaActiva === "tareas") return pestanaTareas(c);
    if (pestanaActiva === "notas") return pestanaNotas(c);
    return pestanaHistorial(c);
  }

  function dato(etiqueta, valor, clase) {
    return "<div><p class='etiqueta'>" + U.esc(etiqueta) + "</p>" +
      "<p class='" + (clase || "") + "' style='margin-top:4px'>" +
      (valor || "<span class='low'>—</span>") + "</p></div>";
  }

  function pestanaResumen(c) {
    var html = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">';
    html += dato("Servicio de interés",
      c.servicioId ? U.esc(D.nombreServicio(c.servicioId)) : null);
    html += dato("Precio estimado",
      c.precioEstimado !== null
        ? "<span class='num'>" + U.esc(M.dinero(c.precioEstimado, c.moneda)) + "</span>"
        : null);
    html += dato("Creado", U.esc(M.fechaLarga(c.creadoAt)));
    html += dato("Último contacto",
      c.ultimoContactoAt ? U.esc(M.fechaLarga(c.ultimoContactoAt)) : null);

    if (c.estado !== "cerrado" && c.estado !== "perdido") {
      var atrasado = c.proximoSeguimientoAt && M.diasDesde(c.proximoSeguimientoAt) > 0;
      html += dato("Próximo seguimiento",
        c.proximoSeguimientoAt
          ? "<span style='color:" + (atrasado ? "var(--peligro)" : "var(--hi)") + "'>" +
            U.esc(M.fechaLarga(c.proximoSeguimientoAt)) + " · " +
            U.esc(M.relativo(c.proximoSeguimientoAt)) + "</span>"
          : null);
    }
    if (c.clienteDesde) {
      html += dato("Cliente desde", U.esc(M.fechaLarga(c.clienteDesde)));
    }
    if (c.estado === "perdido" && c.motivoPerdida) {
      html += dato("Motivo de la pérdida", U.esc(c.motivoPerdida));
    }
    html += "</div>";

    if (c.notas) {
      html += '<div style="margin-top:22px"><p class="etiqueta">Notas</p>' +
        '<p class="mid" style="margin-top:8px;white-space:pre-wrap;line-height:1.6">' +
        U.esc(c.notas) + "</p></div>";
    }

    // Resumen de plata: solo aparece cuando hay algo que resumir.
    var ventas = D.ventasDe(c.id);
    if (ventas.length) {
      var total = 0, cobrado = 0;
      ventas.forEach(function (v) {
        total += Number(v.monto) || 0;
        cobrado += Number(v.montoCobrado) || 0;
      });
      html += '<div class="grid grid-kpi" style="margin-top:22px">';
      html += '<div class="tarjeta kpi"><p class="etiqueta">Facturado</p>' +
        '<p class="cifra valor">' + U.esc(M.dinero(total, ventas[0].moneda)) + "</p></div>";
      html += '<div class="tarjeta kpi"><p class="etiqueta">Cobrado</p>' +
        '<p class="cifra valor" style="color:var(--exito)">' +
        U.esc(M.dinero(cobrado, ventas[0].moneda)) + "</p></div>";
      html += '<div class="tarjeta kpi"><p class="etiqueta">Por cobrar</p>' +
        '<p class="cifra valor" style="color:' +
        (total - cobrado > 0 ? "var(--alerta)" : "var(--mid)") + '">' +
        U.esc(M.dinero(total - cobrado, ventas[0].moneda)) + "</p></div>";
      html += "</div>";
    }

    return html;
  }

  function pestanaProyectos(c) {
    var lista = D.proyectosDe(c.id);
    if (!lista.length) {
      return U.vacio("llave", "Sin proyectos",
        "Cuando cierres la venta se crea el proyecto, o podés agregarlo a mano.",
        '<button class="boton boton-secundario" data-nuevo-proyecto>' +
        U.ico("mas") + "Nuevo proyecto</button>");
    }

    var html = '<div class="apilado">';
    lista.forEach(function (p) {
      html += '<div class="tarjeta interactiva" data-proyecto="' + p.id + '">' +
        '<div class="tarjeta-cuerpo">';
      html += '<div class="fila fila-entre">';
      html += "<div><strong>" + U.esc(p.nombre) + "</strong>" +
        '<p class="chico low" style="margin-top:3px">' +
        U.esc(p.servicioId ? D.nombreServicio(p.servicioId) : "Sin servicio") +
        (p.fechaEntrega ? " · entrega " + U.esc(M.fechaLarga(p.fechaEntrega)) : "") +
        "</p></div>";
      html += U.chipEstadoProyecto(p.estado);
      html += "</div>";
      html += '<div class="fila" style="margin-top:12px;gap:12px">';
      html += '<div class="barra" style="flex:1"><span style="--valor:' +
        (p.progreso / 100) + '"></span></div>';
      html += '<span class="num low">' + p.progreso + "%</span>";
      html += "</div>";
      html += "</div></div>";
    });
    html += '<button class="boton boton-secundario" data-nuevo-proyecto>' +
      U.ico("mas") + "Nuevo proyecto</button>";
    html += "</div>";
    return html;
  }

  function pestanaPagos(c) {
    var lista = D.ventasDe(c.id).sort(function (a, b) {
      return b.fecha.localeCompare(a.fecha);
    });

    if (!lista.length) {
      return U.vacio("billete", "Sin pagos registrados",
        "Al cerrar la venta se registra sola. También podés cargar un pago a mano.",
        '<button class="boton boton-secundario" data-nueva-venta>' +
        U.ico("mas") + "Registrar pago</button>");
    }

    var html = '<div class="tabla-caja"><table class="tabla"><thead><tr>' +
      "<th>Fecha</th><th>Servicio</th><th>Monto</th><th>Cobrado</th>" +
      "<th>Método</th><th>Estado</th></tr></thead><tbody>";
    lista.forEach(function (v) {
      html += '<tr data-venta="' + v.id + '">';
      html += '<td class="num">' + U.esc(M.fechaLarga(v.fecha)) + "</td>";
      html += '<td class="chico mid">' +
        U.esc(v.servicioId ? D.nombreServicio(v.servicioId) : "—") + "</td>";
      html += '<td class="num celda-principal">' +
        U.esc(M.dinero(v.monto, v.moneda)) + "</td>";
      html += '<td class="num">' + U.esc(M.dinero(v.montoCobrado, v.moneda)) + "</td>";
      html += '<td class="chico mid">' + U.esc(M.nombreMetodoPago(v.metodoPago)) + "</td>";
      html += "<td>" + U.chipPago(v.estadoPago) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    html += '<div style="margin-top:14px">' +
      '<button class="boton boton-secundario" data-nueva-venta>' +
      U.ico("mas") + "Registrar pago</button></div>";
    return html;
  }

  function pestanaTareas(c) {
    var lista = D.tareasDe(c.id);
    if (!lista.length) {
      return U.vacio("tarea", "Sin tareas",
        "Todo lo que tengas que hacer por este cliente puede vivir acá.",
        '<button class="boton boton-secundario" data-nueva-tarea>' +
        U.ico("mas") + "Nueva tarea</button>");
    }

    var html = '<div class="apilado">';
    lista.forEach(function (t) {
      var vencida = t.fechaLimite && M.diasDesde(t.fechaLimite) > 0 &&
        t.estado !== "completada";
      html += '<div class="fila fila-entre tarjeta" style="padding:11px 14px">';
      html += '<div class="fila" style="gap:10px;min-width:0">';
      html += '<input type="checkbox" data-tarea-check="' + t.id + '"' +
        (t.estado === "completada" ? " checked" : "") +
        ' style="width:16px;height:16px;accent-color:var(--acento);cursor:pointer">';
      html += "<div style='min-width:0'><div" +
        (t.estado === "completada"
          ? " style='text-decoration:line-through;color:var(--low)'" : "") +
        ">" + U.esc(t.titulo) + "</div>";
      if (t.fechaLimite) {
        html += "<div class='chico' style='color:" +
          (vencida ? "var(--peligro)" : "var(--low)") + "'>" +
          U.esc(M.fechaLarga(t.fechaLimite)) + "</div>";
      }
      html += "</div></div>";
      html += U.chipPrioridad(t.prioridad);
      html += "</div>";
    });
    html += '<button class="boton boton-secundario" data-nueva-tarea>' +
      U.ico("mas") + "Nueva tarea</button>";
    html += "</div>";
    return html;
  }

  function pestanaNotas(c) {
    var lista = D.notasDe(c.id);
    var html = '<form class="fila" data-form-nota style="margin-bottom:18px;gap:8px">' +
      '<input class="campo" name="contenido" style="flex:1" ' +
      'placeholder="Escribí una nota y presioná Enter…">' +
      '<button class="boton boton-primario" type="submit">Agregar</button></form>';

    if (!lista.length) {
      html += '<p class="low chico">Todavía no hay notas con fecha. Sirven para ' +
        'dejar registro de lo que te dijeron y cuándo.</p>';
      return html;
    }

    html += '<div class="apilado">';
    lista.forEach(function (n) {
      html += '<div class="tarjeta" style="padding:12px 14px">';
      html += '<div class="fila fila-entre" style="align-items:flex-start">';
      html += '<p style="white-space:pre-wrap;flex:1;min-width:0">' +
        U.esc(n.contenido) + "</p>";
      html += '<button class="boton boton-fantasma boton-icono" data-borrar-nota="' +
        n.id + '" aria-label="Borrar nota">' + U.ico("basura") + "</button>";
      html += "</div>";
      html += '<p class="num low" style="margin-top:6px">' +
        U.esc(M.fechaHora(n.creadoAt)) + "</p>";
      html += "</div>";
    });
    html += "</div>";
    return html;
  }

  function pestanaHistorial(c) {
    var lista = D.actividadesDe(c.id);
    if (!lista.length) {
      return U.vacio("reloj", "Sin actividad", "Todavía no pasó nada con esta ficha.");
    }

    var destacados = ["venta", "cuenta_creada", "proyecto_creado", "cobro"];
    var html = '<div class="timeline">';
    lista.forEach(function (a) {
      html += '<div class="timeline-item' +
        (destacados.indexOf(a.tipo) !== -1 ? " destacado" : "") + '">';
      html += '<p class="fecha">' + U.esc(M.fechaHora(a.creadoAt)) + "</p>";
      html += '<p class="texto">' + U.esc(a.descripcion) + "</p>";
      html += "</div>";
    });
    html += "</div>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor, c, volverA) {
    contenedor.querySelectorAll("[data-pestana]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        pestanaActiva = this.getAttribute("data-pestana");
        ZEK.app.repintar();
      });
    });

    var botonEditar = contenedor.querySelector("[data-editar]");
    if (botonEditar) {
      botonEditar.addEventListener("click", function () {
        ZEK.vistas.crm.abrirFormulario(c.id);
      });
    }

    var botonCerrar = contenedor.querySelector("[data-cerrar-venta]");
    if (botonCerrar) {
      botonCerrar.addEventListener("click", function () {
        ZEK.vistas.crm.abrirCierre(c.id);
      });
    }

    var selEstado = contenedor.querySelector("#ficha-estado");
    if (selEstado) {
      selEstado.addEventListener("change", function () {
        if (this.value === "cerrado") {
          ZEK.vistas.crm.abrirCierre(c.id);
          this.value = c.estado;
          return;
        }
        ZEK.vistas.crm.cambiarEstado(c.id, this.value);
      });
    }

    var botonContacto = contenedor.querySelector("[data-contacto]");
    if (botonContacto) {
      botonContacto.addEventListener("click", function () {
        abrirRegistroContacto(c.id);
      });
    }

    var botonEliminar = contenedor.querySelector("[data-eliminar]");
    if (botonEliminar) {
      botonEliminar.addEventListener("click", function () {
        U.confirmar({
          titulo: "Eliminar " + c.negocio,
          mensaje: "Se borra la ficha con sus proyectos, pagos, tareas, notas e " +
            "historial. No se puede deshacer.",
          textoConfirmar: "Eliminar",
          peligroso: true,
          alConfirmar: function () {
            D.eliminarCuenta(c.id);
            U.brindis("Ficha eliminada");
            window.location.hash = volverA;
          }
        });
      });
    }

    // --- pestaña proyectos
    var nuevoProyecto = contenedor.querySelector("[data-nuevo-proyecto]");
    if (nuevoProyecto) {
      nuevoProyecto.addEventListener("click", function () {
        ZEK.vistas.proyectos.abrirFormulario(null, c.id);
      });
    }
    contenedor.querySelectorAll("[data-proyecto]").forEach(function (fila) {
      fila.addEventListener("click", function () {
        ZEK.vistas.proyectos.abrirFormulario(this.getAttribute("data-proyecto"));
      });
    });

    // --- pestaña pagos
    var nuevaVenta = contenedor.querySelector("[data-nueva-venta]");
    if (nuevaVenta) {
      nuevaVenta.addEventListener("click", function () {
        ZEK.vistas.finanzas.abrirFormulario(null, c.id);
      });
    }
    contenedor.querySelectorAll("[data-venta]").forEach(function (fila) {
      fila.addEventListener("click", function () {
        ZEK.vistas.finanzas.abrirFormulario(this.getAttribute("data-venta"));
      });
    });

    // --- pestaña tareas
    var nuevaTarea = contenedor.querySelector("[data-nueva-tarea]");
    if (nuevaTarea) {
      nuevaTarea.addEventListener("click", function () {
        ZEK.vistas.tareas.abrirFormulario(null, { cuentaId: c.id });
      });
    }
    contenedor.querySelectorAll("[data-tarea-check]").forEach(function (caja) {
      caja.addEventListener("change", function () {
        D.actualizarTarea(this.getAttribute("data-tarea-check"), {
          estado: this.checked ? "completada" : "pendiente"
        });
      });
    });

    // --- pestaña notas
    var formNota = contenedor.querySelector("[data-form-nota]");
    if (formNota) {
      formNota.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var entrada = this.querySelector('[name="contenido"]');
        var texto = entrada.value.trim();
        if (!texto) return;
        D.crearNota({ cuentaId: c.id, contenido: texto });
        U.brindis("Nota agregada");
      });
    }
    contenedor.querySelectorAll("[data-borrar-nota]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        D.eliminarNota(this.getAttribute("data-borrar-nota"));
      });
    });
  }

  /* --- Registrar contacto --------------------------------------------------
     El seguimiento es el campo que evita que un prospecto se pierda: cada vez
     que registrás contacto, el sistema insiste con la próxima fecha. */

  function abrirRegistroContacto(idCuenta) {
    var c = D.cuenta(idCuenta);
    U.abrirPanel({
      titulo: "Registrar contacto",
      textoGuardar: "Registrar",
      cuerpo:
        '<p class="mid chico" style="margin-bottom:16px">' + U.esc(c.negocio) +
        ". Se marca el contacto de hoy y se agenda el próximo seguimiento.</p>" +
        U.campo({
          nombre: "dias", etiqueta: "Próximo seguimiento", tipo: "select",
          opciones: [
            { id: "2", nombre: "En 2 días" },
            { id: "3", nombre: "En 3 días" },
            { id: "7", nombre: "En 1 semana" },
            { id: "14", nombre: "En 2 semanas" },
            { id: "30", nombre: "En 1 mes" },
            { id: "", nombre: "Sin seguimiento" }
          ],
          valor: "3"
        }) +
        U.campo({
          nombre: "nota", etiqueta: "Qué pasó", tipo: "textarea", filas: 3,
          placeholder: "Le mandé la demo, quedó en responder el lunes…"
        }),
      alGuardar: function (datos) {
        var dias = datos.dias === "" ? null : Number(datos.dias);
        D.marcarContacto(idCuenta, dias);
        if (datos.nota) D.crearNota({ cuentaId: idCuenta, contenido: datos.nota });
        U.brindis("Contacto registrado");
      }
    });
  }

  ZEK.vistas.ficha = {
    render: render,
    irAPestana: function (id) { pestanaActiva = id; }
  };
})(window.ZEK);
