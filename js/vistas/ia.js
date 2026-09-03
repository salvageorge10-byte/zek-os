/* ==========================================================================
   ZEK OS · ZEK AI
   --------------------------------------------------------------------------
   Acá no hay ningún botón que finja funcionar.

   No hay modelo conectado, y no lo va a haber hasta que se configure uno de
   verdad: una web estática no puede guardar una API key sin exponerla a
   cualquiera que abra el archivo. Decir lo contrario sería mentir.

   Lo que sí hace, y sirve hoy: arma la instrucción completa con los datos
   REALES de la ficha —nunca inventados— y te la deja lista para copiar y
   pegar en el modelo que ya uses. Después pegás la respuesta acá y queda
   guardada en la ficha del prospecto, con su fecha.

   Cuando haya un backend, `generar()` reemplaza al copiar y pegar sin tocar
   nada más: el armado del prompt y el guardado ya están hechos.
   ========================================================================== */

window.ZEK = window.ZEK || {};
ZEK.vistas = ZEK.vistas || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  var seleccion = { cuentaId: "", accion: "analizar" };

  function render(contenedor) {
    var cuentas = D.cuentas();

    var cabecera = U.encabezado({
      rotulo: "Asistencia",
      titulo: "ZEK AI",
      descripcion: "Arma la instrucción con los datos reales de la ficha, con la " +
        "regla explícita de que el modelo no invente nada que no esté cargado."
    });

    if (!cuentas.length) {
      contenedor.innerHTML = cabecera + '<div class="tarjeta">' + U.vacio(
        "chispa",
        "Todavía no hay prospectos",
        "ZEK AI trabaja sobre los datos reales de una ficha. Cargá un prospecto en el CRM y volvé."
      ) + "</div>";
      return;
    }

    if (!seleccion.cuentaId || !D.cuenta(seleccion.cuentaId)) {
      seleccion.cuentaId = cuentas[0].id;
    }
    var c = D.cuenta(seleccion.cuentaId);

    var html = cabecera + '<div class="apilado">';

    // --- selector de prospecto y acción
    html += '<div class="tarjeta"><div class="tarjeta-cuerpo">';
    html += '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">';
    html += "<div>" + U.campo({
      nombre: "cuentaId", etiqueta: "Prospecto", tipo: "select",
      opciones: cuentas.map(function (cu) {
        return { id: cu.id, nombre: cu.negocio + " · " + M.nombreEstado(cu.estado) };
      }),
      valor: seleccion.cuentaId
    }) + "</div>";
    html += "<div>" + U.campo({
      nombre: "accion", etiqueta: "Qué querés generar", tipo: "select",
      opciones: M.ACCIONES_IA.map(function (a) {
        return { id: a.id, nombre: a.nombre };
      }),
      valor: seleccion.accion
    }) + "</div>";
    html += "</div>";

    var accion = M.ACCIONES_IA.filter(function (a) {
      return a.id === seleccion.accion;
    })[0];
    html += '<p class="chico mid" style="margin-top:-4px">' +
      U.esc(accion.detalle) + "</p>";
    html += "</div></div>";

    // --- estado real de la integración, dicho sin vueltas
    html += '<div class="aviso aviso-info">' + U.ico("alerta") +
      "<div><strong>No hay ningún modelo conectado.</strong><br>" +
      "Una web que se abre desde un archivo no puede guardar una clave de API " +
      "sin dejarla a la vista de cualquiera. Mientras tanto, ZEK OS arma la " +
      "instrucción con los datos reales de la ficha y vos la pegás en el modelo " +
      "que uses. La respuesta se guarda acá igual.</div></div>";

    // --- datos que se van a usar
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Datos que se van a usar</h2>' +
      '<span class="etiqueta">de la ficha, sin inventar nada</span></div>';
    html += '<div class="tarjeta-cuerpo">' + resumenFicha(c) + "</div>";
    html += "</div>";

    // --- instrucción
    var prompt = construirPrompt(c, seleccion.accion);
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Instrucción lista</h2>' +
      '<button class="boton boton-primario boton-chico" data-copiar>' +
      U.ico("copiar") + "Copiar</button></div>";
    html += '<div class="tarjeta-cuerpo">';
    html += '<pre id="ia-prompt" style="white-space:pre-wrap;font-family:var(--mono);' +
      'font-size:12.5px;line-height:1.65;color:var(--mid);margin:0">' +
      U.esc(prompt) + "</pre>";
    html += "</div></div>";

    // --- guardar la respuesta
    html += '<div class="tarjeta">';
    html += '<div class="tarjeta-cabecera"><h2>Pegar la respuesta</h2></div>';
    html += '<div class="tarjeta-cuerpo">';
    html += '<form data-form-guardar>';
    html += '<textarea class="campo" name="salida" rows="6" ' +
      'placeholder="Pegá acá lo que devolvió el modelo y queda guardado en la ficha de ' +
      U.esc(c.negocio) + '…"></textarea>';
    html += '<div class="fila" style="margin-top:12px">' +
      '<button class="boton boton-primario" type="submit">' + U.ico("bajar") +
      "Guardar en la ficha</button></div>";
    html += "</form>";
    html += "</div></div>";

    // --- historial
    var generaciones = D.generacionesDe(c.id);
    if (generaciones.length) {
      html += '<div class="tarjeta">';
      html += '<div class="tarjeta-cabecera"><h2>Generado para ' +
        U.esc(c.negocio) + "</h2>" +
        '<span class="etiqueta">' + generaciones.length + "</span></div>";
      html += '<div class="tarjeta-cuerpo"><div class="apilado">';
      generaciones.forEach(function (g) {
        var nombreAccion = M.ACCIONES_IA.filter(function (a) {
          return a.id === g.accion;
        })[0];
        html += '<div class="tarjeta" style="padding:14px">';
        html += '<div class="fila fila-entre" style="margin-bottom:8px">';
        html += '<span class="etiqueta">' +
          U.esc(nombreAccion ? nombreAccion.nombre : g.accion) + "</span>";
        html += '<span class="fila" style="gap:6px">' +
          '<span class="num low">' + U.esc(M.fechaHora(g.creadoAt)) + "</span>" +
          '<button class="boton boton-fantasma boton-icono" data-copiar-salida="' +
          g.id + '" aria-label="Copiar">' + U.ico("copiar") + "</button></span>";
        html += "</div>";
        html += '<p style="white-space:pre-wrap;line-height:1.6">' +
          U.esc(g.salida) + "</p>";
        html += "</div>";
      });
      html += "</div></div></div>";
    }

    html += "</div>";
    contenedor.innerHTML = html;
    conectar(contenedor, c, prompt);
  }

  /* --- Resumen de la ficha -------------------------------------------------- */

  function resumenFicha(c) {
    var filas = [
      ["Negocio", c.negocio],
      ["Instagram", c.instagram ? "@" + c.instagram : null],
      ["Rubro", c.rubro],
      ["Ciudad", c.ciudad],
      ["Estado", M.nombreEstado(c.estado)],
      ["Servicio de interés", c.servicioId ? D.nombreServicio(c.servicioId) : null],
      ["Precio estimado", c.precioEstimado !== null
        ? M.dinero(c.precioEstimado, c.moneda) : null],
      ["Web actual", c.sitioWebUrl || "no tiene"],
      ["Demo enviada", c.demoUrl || null],
      ["Último contacto", c.ultimoContactoAt ? M.relativo(c.ultimoContactoAt) : "nunca"],
      ["Notas", c.notas]
    ];

    var html = '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">';
    filas.forEach(function (f) {
      if (!f[1]) return;
      html += "<div><p class='etiqueta'>" + U.esc(f[0]) + "</p>" +
        "<p class='chico' style='margin-top:3px'>" + U.esc(f[1]) + "</p></div>";
    });
    html += "</div>";
    return html;
  }

  /* --- Armado de la instrucción --------------------------------------------
     La regla que atraviesa todos los prompts: el modelo solo puede usar lo que
     está en la ficha. Un mensaje que inventa que el negocio "tiene 10 años de
     trayectoria" quema el prospecto en el primer renglón. */

  var INSTRUCCIONES = {
    analizar:
      "Analizá este negocio como lo haría una agencia web chica que quiere " +
      "venderle un servicio.\n" +
      "Decime: 1) qué problemas de presencia digital se pueden deducir de los " +
      "datos, 2) qué servicio de los que ofrece ZEK le conviene más y por qué, " +
      "3) cuál sería el mejor ángulo de venta.\n" +
      "Si un dato no está en la ficha, decí que falta. No lo supongas.",
    primer_mensaje:
      "Escribí el primer mensaje para contactar a este negocio por Instagram.\n" +
      "Máximo 4 líneas. Directo, en español rioplatense, sin sonar a plantilla " +
      "ni a bot. Mencioná algo concreto de la ficha para que se note que miraste " +
      "el negocio. Cerrá con una pregunta simple de responder.",
    seguimiento:
      "Escribí un mensaje de seguimiento para alguien que no respondió.\n" +
      "Corto, sin reproche y sin sonar insistente. Tiene que aportar algo nuevo " +
      "—una idea, un ejemplo— y no ser solo 'te escribo de nuevo'.",
    propuesta:
      "Armá una propuesta comercial breve para este negocio.\n" +
      "Incluí: qué se hace, qué incluye, en cuánto tiempo y el precio. " +
      "Usá el servicio y el precio estimado de la ficha. Si no hay precio " +
      "cargado, dejá el lugar marcado en vez de inventar un número.",
    mensaje_demo:
      "Escribí el mensaje para enviarle la demo que ya está hecha.\n" +
      "Presentala en dos líneas, decí qué mire concretamente y pedile una " +
      "devolución puntual. Nada de párrafos largos.",
    cierre:
      "El trato está en la etapa final. Escribí un mensaje para ayudar a " +
      "cerrarlo.\n" +
      "Sacá la fricción de la decisión, dejá el siguiente paso clarísimo y " +
      "no uses urgencia falsa ni descuentos que nadie autorizó.",
    recuperar:
      "Este prospecto se enfrió o se perdió. Escribí un mensaje para reabrir " +
      "la conversación.\n" +
      "Sin culpa ni reclamo. Ofrecé un motivo nuevo y concreto para volver a " +
      "hablar, y dejale fácil decir que no."
  };

  function construirPrompt(c, accion) {
    var lineas = [];

    lineas.push("Sos el asistente comercial de ZEK.WEBS, una agencia que hace " +
      "webs, landings, rediseños y automatizaciones de WhatsApp e Instagram " +
      "para negocios chicos y medianos.");
    lineas.push("");
    lineas.push("REGLA QUE NO SE ROMPE: usá únicamente los datos de la ficha de " +
      "abajo. No inventes cantidad de sucursales, años de trayectoria, " +
      "cantidad de clientes, premios ni nada que no esté escrito acá. " +
      "Si algo falta, escribí [FALTA DATO] en vez de completarlo.");
    lineas.push("");
    lineas.push("FICHA DEL PROSPECTO");

    function agregar(etiqueta, valor) {
      if (valor === null || valor === undefined || valor === "") return;
      lineas.push("- " + etiqueta + ": " + valor);
    }

    agregar("Negocio", c.negocio);
    agregar("Contacto", c.nombreContacto);
    agregar("Instagram", c.instagram ? "@" + c.instagram : null);
    agregar("Rubro", c.rubro);
    agregar("Ciudad", c.ciudad);
    agregar("Estado del trato", M.nombreEstado(c.estado));
    agregar("Servicio de interés", c.servicioId ? D.nombreServicio(c.servicioId) : null);
    agregar("Precio estimado", c.precioEstimado !== null
      ? M.dinero(c.precioEstimado, c.moneda) : null);
    agregar("Web actual", c.sitioWebUrl || "no tiene web");
    agregar("Demo preparada", c.demoUrl);
    agregar("Último contacto", c.ultimoContactoAt
      ? M.relativo(c.ultimoContactoAt) : "todavía no se lo contactó");
    agregar("Notas propias", c.notas);

    var notas = D.notasDe(c.id);
    if (notas.length) {
      lineas.push("");
      lineas.push("HISTORIAL DE NOTAS (de la más nueva a la más vieja)");
      notas.slice(0, 6).forEach(function (n) {
        lineas.push("- " + M.fechaLarga(n.creadoAt) + ": " + n.contenido);
      });
    }

    lineas.push("");
    lineas.push("TAREA");
    lineas.push(INSTRUCCIONES[accion] || INSTRUCCIONES.analizar);
    lineas.push("");
    lineas.push("Respondé en español rioplatense, sin emojis, sin markdown y " +
      "listo para copiar y pegar tal cual.");

    return lineas.join("\n");
  }

  /* --- Eventos ------------------------------------------------------------- */

  function conectar(contenedor, c, prompt) {
    var selCuenta = contenedor.querySelector('[name="cuentaId"]');
    if (selCuenta) {
      selCuenta.addEventListener("change", function () {
        seleccion.cuentaId = this.value;
        ZEK.app.repintar();
      });
    }

    var selAccion = contenedor.querySelector('[name="accion"]');
    if (selAccion) {
      selAccion.addEventListener("change", function () {
        seleccion.accion = this.value;
        ZEK.app.repintar();
      });
    }

    var copiar = contenedor.querySelector("[data-copiar]");
    if (copiar) {
      copiar.addEventListener("click", function () { U.copiar(prompt); });
    }

    contenedor.querySelectorAll("[data-copiar-salida]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        var g = D.generacionesDe(c.id).filter(function (x) {
          return x.id === boton.getAttribute("data-copiar-salida");
        })[0];
        if (g) U.copiar(g.salida);
      });
    });

    var form = contenedor.querySelector("[data-form-guardar]");
    if (form) {
      form.addEventListener("submit", function (evento) {
        evento.preventDefault();
        var area = this.querySelector('[name="salida"]');
        var texto = area.value.trim();
        if (!texto) {
          area.focus();
          U.brindis("Pegá primero la respuesta");
          return;
        }
        D.guardarGeneracion({
          cuentaId: c.id,
          accion: seleccion.accion,
          entrada: { prompt: prompt },
          salida: texto,
          modelo: "pegado a mano"
        });
        U.brindis("Guardado en la ficha de " + c.negocio);
      });
    }
  }

  ZEK.vistas.ia = {
    render: render,
    construirPrompt: construirPrompt
  };
})(window.ZEK);
