/* ==========================================================================
   ZEK OS · CRM
   --------------------------------------------------------------------------
   Dos vistas del mismo dato: tabla para trabajar en volumen (buscar, filtrar,
   ordenar) y Kanban para ver el pipeline y mover tratos.

   Acá también vive el formulario de alta y edición de cuentas, que es el
   mismo para prospectos y clientes porque son la misma ficha.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  var CLAVE_VISTA = "zek-os:crm-vista";

  var filtros = {
    texto: "",
    estado: "",
    rubro: "",
    orden: "creadoAt",
    desc: true
  };

  function vistaGuardada() {
    try {
      return window.localStorage.getItem(CLAVE_VISTA) === "kanban" ? "kanban" : "tabla";
    } catch (e) {
      return "tabla";
    }
  }

  function guardarVista(v) {
    try { window.localStorage.setItem(CLAVE_VISTA, v); } catch (e) { /* sin persistir */ }
  }

  /* --- Filtrado y orden ---------------------------------------------------- */

  function cuentasFiltradas(soloAbiertas) {
    var lista = D.cuentas().slice();

    if (soloAbiertas) {
      // El CRM muestra el pipeline vivo más los cerrados y perdidos recientes:
      // esconder los resueltos haría que el Kanban mintiera sobre el embudo.
      lista = lista;
    }

    if (filtros.texto) {
      var t = filtros.texto.toLowerCase();
      lista = lista.filter(function (c) {
        return [c.negocio, c.nombreContacto, c.instagram, c.ciudad, c.rubro, c.notas]
          .join(" ").toLowerCase().indexOf(t) !== -1;
      });
    }
    if (filtros.estado) {
      lista = lista.filter(function (c) { return c.estado === filtros.estado; });
    }
    if (filtros.rubro) {
      lista = lista.filter(function (c) { return c.rubro === filtros.rubro; });
    }

    var campo = filtros.orden;
    lista.sort(function (a, b) {
      var va = a[campo], vb = b[campo];
      if (va === null || va === undefined || va === "") return 1;
      if (vb === null || vb === undefined || vb === "") return -1;
      if (typeof va === "number" && typeof vb === "number") {
        return filtros.desc ? vb - va : va - vb;
      }
      var r = String(va).localeCompare(String(vb), "es");
      return filtros.desc ? -r : r;
    });

    return lista;
  }

  function rubrosUsados() {
    var vistos = {};
    D.cuentas().forEach(function (c) {
      if (c.rubro) vistos[c.rubro] = true;
    });
    return Object.keys(vistos).sort();
  }

  /* --- Render principal ---------------------------------------------------- */

  function render(contenedor) {
    var vista = vistaGuardada();
    var lista = cuentasFiltradas();
    var total = D.cuentas().length;

    var abiertos = D.cuentas().filter(function (c) {
      return M.ESTADOS_ABIERTOS.indexOf(c.estado) !== -1;
    }).length;

    var html = U.encabezado({
      rotulo: "Pipeline comercial",
      titulo: "CRM",
      descripcion: total
        ? abiertos + " trato" + (abiertos === 1 ? "" : "s") + " abierto" +
          (abiertos === 1 ? "" : "s") + " de " + total + " ficha" +
          (total === 1 ? "" : "s") + ". Un prospecto y un cliente son la misma " +
          "ficha: lo único que cambia es el estado."
        : "Cada negocio que contactás vive acá, del primer mensaje al cierre.",
      acciones: '<button class="boton boton-primario" data-nuevo>' +
        U.ico("mas") + "Nuevo prospecto</button>"
    });

    // Sin ninguna ficha cargada, la barra de filtros es decoración: no hay
    // nada que filtrar. Se muestra solo el estado vacío.
    if (total === 0) {
      contenedor.innerHTML = html + '<div class="tarjeta">' + U.vacio(
        "objetivo",
        "Todavía no cargaste ningún prospecto",
        "Empezá con un negocio real: su Instagram, el rubro y qué le podrías vender. El resto se completa después.",
        '<button class="boton boton-primario" data-nuevo>' + U.ico("mas") +
        "Nuevo prospecto</button>"
      ) + "</div>";
      conectar(contenedor, vista);
      return;
    }

    html += '<div class="apilado">';

    // --- barra de herramientas
    html += '<div class="fila fila-entre">';
    html += '<div class="fila">';
    html += '<div class="busqueda" style="width:250px">' + U.ico("buscar") +
      '<input class="campo" type="search" id="crm-buscar" placeholder="Buscar negocio, contacto, rubro…" value="' +
      U.esc(filtros.texto) + '"></div>';

    html += '<select class="campo" id="crm-estado" style="width:auto">' +
      '<option value="">Todos los estados</option>';
    M.ESTADOS.forEach(function (e) {
      html += '<option value="' + e.id + '"' +
        (filtros.estado === e.id ? " selected" : "") + ">" + U.esc(e.nombre) + "</option>";
    });
    html += "</select>";

    var rubros = rubrosUsados();
    if (rubros.length) {
      html += '<select class="campo" id="crm-rubro" style="width:auto">' +
        '<option value="">Todos los rubros</option>';
      rubros.forEach(function (r) {
        html += '<option value="' + U.esc(r) + '"' +
          (filtros.rubro === r ? " selected" : "") + ">" + U.esc(r) + "</option>";
      });
      html += "</select>";
    }
    html += "</div>";

    html += '<div class="selector" role="group" aria-label="Cambiar vista">' +
      '<button data-vista="tabla" class="' + (vista === "tabla" ? "activo" : "") + '">' +
        U.ico("tabla") + "Tabla</button>" +
      '<button data-vista="kanban" class="' + (vista === "kanban" ? "activo" : "") + '">' +
        U.ico("columnas") + "Kanban</button>" +
      "</div>";
    html += "</div>";

    // --- contenido
    if (lista.length === 0) {
      html += '<div class="tarjeta">' + U.vacio(
        "buscar",
        "Ningún prospecto coincide",
        "Probá con otro texto o limpiá los filtros."
      ) + "</div>";
    } else if (vista === "tabla") {
      html += tablaHtml(lista);
    } else {
      html += kanbanHtml(lista);
    }

    html += "</div>";
    contenedor.innerHTML = html;

    conectar(contenedor, vista);
  }

  /* --- Tabla --------------------------------------------------------------- */

  function encabezado(campo, texto) {
    var flecha = filtros.orden === campo
      ? '<span class="flecha">' + (filtros.desc ? "↓" : "↑") + "</span>" : "";
    return '<th class="ordenable" data-orden="' + campo + '">' +
      U.esc(texto) + flecha + "</th>";
  }

  function tablaHtml(lista) {
    var html = '<div class="tabla-caja"><table class="tabla"><thead><tr>';
    html += encabezado("negocio", "Negocio");
    html += encabezado("estado", "Estado");
    html += "<th>Servicio</th>";
    html += encabezado("precioEstimado", "Precio est.");
    html += encabezado("ciudad", "Ciudad");
    html += encabezado("ultimoContactoAt", "Último contacto");
    html += encabezado("proximoSeguimientoAt", "Seguimiento");
    html += "<th></th></tr></thead><tbody>";

    lista.forEach(function (c) {
      var atrasado = c.proximoSeguimientoAt &&
        M.diasDesde(c.proximoSeguimientoAt) > 0 &&
        c.estado !== "cerrado" && c.estado !== "perdido";

      html += '<tr data-id="' + c.id + '">';
      html += '<td><div class="celda-principal">' + U.esc(c.negocio) + "</div>" +
        (c.instagram || c.nombreContacto
          ? '<div class="celda-sec">' +
            U.esc(c.instagram ? "@" + c.instagram : c.nombreContacto) + "</div>"
          : "") + "</td>";
      html += "<td>" + U.chipEstado(c.estado) + "</td>";
      html += '<td class="mid chico">' +
        U.esc(c.servicioId ? D.nombreServicio(c.servicioId) : "—") + "</td>";
      html += '<td class="num">' +
        (c.precioEstimado ? U.esc(M.dinero(c.precioEstimado, c.moneda)) : "—") + "</td>";
      html += '<td class="mid chico">' + U.esc(c.ciudad || "—") + "</td>";
      html += '<td class="chico ' + (c.ultimoContactoAt ? "mid" : "low") + '">' +
        U.esc(c.ultimoContactoAt ? M.relativo(c.ultimoContactoAt) : "sin contacto") + "</td>";
      html += '<td class="chico" style="color:' +
        (atrasado ? "var(--peligro)" : "var(--mid)") + '">' +
        (c.proximoSeguimientoAt
          ? U.esc(M.relativo(c.proximoSeguimientoAt))
          : '<span class="low">—</span>') + "</td>";
      html += '<td><button class="boton boton-fantasma boton-icono" data-abrir="' +
        c.id + '" aria-label="Abrir ficha de ' + U.esc(c.negocio) + '">' +
        U.ico("chevron") + "</button></td>";
      html += "</tr>";
    });

    html += "</tbody></table></div>";
    return html;
  }

  /* --- Kanban --------------------------------------------------------------
     Arrastre nativo del navegador: no hace falta ninguna librería para mover
     una tarjeta entre ocho columnas. */

  function kanbanHtml(lista) {
    var html = '<div class="kanban">';

    M.ESTADOS.forEach(function (e) {
      var enColumna = lista.filter(function (c) { return c.estado === e.id; });
      html += '<section class="columna" data-columna="' + e.id + '">';
      // El filo de color arriba de la columna y la cinta de la tarjeta salen
      // de la misma variable: la rampa del pipeline se lee de un barrido.
      html += '<header class="columna-cabecera" style="--color-columna:var(--e-' +
        e.id + ')">' +
        '<span class="nombre">' + U.esc(e.corto) + "</span>" +
        '<span class="cuenta">' + enColumna.length + "</span></header>";
      html += '<div class="columna-lista">';

      enColumna.forEach(function (c) {
        var atrasado = c.proximoSeguimientoAt &&
          M.diasDesde(c.proximoSeguimientoAt) > 0;
        html += '<article class="tarjeta-kanban" draggable="true" data-id="' +
          c.id + '" style="--color-tarjeta:var(--e-' + e.id + ')">';
        html += '<div class="titulo">' + U.esc(c.negocio) + "</div>";
        html += '<div class="meta">';
        if (c.rubro) html += "<span>" + U.esc(c.rubro) + "</span>";
        if (c.precioEstimado) {
          html += '<span class="num">' +
            U.esc(M.dinero(c.precioEstimado, c.moneda)) + "</span>";
        }
        html += "</div>";
        if (c.proximoSeguimientoAt) {
          html += '<div class="meta" style="margin-top:6px;color:' +
            (atrasado ? "var(--peligro)" : "var(--low)") + '">' +
            U.ico("reloj", "ico") +
            "<span>" + U.esc(M.relativo(c.proximoSeguimientoAt)) + "</span></div>";
        }
        html += "</article>";
      });

      if (enColumna.length === 0) {
        html += '<p class="columna-vacia">Vacío</p>';
      }
      html += "</div></section>";
    });

    html += "</div>";
    return html;
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor, vista) {
    var buscar = contenedor.querySelector("#crm-buscar");
    if (buscar) {
      buscar.addEventListener("input", function () {
        filtros.texto = this.value;
        var posicion = this.selectionStart;
        ZEK.app.repintar();
        // El repintado reemplaza el input: hay que devolverle el foco y el
        // cursor, o escribir en el buscador sería imposible.
        var nuevo = document.querySelector("#crm-buscar");
        if (nuevo) {
          nuevo.focus();
          nuevo.setSelectionRange(posicion, posicion);
        }
      });
    }

    var selEstado = contenedor.querySelector("#crm-estado");
    if (selEstado) {
      selEstado.addEventListener("change", function () {
        filtros.estado = this.value;
        ZEK.app.repintar();
      });
    }

    var selRubro = contenedor.querySelector("#crm-rubro");
    if (selRubro) {
      selRubro.addEventListener("change", function () {
        filtros.rubro = this.value;
        ZEK.app.repintar();
      });
    }

    contenedor.querySelectorAll("[data-vista]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        guardarVista(this.getAttribute("data-vista"));
        ZEK.app.repintar();
      });
    });

    contenedor.querySelectorAll("[data-nuevo]").forEach(function (boton) {
      boton.addEventListener("click", function () { abrirFormulario(null); });
    });

    contenedor.querySelectorAll("th.ordenable").forEach(function (th) {
      th.addEventListener("click", function () {
        var campo = this.getAttribute("data-orden");
        if (filtros.orden === campo) filtros.desc = !filtros.desc;
        else { filtros.orden = campo; filtros.desc = true; }
        ZEK.app.repintar();
      });
    });

    contenedor.querySelectorAll("tbody tr").forEach(function (fila) {
      fila.addEventListener("click", function () {
        window.location.hash = "#/crm/" + this.getAttribute("data-id");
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
        window.location.hash = "#/crm/" + this.getAttribute("data-id");
      });
    });

    contenedor.querySelectorAll(".columna").forEach(function (columna) {
      columna.addEventListener("dragover", function (evento) {
        evento.preventDefault();
        evento.dataTransfer.dropEffect = "move";
        this.classList.add("recibiendo");
      });
      columna.addEventListener("dragleave", function () {
        this.classList.remove("recibiendo");
      });
      columna.addEventListener("drop", function (evento) {
        evento.preventDefault();
        this.classList.remove("recibiendo");
        var idCuenta = evento.dataTransfer.getData("text/plain") || arrastrando;
        var nuevoEstado = this.getAttribute("data-columna");
        if (!idCuenta) return;
        var c = D.cuenta(idCuenta);
        if (!c || c.estado === nuevoEstado) return;

        // Cerrar una venta pide datos (monto, forma de pago): se hace por el
        // formulario de cierre, no arrastrando una tarjeta.
        if (nuevoEstado === "cerrado") {
          abrirCierre(idCuenta);
          return;
        }
        cambiarEstado(idCuenta, nuevoEstado);
      });
    });
  }

  /* --- Cambio de estado ----------------------------------------------------
     Al pasar a "contactado" se registra el contacto y se propone seguimiento:
     es el momento exacto en que un prospecto se puede perder de vista. */

  function cambiarEstado(idCuenta, nuevoEstado) {
    var c = D.cuenta(idCuenta);
    if (!c) return;

    if (nuevoEstado === "perdido") {
      abrirMotivoPerdida(idCuenta);
      return;
    }

    var cambios = { estado: nuevoEstado };
    if (nuevoEstado !== "nuevo") {
      cambios.ultimoContactoAt = new Date().toISOString();
      if (!c.proximoSeguimientoAt) cambios.proximoSeguimientoAt = M.sumarDias(3);
    }
    D.actualizarCuenta(idCuenta, cambios);
    U.brindis(c.negocio + " → " + M.nombreEstado(nuevoEstado));
  }

  function abrirMotivoPerdida(idCuenta) {
    var c = D.cuenta(idCuenta);
    U.abrirPanel({
      titulo: "Marcar como perdido",
      textoGuardar: "Marcar perdido",
      cuerpo:
        '<p class="mid chico" style="margin-bottom:16px">' + U.esc(c.negocio) +
        ". Anotar por qué se perdió sirve para no repetir el error con el próximo.</p>" +
        U.campo({
          nombre: "motivoPerdida", etiqueta: "Motivo", tipo: "textarea", filas: 3,
          placeholder: "Precio, tiempos, se fue con otro, dejó de responder…"
        }),
      alGuardar: function (datos) {
        D.actualizarCuenta(idCuenta, {
          estado: "perdido",
          motivoPerdida: datos.motivoPerdida
        });
        U.brindis("Marcado como perdido");
      }
    });
  }

  /* --- Formulario de alta y edición ---------------------------------------- */

  function abrirFormulario(idCuenta, alTerminar) {
    var c = idCuenta ? D.cuenta(idCuenta) : null;
    var servicios = D.serviciosActivos();
    var ajustes = D.ajustes();

    var rubros = M.RUBROS_SUGERIDOS.map(function (r) { return { id: r, nombre: r }; });
    var cuerpo = "";

    // Los seis campos de arriba son los que se cargan siempre. El resto queda
    // debajo para que dar de alta un prospecto siga siendo cuestión de
    // segundos y no un formulario que da pereza abrir.
    cuerpo += U.campo({
      nombre: "instagram", etiqueta: "Instagram", placeholder: "@barberiaejemplo",
      valor: c && c.instagram ? "@" + c.instagram : "", autofoco: true
    });
    cuerpo += U.campo({
      nombre: "negocio", etiqueta: "Negocio", placeholder: "Barbería Ejemplo",
      valor: c ? c.negocio : "", requerido: true
    });
    cuerpo += U.campo({
      nombre: "nombreContacto", etiqueta: "Nombre del contacto",
      placeholder: "Con quién hablás", valor: c ? c.nombreContacto : ""
    });
    cuerpo += U.campo({
      nombre: "rubro", etiqueta: "Rubro", tipo: "select",
      opciones: U.opciones(rubros, true, "Sin definir"), valor: c ? c.rubro : ""
    });
    cuerpo += U.campo({
      nombre: "whatsapp", etiqueta: "WhatsApp", placeholder: "5493411234567",
      valor: c ? c.whatsapp : "",
      ayuda: "Con código de país, sin espacios ni signos."
    });
    cuerpo += U.campo({
      nombre: "servicioId", etiqueta: "Servicio de interés", tipo: "select",
      opciones: U.opciones(servicios, true, "Sin definir"),
      valor: c ? c.servicioId : ""
    });
    cuerpo += U.campo({
      nombre: "notas", etiqueta: "Notas", tipo: "textarea", filas: 3,
      placeholder: "Qué viste del negocio, qué le falta, qué te dijo…",
      valor: c ? c.notas : ""
    });

    cuerpo += '<hr style="border:0;border-top:1px solid var(--line);margin:20px 0 18px">';
    cuerpo += '<p class="etiqueta" style="margin-bottom:14px">Datos adicionales</p>';

    cuerpo += U.campo({
      nombre: "ciudad", etiqueta: "Ciudad", placeholder: "Rosario",
      valor: c ? c.ciudad : ""
    });
    cuerpo += U.campo({
      nombre: "email", etiqueta: "Email", tipo: "email",
      placeholder: "contacto@negocio.com", valor: c ? c.email : ""
    });
    cuerpo += U.campo({
      nombre: "precioEstimado", etiqueta: "Precio estimado", tipo: "number",
      paso: "1000", min: 0, placeholder: "180000",
      valor: c && c.precioEstimado !== null ? c.precioEstimado : ""
    });
    cuerpo += U.campo({
      nombre: "moneda", etiqueta: "Moneda", tipo: "select",
      opciones: U.opciones(M.MONEDAS),
      valor: c ? c.moneda : ajustes.monedaDefecto
    });
    cuerpo += U.campo({
      nombre: "estado", etiqueta: "Estado", tipo: "select",
      opciones: U.opciones(M.ESTADOS), valor: c ? c.estado : "nuevo"
    });
    cuerpo += U.campo({
      nombre: "sitioWebUrl", etiqueta: "Web actual", placeholder: "negocio.com",
      valor: c ? c.sitioWebUrl : "",
      ayuda: "Si ya tiene web. Sirve para saber si el trabajo es rediseño."
    });
    cuerpo += U.campo({
      nombre: "demoUrl", etiqueta: "URL de la demo",
      placeholder: "demo.zek.webs/barberia", valor: c ? c.demoUrl : ""
    });
    cuerpo += U.campo({
      nombre: "proximoSeguimientoAt", etiqueta: "Próximo seguimiento", tipo: "date",
      valor: c ? c.proximoSeguimientoAt : ""
    });
    cuerpo += U.campo({
      nombre: "etiquetasTexto", etiqueta: "Etiquetas",
      placeholder: "urgente, referido, instagram",
      valor: c && c.etiquetas ? c.etiquetas.join(", ") : "",
      ayuda: "Separadas por coma."
    });

    U.abrirPanel({
      titulo: c ? "Editar prospecto" : "Nuevo prospecto",
      textoGuardar: c ? "Guardar cambios" : "Crear prospecto",
      cuerpo: cuerpo,
      alGuardar: function (datos, panel) {
        if (!datos.negocio) {
          var campoNegocio = panel.querySelector('[name="negocio"]');
          campoNegocio.focus();
          U.brindis("El nombre del negocio es obligatorio");
          return false;
        }

        datos.etiquetas = (datos.etiquetasTexto || "")
          .split(",")
          .map(function (e) { return e.trim(); })
          .filter(function (e) { return e; });
        datos.etiquetas.forEach(function (e) { D.crearEtiqueta(e); });
        delete datos.etiquetasTexto;

        if (c) {
          D.actualizarCuenta(c.id, datos);
          U.brindis("Prospecto actualizado");
        } else {
          var creado = D.crearCuenta(datos);
          U.brindis(creado.negocio + " agregado");
        }
        if (alTerminar) alTerminar();
      }
    });
  }

  /* --- Cierre de venta -----------------------------------------------------
     Un solo formulario hace las cuatro cosas: pasa la cuenta a cliente,
     registra la venta, crea el proyecto y escribe la timeline. */

  function abrirCierre(idCuenta) {
    var c = D.cuenta(idCuenta);
    if (!c) return;
    var servicios = D.serviciosActivos();

    var cuerpo = '<p class="mid chico" style="margin-bottom:18px">' +
      U.esc(c.negocio) + " pasa a cliente. Se registra la venta y, si querés, " +
      "se crea el proyecto en un solo paso.</p>";

    cuerpo += U.campo({
      nombre: "monto", etiqueta: "Precio final", tipo: "number", paso: "1000",
      min: 0, requerido: true, autofoco: true,
      valor: c.precioEstimado !== null ? c.precioEstimado : ""
    });
    cuerpo += U.campo({
      nombre: "moneda", etiqueta: "Moneda", tipo: "select",
      opciones: U.opciones(M.MONEDAS), valor: c.moneda
    });
    cuerpo += U.campo({
      nombre: "servicioId", etiqueta: "Servicio vendido", tipo: "select",
      opciones: U.opciones(servicios, true, "Sin definir"), valor: c.servicioId || ""
    });
    cuerpo += U.campo({
      nombre: "fecha", etiqueta: "Fecha de la venta", tipo: "date", valor: M.hoyISO()
    });
    cuerpo += U.campo({
      nombre: "metodoPago", etiqueta: "Método de pago", tipo: "select",
      opciones: U.opciones(M.METODOS_PAGO), valor: "transferencia"
    });
    cuerpo += U.campo({
      nombre: "estadoPago", etiqueta: "Estado del pago", tipo: "select",
      opciones: U.opciones(M.ESTADOS_PAGO), valor: "pendiente",
      ayuda: "Vender y cobrar son dos cosas distintas: esto es lo que después te muestra cuánto falta entrar."
    });

    cuerpo += '<hr style="border:0;border-top:1px solid var(--line);margin:20px 0 18px">';
    cuerpo += '<label class="fila" style="cursor:pointer;margin-bottom:14px">' +
      '<input type="checkbox" name="crearProyecto" value="1" checked ' +
      'style="width:16px;height:16px;accent-color:var(--acento)">' +
      "<span>Crear también el proyecto</span></label>";
    cuerpo += U.campo({
      nombre: "nombreProyecto", etiqueta: "Nombre del proyecto",
      valor: c.negocio, placeholder: "Web Barbería Ejemplo"
    });
    cuerpo += U.campo({
      nombre: "fechaEntrega", etiqueta: "Fecha de entrega", tipo: "date",
      valor: M.sumarDias(15)
    });

    U.abrirPanel({
      titulo: "Cerrar venta",
      textoGuardar: "Cerrar venta",
      cuerpo: cuerpo,
      alGuardar: function (datos, panel) {
        if (!datos.monto) {
          panel.querySelector('[name="monto"]').focus();
          U.brindis("Falta el precio final");
          return false;
        }
        datos.crearProyecto = !!panel.querySelector('[name="crearProyecto"]').checked;
        datos.montoCobrado = datos.estadoPago === "pagado" ? Number(datos.monto) : 0;
        D.cerrarVenta(idCuenta, datos);
        U.brindis("Venta cerrada · " + c.negocio + " ya es cliente");
      }
    });
  }

  ZEK.vistas.crm = {
    render: render,
    abrirFormulario: abrirFormulario,
    abrirCierre: abrirCierre,
    cambiarEstado: cambiarEstado
  };
})(window.ZEK);
