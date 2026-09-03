/* ==========================================================================
   ZEK OS · Finanzas
   --------------------------------------------------------------------------
   Separa dos cosas que se mezclan todo el tiempo: lo que vendiste y lo que
   efectivamente cobraste. Por eso cada venta tiene monto y monto cobrado.

   Los gráficos son SVG propio. Una librería de charts para dos gráficos
   simples pesa más que todo el resto de la web junta y además se ve genérica.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  function render(contenedor) {
    var ventas = D.ventas();
    var m = D.metricas();
    var moneda = D.ajustes().monedaDefecto;

    var html = U.encabezado({
      rotulo: "Dinero",
      titulo: "Finanzas",
      descripcion: ventas.length
        ? "Lo que vendiste y lo que efectivamente cobraste, separados. " +
          m.ventas + " venta" + (m.ventas === 1 ? "" : "s") + " registrada" +
          (m.ventas === 1 ? "" : "s") + "."
        : "Cada venta con su estado de cobro, para saber cuánta plata facturaste y cuánta entró.",
      acciones: '<button class="boton boton-primario" data-nueva>' +
        U.ico("mas") + "Registrar venta</button>"
    });

    if (!ventas.length) {
      contenedor.innerHTML = html + '<div class="tarjeta">' + U.vacio(
        "billete",
        "Todavía no registraste ninguna venta",
        "Cuando cierres una venta en el CRM se registra sola acá. También podés cargar una a mano.",
        '<button class="boton boton-primario" data-nueva>' + U.ico("mas") +
        "Registrar venta</button>"
      ) + "</div>";
      conectar(contenedor);
      return;
    }

    html += '<div class="apilado">';

    // --- KPIs. El destacado es el del mes en curso: es el número que se mira
    // todos los días; los acumulados son contexto.
    html += '<div class="grid grid-kpi escalonado">';
    html += U.kpi({
      etiqueta: "Ingresos del mes", valor: M.dinero(m.ingresosMes, moneda),
      icono: "grafico", destacado: true
    });
    html += U.kpi({
      etiqueta: "Ingresos del año", valor: M.dinero(m.ingresosAnio, moneda),
      icono: "calendario"
    });
    html += U.kpi({
      etiqueta: "Ingresos totales", valor: M.dinero(m.ingresosTotales, moneda),
      icono: "billete"
    });
    html += U.kpi({
      etiqueta: "Cobrado", valor: M.dinero(m.cobrado, moneda),
      icono: "tilde", color: "var(--exito)"
    });
    html += U.kpi({
      etiqueta: "Por cobrar", valor: M.dinero(m.porCobrar, moneda),
      icono: "reloj",
      color: m.porCobrar > 0 ? "var(--alerta)" : null,
      pie: m.porCobrar > 0 ? "facturado y sin entrar" : "todo al día"
    });
    html += U.kpi({
      etiqueta: "Ticket promedio", valor: M.dinero(m.ticket, moneda),
      icono: "documento",
      pie: m.ventas + " venta" + (m.ventas === 1 ? "" : "s")
    });
    html += "</div>";

    // --- gráfico de ingresos por mes
    var meses = D.ingresosPorMes(12);
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Ingresos por mes</h2>' +
      '<span class="etiqueta">últimos 12 meses</span></div>';
    html += '<div class="tarjeta-cuerpo">' + graficoBarras(meses, moneda) + "</div>";
    html += "</div>";

    // --- ranking de servicios y tabla
    html += '<div class="grid grid-2">';

    var porServicio = D.ingresosPorServicio();
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Qué servicio genera más</h2></div>';
    html += '<div class="tarjeta-cuerpo">' + rankingServicios(porServicio, moneda) + "</div>";
    html += "</div>";

    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Estado de cobro</h2></div>';
    html += '<div class="tarjeta-cuerpo">' + estadoDeCobro(ventas, moneda) + "</div>";
    html += "</div>";

    html += "</div>";

    // --- tabla de ventas
    html += '<div class="fila fila-entre">';
    html += "<h2>Todas las ventas</h2>";
    html += '<button class="boton boton-secundario boton-chico" data-nueva>' +
      U.ico("mas") + "Registrar venta</button>";
    html += "</div>";
    html += tablaVentas(ventas);

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor);
  }

  /* --- Gráfico de barras ---------------------------------------------------
     SVG con viewBox: escala solo al ancho del contenedor sin JavaScript de
     redimensionado. */

  function graficoBarras(datos, moneda) {
    var ANCHO = 720, ALTO = 190;
    var margenIzq = 8, margenDer = 8, margenSup = 14, margenInf = 26;
    var areaAncho = ANCHO - margenIzq - margenDer;
    var areaAlto = ALTO - margenSup - margenInf;

    var maximo = 0;
    datos.forEach(function (d) { if (d.total > maximo) maximo = d.total; });
    if (maximo === 0) maximo = 1;

    var paso = areaAncho / datos.length;
    var anchoBarra = Math.min(38, paso * 0.56);

    var svg = '<svg viewBox="0 0 ' + ANCHO + " " + ALTO + '" ' +
      'style="width:100%;height:auto;display:block" role="img" ' +
      'aria-label="Ingresos de los últimos 12 meses">';

    // Líneas guía en 0%, 50% y 100% del máximo.
    [0, 0.5, 1].forEach(function (fraccion) {
      var y = margenSup + areaAlto - areaAlto * fraccion;
      svg += '<line x1="' + margenIzq + '" y1="' + y + '" x2="' +
        (ANCHO - margenDer) + '" y2="' + y +
        '" stroke="var(--line)" stroke-width="1"' +
        (fraccion > 0 ? ' stroke-dasharray="3 4"' : "") + "/>";
    });

    datos.forEach(function (d, i) {
      var alturaBarra = d.total > 0
        ? Math.max(3, (d.total / maximo) * areaAlto)
        : 0;
      var x = margenIzq + paso * i + (paso - anchoBarra) / 2;
      var y = margenSup + areaAlto - alturaBarra;

      if (alturaBarra > 0) {
        svg += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' +
          anchoBarra.toFixed(1) + '" height="' + alturaBarra.toFixed(1) +
          '" rx="3" fill="var(--acento)" opacity="0.9">' +
          "<title>" + U.esc(d.etiqueta + ": " + M.dinero(d.total, moneda)) +
          "</title></rect>";
      } else {
        // Un mes sin ventas se marca con una base tenue: dejarlo en blanco
        // haría parecer que falta el dato, no que no hubo ingresos.
        svg += '<rect x="' + x.toFixed(1) + '" y="' +
          (margenSup + areaAlto - 2) + '" width="' + anchoBarra.toFixed(1) +
          '" height="2" rx="1" fill="var(--line-strong)">' +
          "<title>" + U.esc(d.etiqueta + ": sin ingresos") + "</title></rect>";
      }

      svg += '<text x="' + (x + anchoBarra / 2).toFixed(1) + '" y="' +
        (ALTO - 8) + '" text-anchor="middle" fill="var(--low)" ' +
        'font-size="11" font-family="var(--mono)">' + U.esc(d.etiqueta) + "</text>";
    });

    svg += "</svg>";
    return svg;
  }

  function rankingServicios(lista, moneda) {
    if (!lista.length) {
      return '<p class="low chico">Sin datos todavía.</p>';
    }
    var maximo = lista[0].total || 1;
    var html = '<div class="apilado" style="gap:14px">';
    lista.slice(0, 6).forEach(function (s) {
      var porcentaje = (s.total / maximo) * 100;
      html += "<div>";
      html += '<div class="fila fila-entre" style="margin-bottom:6px">';
      html += '<span class="chico">' + U.esc(s.nombre) + "</span>";
      html += '<span class="num">' + U.esc(M.dinero(s.total, moneda)) + "</span>";
      html += "</div>";
      html += '<div class="barra"><span style="--valor:' +
        (porcentaje / 100).toFixed(3) + '"></span></div>';
      html += "</div>";
    });
    html += "</div>";
    return html;
  }

  function estadoDeCobro(ventas, moneda) {
    var grupos = { pagado: 0, parcial: 0, pendiente: 0 };
    ventas.forEach(function (v) {
      grupos[v.estadoPago] = (grupos[v.estadoPago] || 0) + (Number(v.monto) || 0);
    });
    var total = grupos.pagado + grupos.parcial + grupos.pendiente;
    if (total === 0) return '<p class="low chico">Sin datos todavía.</p>';

    var colores = {
      pagado: "var(--exito)",
      parcial: "var(--alerta)",
      pendiente: "var(--low)"
    };

    // Barra apilada: una sola línea dice de un vistazo cuánto está cobrado.
    var html = '<div style="display:flex;height:10px;border-radius:99px;overflow:hidden;background:var(--sunk)">';
    ["pagado", "parcial", "pendiente"].forEach(function (clave) {
      if (!grupos[clave]) return;
      html += '<div style="width:' + ((grupos[clave] / total) * 100).toFixed(2) +
        "%;background:" + colores[clave] + '"></div>';
    });
    html += "</div>";

    html += '<div class="apilado" style="gap:9px;margin-top:16px">';
    ["pagado", "parcial", "pendiente"].forEach(function (clave) {
      html += '<div class="fila fila-entre">';
      html += '<span class="fila chico" style="gap:8px">' +
        '<span style="width:7px;height:7px;border-radius:99px;background:' +
        colores[clave] + '"></span>' + U.esc(M.nombreEstadoPago(clave)) + "</span>";
      html += '<span class="num">' + U.esc(M.dinero(grupos[clave], moneda)) + "</span>";
      html += "</div>";
    });
    html += "</div>";
    return html;
  }

  function tablaVentas(ventas) {
    var lista = ventas.slice().sort(function (a, b) {
      return b.fecha.localeCompare(a.fecha);
    });

    var html = '<div class="tabla-caja"><table class="tabla"><thead><tr>' +
      "<th>Fecha</th><th>Cliente</th><th>Servicio</th><th>Monto</th>" +
      "<th>Cobrado</th><th>Método</th><th>Estado</th></tr></thead><tbody>";

    lista.forEach(function (v) {
      var cuenta = D.cuenta(v.cuentaId);
      html += '<tr data-venta="' + v.id + '">';
      html += '<td class="num">' + U.esc(M.fechaLarga(v.fecha)) + "</td>";
      html += '<td class="celda-principal">' +
        U.esc(cuenta ? cuenta.negocio : "—") + "</td>";
      html += '<td class="chico mid">' +
        U.esc(v.servicioId ? D.nombreServicio(v.servicioId) : "—") + "</td>";
      html += '<td class="num">' + U.esc(M.dinero(v.monto, v.moneda)) + "</td>";
      html += '<td class="num">' + U.esc(M.dinero(v.montoCobrado, v.moneda)) + "</td>";
      html += '<td class="chico mid">' + U.esc(M.nombreMetodoPago(v.metodoPago)) + "</td>";
      html += "<td>" + U.chipPago(v.estadoPago) + "</td>";
      html += "</tr>";
    });

    html += "</tbody></table></div>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor) {
    contenedor.querySelectorAll("[data-nueva]").forEach(function (boton) {
      boton.addEventListener("click", function () { abrirFormulario(null); });
    });
    contenedor.querySelectorAll("[data-venta]").forEach(function (fila) {
      fila.addEventListener("click", function () {
        abrirFormulario(this.getAttribute("data-venta"));
      });
    });
  }

  /* --- Formulario ---------------------------------------------------------- */

  function abrirFormulario(idVenta, cuentaPreseleccionada) {
    var v = idVenta ? D.venta(idVenta) : null;
    var servicios = D.serviciosActivos();
    var ajustes = D.ajustes();

    var cuentas = D.cuentas().map(function (c) {
      return { id: c.id, nombre: c.negocio };
    });
    if (!cuentas.length) {
      U.brindis("Primero cargá un prospecto en el CRM");
      return;
    }

    var proyectosCuenta = D.proyectos().map(function (p) {
      return { id: p.id, nombre: p.nombre };
    });

    var cuerpo = "";
    cuerpo += U.campo({
      nombre: "cuentaId", etiqueta: "Cliente", tipo: "select", opciones: cuentas,
      valor: v ? v.cuentaId : (cuentaPreseleccionada || cuentas[0].id)
    });
    cuerpo += U.campo({
      nombre: "servicioId", etiqueta: "Servicio", tipo: "select",
      opciones: U.opciones(servicios, true, "Sin definir"),
      valor: v ? v.servicioId : ""
    });
    cuerpo += U.campo({
      nombre: "monto", etiqueta: "Monto", tipo: "number", paso: "1000", min: 0,
      requerido: true, autofoco: true, valor: v ? v.monto : ""
    });
    cuerpo += U.campo({
      nombre: "moneda", etiqueta: "Moneda", tipo: "select",
      opciones: U.opciones(M.MONEDAS), valor: v ? v.moneda : ajustes.monedaDefecto
    });
    cuerpo += U.campo({
      nombre: "fecha", etiqueta: "Fecha", tipo: "date",
      valor: v ? v.fecha : M.hoyISO()
    });
    cuerpo += U.campo({
      nombre: "metodoPago", etiqueta: "Método de pago", tipo: "select",
      opciones: U.opciones(M.METODOS_PAGO), valor: v ? v.metodoPago : "transferencia"
    });
    cuerpo += U.campo({
      nombre: "estadoPago", etiqueta: "Estado del pago", tipo: "select",
      opciones: U.opciones(M.ESTADOS_PAGO), valor: v ? v.estadoPago : "pendiente"
    });
    cuerpo += U.campo({
      nombre: "montoCobrado", etiqueta: "Monto ya cobrado", tipo: "number",
      paso: "1000", min: 0, valor: v ? v.montoCobrado : "",
      ayuda: "Solo hace falta si el pago es parcial. Si marcás Pagado se completa solo."
    });
    if (proyectosCuenta.length) {
      cuerpo += U.campo({
        nombre: "proyectoId", etiqueta: "Proyecto", tipo: "select",
        opciones: U.opciones(proyectosCuenta, true, "Sin proyecto"),
        valor: v ? v.proyectoId : ""
      });
    }
    cuerpo += U.campo({
      nombre: "notas", etiqueta: "Notas", tipo: "textarea", filas: 2,
      valor: v ? v.notas : ""
    });

    U.abrirPanel({
      titulo: v ? "Editar venta" : "Registrar venta",
      textoGuardar: v ? "Guardar cambios" : "Registrar",
      cuerpo: cuerpo,
      alMontar: function (panel) {
        if (!v) return;
        var pie = panel.querySelector(".panel-pie");
        var borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "boton boton-peligro";
        borrar.style.flex = "0 0 auto";
        borrar.innerHTML = U.ico("basura");
        borrar.setAttribute("aria-label", "Eliminar venta");
        borrar.addEventListener("click", function () {
          U.cerrarPanel();
          U.confirmar({
            titulo: "Eliminar venta",
            mensaje: "Se borra el registro de " + M.dinero(v.monto, v.moneda) +
              ". Los totales se recalculan.",
            textoConfirmar: "Eliminar",
            peligroso: true,
            alConfirmar: function () {
              D.eliminarVenta(v.id);
              U.brindis("Venta eliminada");
            }
          });
        });
        pie.insertBefore(borrar, pie.firstChild);
      },
      alGuardar: function (datos, panel) {
        if (!datos.monto) {
          panel.querySelector('[name="monto"]').focus();
          U.brindis("Falta el monto");
          return false;
        }
        if (v) {
          D.actualizarVenta(v.id, datos);
          U.brindis("Venta actualizada");
        } else {
          D.crearVenta(datos);
          U.brindis("Venta registrada");
        }
      }
    });
  }

  ZEK.vistas.finanzas = {
    render: render,
    abrirFormulario: abrirFormulario
  };
})(window.ZEK);
