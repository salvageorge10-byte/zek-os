/* ==========================================================================
   ZEK OS · Clientes
   --------------------------------------------------------------------------
   Un cliente es una cuenta con la venta cerrada. No hay tabla aparte ni datos
   duplicados: esta vista es el mismo listado filtrado, con las columnas que
   solo importan cuando ya hay plata de por medio.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  var busqueda = "";

  function render(contenedor) {
    var clientes = D.cuentas().filter(function (c) {
      return c.estado === "cerrado";
    });

    if (busqueda) {
      var t = busqueda.toLowerCase();
      clientes = clientes.filter(function (c) {
        return [c.negocio, c.nombreContacto, c.ciudad, c.rubro]
          .join(" ").toLowerCase().indexOf(t) !== -1;
      });
    }

    clientes.sort(function (a, b) {
      return (b.clienteDesde || "").localeCompare(a.clienteDesde || "");
    });

    var todosLosClientes = D.cuentas().filter(function (c) {
      return c.estado === "cerrado";
    });
    var totalClientes = todosLosClientes.length;

    // Lo facturado y lo pendiente de cobro de toda la cartera: es el dato que
    // justifica entrar a esta pantalla en vez de al CRM.
    var facturado = 0, porCobrar = 0;
    todosLosClientes.forEach(function (c) {
      D.ventasDe(c.id).forEach(function (v) {
        facturado += Number(v.monto) || 0;
        porCobrar += (Number(v.monto) || 0) - (Number(v.montoCobrado) || 0);
      });
    });
    var moneda = D.ajustes().monedaDefecto;

    var html = U.encabezado({
      rotulo: "Cartera",
      titulo: "Clientes",
      descripcion: totalClientes
        ? totalClientes + " cliente" + (totalClientes === 1 ? "" : "s") + " · " +
          M.dinero(facturado, moneda) + " facturado" +
          (porCobrar > 0 ? " · " + M.dinero(porCobrar, moneda) + " por cobrar" : "")
        : "Los prospectos con la venta cerrada, con su historial completo desde el primer contacto."
    });

    if (totalClientes === 0) {
      contenedor.innerHTML = html + '<div class="tarjeta">' + U.vacio(
        "usuarios",
        "Todavía no tenés clientes",
        "Cuando cierres una venta en el CRM, ese prospecto pasa a cliente automáticamente y aparece acá con todo su historial."
      ) + "</div>";
      return;
    }

    html += '<div class="apilado">';

    html += '<div class="fila">';
    html += '<div class="busqueda" style="width:260px">' + U.ico("buscar") +
      '<input class="campo" type="search" id="cli-buscar" placeholder="Buscar cliente…" value="' +
      U.esc(busqueda) + '"></div>';
    html += "</div>";

    if (!clientes.length) {
      html += '<div class="tarjeta">' + U.vacio(
        "buscar", "Ningún cliente coincide", "Probá con otro texto."
      ) + "</div>";
    } else {
      html += '<div class="grid grid-2 escalonado">';
      clientes.forEach(function (c) {
        html += tarjetaCliente(c);
      });
      html += "</div>";
    }

    html += "</div>";
    contenedor.innerHTML = html;

    var buscar = contenedor.querySelector("#cli-buscar");
    if (buscar) {
      buscar.addEventListener("input", function () {
        busqueda = this.value;
        var posicion = this.selectionStart;
        ZEK.app.repintar();
        var nuevo = document.querySelector("#cli-buscar");
        if (nuevo) {
          nuevo.focus();
          nuevo.setSelectionRange(posicion, posicion);
        }
      });
    }

    contenedor.querySelectorAll("[data-cliente]").forEach(function (tarjeta) {
      tarjeta.addEventListener("click", function () {
        window.location.hash = "#/clientes/" + this.getAttribute("data-cliente");
      });
    });
  }

  function tarjetaCliente(c) {
    var ventas = D.ventasDe(c.id);
    var proyectos = D.proyectosDe(c.id);
    var tareasAbiertas = D.tareasDe(c.id).filter(function (t) {
      return t.estado !== "completada";
    });

    var facturado = 0, cobrado = 0;
    ventas.forEach(function (v) {
      facturado += Number(v.monto) || 0;
      cobrado += Number(v.montoCobrado) || 0;
    });
    var porCobrar = facturado - cobrado;

    var activos = proyectos.filter(function (p) {
      return M.PROYECTOS_ACTIVOS.indexOf(p.estado) !== -1;
    });

    var html = '<article class="tarjeta interactiva" data-cliente="' + c.id + '">';
    html += '<div class="tarjeta-cuerpo">';

    html += '<div class="fila fila-entre" style="align-items:flex-start">';
    html += "<div style='min-width:0'>";
    html += "<h3>" + U.esc(c.negocio) + "</h3>";
    html += '<p class="chico low" style="margin-top:3px">' +
      U.esc([c.rubro, c.ciudad].filter(Boolean).join(" · ") || "Sin datos") + "</p>";
    html += "</div>";
    html += '<span class="chico low">desde ' +
      U.esc(M.fechaLarga(c.clienteDesde)) + "</span>";
    html += "</div>";

    html += '<div class="fila" style="margin-top:16px;gap:22px">';
    html += "<div><p class='etiqueta'>Facturado</p><p class='cifra' " +
      "style='font-size:18px;margin-top:5px'>" +
      U.esc(M.dinero(facturado, c.moneda)) + "</p></div>";
    if (porCobrar > 0) {
      html += "<div><p class='etiqueta'>Por cobrar</p><p class='cifra' " +
        "style='font-size:18px;margin-top:5px;color:var(--alerta)'>" +
        U.esc(M.dinero(porCobrar, c.moneda)) + "</p></div>";
    }
    html += "</div>";

    var señales = [];
    if (activos.length) {
      señales.push(activos.length + " proyecto" + (activos.length === 1 ? "" : "s") +
        " activo" + (activos.length === 1 ? "" : "s"));
    }
    if (tareasAbiertas.length) {
      señales.push(tareasAbiertas.length + " tarea" +
        (tareasAbiertas.length === 1 ? "" : "s") + " pendiente" +
        (tareasAbiertas.length === 1 ? "" : "s"));
    }
    if (señales.length) {
      html += '<p class="chico mid" style="margin-top:14px">' +
        U.esc(señales.join(" · ")) + "</p>";
    }

    html += "</div></article>";
    return html;
  }

  ZEK.vistas.clientes = { render: render };
})(window.ZEK);
