/* ==========================================================================
   ZEK OS · Dashboard
   --------------------------------------------------------------------------
   No arranca con gráficos: arranca con lo que hay que hacer hoy. Primero los
   seguimientos vencidos, después las tareas, después el resumen.

   Los números salen de las mismas funciones que usa Finanzas, así que no
   pueden discrepar entre pantallas.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  function render(contenedor) {
    var m = D.metricas();
    var moneda = D.ajustes().monedaDefecto;
    var hayDatos = D.cuentas().length > 0;

    if (!hayDatos) {
      contenedor.innerHTML = bienvenida();
      contenedor.querySelectorAll("[data-nuevo]").forEach(function (b) {
        b.addEventListener("click", function () {
          ZEK.vistas.crm.abrirFormulario(null);
        });
      });
      return;
    }

    // El encabezado no dice "Bienvenido": dice cuánto trabajo hay hoy. Es la
    // primera línea que se lee al abrir el sistema, no se gasta en saludar.
    var seguimientos = D.seguimientosPendientes();
    var vencidos = seguimientos.filter(function (c) {
      return M.diasDesde(c.proximoSeguimientoAt) > 0;
    });
    var tareas = D.tareasPendientes();

    var pendiente = [];
    if (vencidos.length) {
      pendiente.push(vencidos.length + " seguimiento" +
        (vencidos.length === 1 ? "" : "s") + " vencido" +
        (vencidos.length === 1 ? "" : "s"));
    }
    if (seguimientos.length - vencidos.length > 0) {
      pendiente.push((seguimientos.length - vencidos.length) + " agendado" +
        (seguimientos.length - vencidos.length === 1 ? "" : "s"));
    }
    if (tareas.length) {
      pendiente.push(tareas.length + " tarea" +
        (tareas.length === 1 ? "" : "s") + " abierta" +
        (tareas.length === 1 ? "" : "s"));
    }

    var html = U.encabezado({
      rotulo: fechaDeHoy(),
      titulo: "Dashboard",
      descripcion: pendiente.length
        ? "Tenés " + pendiente.join(", ") + "."
        : "Nada vencido ni pendiente. Todo al día.",
      acciones: '<button class="boton boton-primario" data-nuevo>' +
        U.ico("mas") + "Nuevo prospecto</button>"
    });

    html += '<div class="apilado" style="gap:18px">';

    // --- KPIs. Uno solo destacado: el ingreso del mes. Si se destaca todo,
    // no se destaca nada.
    html += '<div class="grid grid-kpi escalonado">';
    html += U.kpi({
      etiqueta: "Ingresos del mes", valor: M.dinero(m.ingresosMes, moneda),
      icono: "grafico", destacado: true,
      pie: m.porCobrar > 0 ? M.dinero(m.porCobrar, moneda) + " por cobrar" : null
    });
    html += U.kpi({
      etiqueta: "Ingresos totales", valor: M.dinero(m.ingresosTotales, moneda),
      icono: "billete"
    });
    html += U.kpi({
      etiqueta: "Prospectos", valor: M.numero(m.prospectos), icono: "objetivo",
      pie: m.nuevos + " sin contactar"
    });
    html += U.kpi({
      etiqueta: "Leads calientes", valor: M.numero(m.calientes), icono: "fuego",
      color: m.calientes > 0 ? "var(--acento-fuerte)" : null,
      pie: "interesados o negociando"
    });
    html += U.kpi({
      etiqueta: "Clientes", valor: M.numero(m.clientes), icono: "usuarios"
    });
    html += U.kpi({
      etiqueta: "Proyectos activos", valor: M.numero(m.proyectosActivos),
      icono: "llave"
    });
    html += U.kpi({
      etiqueta: "Ventas cerradas", valor: M.numero(m.ventas), icono: "tilde"
    });
    html += U.kpi({
      etiqueta: "Conversión", valor: M.porcentaje(m.conversion),
      icono: "documento", pie: "sobre tratos resueltos"
    });
    html += "</div>";

    // --- Trabajo del día, en grilla asimétrica: los seguimientos pesan más
    // que las tareas, y dos columnas iguales dirían que importan lo mismo.
    html += '<div class="grid grid-trabajo">';
    html += panelSeguimientos();
    html += panelTareas();
    html += "</div>";

    html += '<div class="grid grid-2">';
    html += panelProspectosRecientes();
    html += panelActividad();
    html += "</div>";

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor);
  }

  /** "Martes 2 de septiembre" — el rótulo del encabezado. */
  function fechaDeHoy() {
    var texto = new Date().toLocaleDateString("es-AR", {
      weekday: "long", day: "numeric", month: "long"
    });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  /* Pantalla de arranque, la única vez que ZEK OS se ve sin datos. En vez de
     un estado vacío chico, explica el recorrido completo: es la mejor
     oportunidad de que se entienda cómo funciona el sistema. */
  function bienvenida() {
    var pasos = [
      ["objetivo", "Cargás el prospecto", "Instagram, rubro y qué le podrías vender. Quince segundos."],
      ["mensaje", "Registrás cada contacto", "El sistema agenda el próximo seguimiento para que no se pierda."],
      ["tilde", "Cerrás la venta", "En un paso pasa a cliente, se registra la venta y se crea el proyecto."],
      ["grafico", "Ves los números", "Ingresos, conversión y proyectos activos se calculan solos."]
    ];

    var html = '<div class="entrada" style="max-width:760px;margin:8px auto 0">';

    html += '<div class="tarjeta kpi-destacado" style="padding:36px 34px">';
    html += '<p class="etiqueta">ZEK.WEBS · sistema interno</p>';
    html += '<h1 style="margin-top:12px;font-size:30px;max-width:24ch">' +
      "Todo ZEK, en un solo lugar</h1>";
    html += '<p class="mid" style="margin-top:12px;line-height:1.65;max-width:56ch">' +
      "Del primer mensaje a la entrega, sin repartir la información entre " +
      "Instagram, WhatsApp y notas sueltas. Un prospecto y un cliente son la " +
      "misma ficha: cuando cerrás la venta no volvés a cargar nada.</p>";
    html += '<div class="fila" style="margin-top:26px">' +
      '<button class="boton boton-primario" data-nuevo>' + U.ico("mas") +
      "Cargar el primer prospecto</button>" +
      '<a class="boton boton-secundario" href="#/ajustes">' + U.ico("ajustes") +
      "Configurar servicios</a>" +
      "</div>";
    html += "</div>";

    html += '<div class="grid escalonado" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-top:14px">';
    pasos.forEach(function (paso, i) {
      html += '<div class="tarjeta" style="padding:16px">';
      html += '<div class="fila fila-entre" style="margin-bottom:11px">';
      html += '<span class="kpi-icono">' + U.ico(paso[0]) + "</span>";
      html += '<span class="cifra low" style="font-size:15px">0' + (i + 1) + "</span>";
      html += "</div>";
      html += "<h3>" + U.esc(paso[1]) + "</h3>";
      html += '<p class="chico mid" style="margin-top:5px;line-height:1.55">' +
        U.esc(paso[2]) + "</p>";
      html += "</div>";
    });
    html += "</div>";

    html += '<div class="aviso aviso-alerta" style="margin-top:14px">' +
      U.ico("alerta") + "<div>Los datos se guardan en este navegador. " +
      "Desde <strong>Ajustes</strong> podés bajar una copia de seguridad cuando " +
      "quieras, y conviene hacerlo en cuanto tengas clientes reales cargados.</div></div>";

    html += "</div>";
    return html;
  }

  /* --- Seguimientos --------------------------------------------------------
     Es el panel más importante de la pantalla: responde "a quién le escribo
     hoy". Los vencidos van primero y en rojo. */

  function panelSeguimientos() {
    var lista = D.seguimientosPendientes();

    var html = '<div class="tarjeta"><div class="tarjeta-cabecera">' +
      "<h2>Seguimientos</h2>";
    if (lista.length) {
      html += '<span class="etiqueta">' + lista.length + "</span>";
    }
    html += "</div>";

    if (!lista.length) {
      html += '<div class="tarjeta-cuerpo">' + U.vacio(
        "tilde", "Nada pendiente hoy",
        "Cuando registres un contacto se agenda el próximo seguimiento y aparece acá."
      ) + "</div>";
      return html + "</div>";
    }

    html += '<div class="tarjeta-cuerpo" style="padding:6px">';
    lista.slice(0, 7).forEach(function (c) {
      var dias = M.diasDesde(c.proximoSeguimientoAt);
      var vencido = dias > 0;
      html += '<div class="fila-lista" data-cuenta="' + c.id + '">';
      html += '<div style="min-width:0">';
      html += "<div>" + U.esc(c.negocio) + "</div>";
      html += '<div class="chico low">' + U.esc(M.nombreEstado(c.estado)) +
        (c.ultimoContactoAt
          ? " · último contacto " + U.esc(M.relativo(c.ultimoContactoAt)) : "") +
        "</div>";
      html += "</div>";
      html += '<span class="chico" style="flex-shrink:0;color:' +
        (vencido ? "var(--peligro)" : "var(--acento)") + '">' +
        U.esc(vencido ? "vencido " + M.relativo(c.proximoSeguimientoAt)
                      : M.relativo(c.proximoSeguimientoAt)) + "</span>";
      html += "</div>";
    });
    html += "</div>";

    if (lista.length > 7) {
      html += '<div class="tarjeta-cuerpo" style="border-top:1px solid var(--line);padding:12px 16px">' +
        '<a href="#/crm" class="chico">Ver los ' + lista.length + " en el CRM</a></div>";
    }

    return html + "</div>";
  }

  /* --- Tareas --------------------------------------------------------------- */

  function panelTareas() {
    var lista = D.tareasPendientes();

    var html = '<div class="tarjeta"><div class="tarjeta-cabecera">' +
      "<h2>Tareas pendientes</h2>";
    if (lista.length) html += '<span class="etiqueta">' + lista.length + "</span>";
    html += "</div>";

    if (!lista.length) {
      html += '<div class="tarjeta-cuerpo">' + U.vacio(
        "tarea", "Sin tareas pendientes",
        "Todo lo que no querés que se te pase puede vivir en Tareas."
      ) + "</div>";
      return html + "</div>";
    }

    html += '<div class="tarjeta-cuerpo" style="padding:6px">';
    lista.slice(0, 7).forEach(function (t) {
      var vencida = t.fechaLimite && M.diasDesde(t.fechaLimite) > 0;
      var cuenta = t.cuentaId ? D.cuenta(t.cuentaId) : null;
      html += '<div class="fila" style="padding:10px;gap:11px">';
      html += '<input type="checkbox" data-check="' + t.id + '" ' +
        'style="width:16px;height:16px;accent-color:var(--acento);cursor:pointer;flex-shrink:0" ' +
        'aria-label="Completar ' + U.esc(t.titulo) + '">';
      html += '<div style="min-width:0;flex:1">';
      html += '<div class="truncar">' + U.esc(t.titulo) + "</div>";
      html += '<div class="chico" style="color:' +
        (vencida ? "var(--peligro)" : "var(--low)") + '">';
      html += U.esc(M.nombrePrioridad(t.prioridad));
      if (t.fechaLimite) {
        html += " · " + U.esc(M.relativo(t.fechaLimite)) + (vencida ? " (vencida)" : "");
      }
      if (cuenta) html += " · " + U.esc(cuenta.negocio);
      html += "</div></div>";
      html += "</div>";
    });
    html += "</div>";

    if (lista.length > 7) {
      html += '<div class="tarjeta-cuerpo" style="border-top:1px solid var(--line);padding:12px 16px">' +
        '<a href="#/tareas" class="chico">Ver las ' + lista.length + "</a></div>";
    }

    return html + "</div>";
  }

  /* --- Prospectos recientes ------------------------------------------------- */

  function panelProspectosRecientes() {
    var lista = D.cuentas().slice().sort(function (a, b) {
      return b.creadoAt.localeCompare(a.creadoAt);
    }).slice(0, 6);

    var html = '<div class="tarjeta"><div class="tarjeta-cabecera">' +
      "<h2>Prospectos recientes</h2>" +
      '<a href="#/crm" class="chico">Ver todos</a></div>';

    html += '<div class="tarjeta-cuerpo" style="padding:6px">';
    lista.forEach(function (c) {
      html += '<div class="fila-lista" data-cuenta="' + c.id + '">';
      html += '<div style="min-width:0">';
      html += '<div class="truncar">' + U.esc(c.negocio) + "</div>";
      html += '<div class="chico low">' +
        U.esc([c.rubro, c.ciudad].filter(Boolean).join(" · ") ||
              M.relativo(c.creadoAt)) + "</div>";
      html += "</div>";
      html += U.chipEstado(c.estado);
      html += "</div>";
    });
    html += "</div></div>";
    return html;
  }

  /* --- Actividad ------------------------------------------------------------ */

  function panelActividad() {
    var lista = D.actividadesRecientes(8);

    var html = '<div class="tarjeta"><div class="tarjeta-cabecera">' +
      "<h2>Actividad reciente</h2></div>";

    if (!lista.length) {
      html += '<div class="tarjeta-cuerpo">' + U.vacio(
        "reloj", "Sin actividad", "Todo lo que hagas queda registrado acá."
      ) + "</div>";
      return html + "</div>";
    }

    html += '<div class="tarjeta-cuerpo"><div class="timeline">';
    lista.forEach(function (a) {
      var cuenta = a.cuentaId ? D.cuenta(a.cuentaId) : null;
      var destacado = ["venta", "cobro", "proyecto_creado"].indexOf(a.tipo) !== -1;
      html += '<div class="timeline-item' + (destacado ? " destacado" : "") + '">';
      html += '<p class="fecha">' + U.esc(M.fechaHora(a.creadoAt)) + "</p>";
      html += '<p class="texto">' +
        (cuenta ? "<strong>" + U.esc(cuenta.negocio) + "</strong> · " : "") +
        U.esc(a.descripcion) + "</p>";
      html += "</div>";
    });
    html += "</div></div></div>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor) {
    contenedor.querySelectorAll("[data-cuenta]").forEach(function (fila) {
      fila.addEventListener("click", function () {
        var id = this.getAttribute("data-cuenta");
        var c = D.cuenta(id);
        window.location.hash =
          (c && c.estado === "cerrado" ? "#/clientes/" : "#/crm/") + id;
      });
    });

    contenedor.querySelectorAll("[data-check]").forEach(function (caja) {
      caja.addEventListener("change", function () {
        D.actualizarTarea(this.getAttribute("data-check"), { estado: "completada" });
        U.brindis("Tarea completada");
      });
    });
  }

  ZEK.vistas.dashboard = { render: render };
})(window.ZEK);
