/* ==========================================================================
   ZEK OS · modelo
   --------------------------------------------------------------------------
   Constantes del dominio y utilidades de formato. Nada de estado ni de DOM:
   solo las definiciones que el resto del sistema comparte.
   ========================================================================== */

window.ZEK = window.ZEK || {};

(function (ZEK) {
  "use strict";

  /* --- Pipeline comercial -------------------------------------------------
     Prospecto y cliente son la misma ficha: lo único que cambia es el estado.
     'cerrado' significa que esa cuenta ya es cliente. */
  var ESTADOS = [
    { id: "nuevo", nombre: "Nuevo", corto: "Nuevo" },
    { id: "contactado", nombre: "Contactado", corto: "Contactado" },
    { id: "respondio", nombre: "Respondió", corto: "Respondió" },
    { id: "interesado", nombre: "Interesado", corto: "Interesado" },
    { id: "propuesta_enviada", nombre: "Propuesta enviada", corto: "Propuesta" },
    { id: "negociando", nombre: "Negociando", corto: "Negociando" },
    { id: "cerrado", nombre: "Cerrado", corto: "Cerrado" },
    { id: "perdido", nombre: "Perdido", corto: "Perdido" }
  ];

  /* Estados que cuentan como "trato vivo": ni ganado ni perdido. */
  var ESTADOS_ABIERTOS = [
    "nuevo", "contactado", "respondio", "interesado",
    "propuesta_enviada", "negociando"
  ];

  /* Un lead caliente ya mostró intención concreta. Es el subconjunto al que
     hay que prestarle atención hoy. */
  var ESTADOS_CALIENTES = ["interesado", "propuesta_enviada", "negociando"];

  var ESTADOS_PROYECTO = [
    { id: "pendiente", nombre: "Pendiente" },
    { id: "en_progreso", nombre: "En progreso" },
    { id: "esperando_cliente", nombre: "Esperando cliente" },
    { id: "revision", nombre: "Revisión" },
    { id: "entregado", nombre: "Entregado" },
    { id: "finalizado", nombre: "Finalizado" }
  ];

  var PROYECTOS_ACTIVOS = ["pendiente", "en_progreso", "esperando_cliente", "revision"];

  var PRIORIDADES = [
    { id: "baja", nombre: "Baja" },
    { id: "media", nombre: "Media" },
    { id: "alta", nombre: "Alta" },
    { id: "urgente", nombre: "Urgente" }
  ];

  var ESTADOS_TAREA = [
    { id: "pendiente", nombre: "Pendiente" },
    { id: "en_progreso", nombre: "En progreso" },
    { id: "completada", nombre: "Completada" }
  ];

  var METODOS_PAGO = [
    { id: "transferencia", nombre: "Transferencia" },
    { id: "efectivo", nombre: "Efectivo" },
    { id: "mercadopago", nombre: "Mercado Pago" },
    { id: "paypal", nombre: "PayPal" },
    { id: "cripto", nombre: "Cripto" },
    { id: "otro", nombre: "Otro" }
  ];

  var ESTADOS_PAGO = [
    { id: "pendiente", nombre: "Pendiente" },
    { id: "parcial", nombre: "Parcial" },
    { id: "pagado", nombre: "Pagado" }
  ];

  var MONEDAS = [
    { id: "ARS", nombre: "Peso argentino (ARS)", simbolo: "$" },
    { id: "USD", nombre: "Dólar (USD)", simbolo: "US$" },
    { id: "MXN", nombre: "Peso mexicano (MXN)", simbolo: "MX$" },
    { id: "EUR", nombre: "Euro (EUR)", simbolo: "€" }
  ];

  /* Los servicios que ZEK vende hoy. Se siembran la primera vez y después se
     administran desde Ajustes. */
  var SERVICIOS_INICIALES = [
    "Desarrollo web",
    "Landing page",
    "Rediseño web",
    "Automatización WhatsApp",
    "Automatización Instagram",
    "SEO y optimización",
    "Integración de herramientas",
    "Mantenimiento web"
  ];

  var RUBROS_SUGERIDOS = [
    "Barbería", "Peluquería", "Estética", "Gastronomía", "Cafetería",
    "Indumentaria", "Joyería", "Inmobiliaria", "Estudio jurídico",
    "Consultorio", "Gimnasio", "Automotor", "Constructora", "Escribanía",
    "Veterinaria", "Óptica", "Farmacia", "Turismo", "Educación", "Otro"
  ];

  /* --- Acciones de ZEK AI ------------------------------------------------- */
  var ACCIONES_IA = [
    {
      id: "analizar",
      nombre: "Analizar prospecto",
      detalle: "Lee la ficha y detecta qué le falta al negocio y qué oportunidad hay."
    },
    {
      id: "primer_mensaje",
      nombre: "Primer mensaje",
      detalle: "Redacta el mensaje de apertura para Instagram o WhatsApp."
    },
    {
      id: "seguimiento",
      nombre: "Seguimiento",
      detalle: "Escribe el recordatorio para alguien que no contestó, sin sonar insistente."
    },
    {
      id: "propuesta",
      nombre: "Propuesta comercial",
      detalle: "Arma la propuesta con el servicio y el precio estimado de la ficha."
    },
    {
      id: "mensaje_demo",
      nombre: "Mensaje para enviar la demo",
      detalle: "Presenta la demo ya hecha y pide una devolución concreta."
    },
    {
      id: "cierre",
      nombre: "Intentar cerrar",
      detalle: "Empuja la decisión final cuando el trato está negociándose."
    },
    {
      id: "recuperar",
      nombre: "Recuperar prospecto",
      detalle: "Reabre la conversación con alguien que se enfrió o se perdió."
    }
  ];

  /* --- Búsqueda por id ---------------------------------------------------- */

  function buscarEn(lista, id) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) return lista[i];
    }
    return null;
  }

  function nombreEstado(id) {
    var e = buscarEn(ESTADOS, id);
    return e ? e.nombre : id;
  }

  function nombreEstadoProyecto(id) {
    var e = buscarEn(ESTADOS_PROYECTO, id);
    return e ? e.nombre : id;
  }

  function nombrePrioridad(id) {
    var p = buscarEn(PRIORIDADES, id);
    return p ? p.nombre : id;
  }

  function nombreEstadoTarea(id) {
    var e = buscarEn(ESTADOS_TAREA, id);
    return e ? e.nombre : id;
  }

  function nombreMetodoPago(id) {
    var m = buscarEn(METODOS_PAGO, id);
    return m ? m.nombre : "—";
  }

  function nombreEstadoPago(id) {
    var e = buscarEn(ESTADOS_PAGO, id);
    return e ? e.nombre : id;
  }

  /* --- Formato ------------------------------------------------------------ */

  var formateadores = {};

  function dinero(monto, moneda) {
    if (monto === null || monto === undefined || monto === "") return "—";
    var cod = moneda || "ARS";
    if (!formateadores[cod]) {
      formateadores[cod] = new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: cod,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
    }
    return formateadores[cod].format(Number(monto));
  }

  function numero(valor) {
    return new Intl.NumberFormat("es-AR").format(Number(valor) || 0);
  }

  function porcentaje(valor) {
    return (Math.round(Number(valor) * 10) / 10).toString().replace(".", ",") + "%";
  }

  /** Fecha corta: 02/09. Se usa en timelines y listas densas. */
  function fechaCorta(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d)) return "—";
    return String(d.getDate()).padStart(2, "0") + "/" +
           String(d.getMonth() + 1).padStart(2, "0");
  }

  /** Fecha completa: 2 sept 2026. */
  function fechaLarga(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString("es-AR", {
      day: "numeric", month: "short", year: "numeric"
    });
  }

  function fechaHora(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d)) return "—";
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" }) +
           " · " +
           d.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
  }

  /** "hace 3 días", "hoy", "en 2 días". Es lo que más se lee en el dashboard. */
  function relativo(iso) {
    if (!iso) return "—";
    var dias = diasDesde(iso);
    if (dias === null) return "—";
    if (dias === 0) return "hoy";
    if (dias === 1) return "ayer";
    if (dias === -1) return "mañana";
    if (dias > 0) return "hace " + dias + " días";
    return "en " + Math.abs(dias) + " días";
  }

  /** Días completos transcurridos desde `iso`. Negativo si está en el futuro. */
  function diasDesde(iso) {
    if (!iso) return null;
    var d = new Date(iso);
    if (isNaN(d)) return null;
    var a = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var hoy = new Date();
    var b = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    return Math.round((b - a) / 86400000);
  }

  /** Fecha de hoy en formato yyyy-mm-dd, para los <input type="date">. */
  function hoyISO() {
    var d = new Date();
    return d.getFullYear() + "-" +
           String(d.getMonth() + 1).padStart(2, "0") + "-" +
           String(d.getDate()).padStart(2, "0");
  }

  /** Suma días a una fecha y devuelve yyyy-mm-dd. */
  function sumarDias(dias) {
    var d = new Date();
    d.setDate(d.getDate() + dias);
    return d.getFullYear() + "-" +
           String(d.getMonth() + 1).padStart(2, "0") + "-" +
           String(d.getDate()).padStart(2, "0");
  }

  var MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun",
               "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  /** Clave yyyy-mm de una fecha, para agrupar ingresos por mes. */
  function claveMes(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return null;
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }

  function nombreMes(clave) {
    var partes = clave.split("-");
    return MESES[Number(partes[1]) - 1] + " " + partes[0].slice(2);
  }

  /* --- Normalización ------------------------------------------------------ */

  /** El Instagram se guarda siempre sin @ y en minúsculas. Si no, "@Barberia",
      "barberia" y "@barberia" serían tres negocios distintos. */
  function normalizarInstagram(valor) {
    if (!valor) return "";
    return valor.trim().replace(/^@+/, "").toLowerCase();
  }

  /** Deja solo dígitos: así el link de wa.me funciona siempre. */
  function normalizarWhatsapp(valor) {
    if (!valor) return "";
    return valor.replace(/[^\d]/g, "");
  }

  function urlConEsquema(url) {
    if (!url) return "";
    if (/^https?:\/\//i.test(url)) return url;
    return "https://" + url;
  }

  ZEK.modelo = {
    ESTADOS: ESTADOS,
    ESTADOS_ABIERTOS: ESTADOS_ABIERTOS,
    ESTADOS_CALIENTES: ESTADOS_CALIENTES,
    ESTADOS_PROYECTO: ESTADOS_PROYECTO,
    PROYECTOS_ACTIVOS: PROYECTOS_ACTIVOS,
    PRIORIDADES: PRIORIDADES,
    ESTADOS_TAREA: ESTADOS_TAREA,
    METODOS_PAGO: METODOS_PAGO,
    ESTADOS_PAGO: ESTADOS_PAGO,
    MONEDAS: MONEDAS,
    SERVICIOS_INICIALES: SERVICIOS_INICIALES,
    RUBROS_SUGERIDOS: RUBROS_SUGERIDOS,
    ACCIONES_IA: ACCIONES_IA,
    nombreEstado: nombreEstado,
    nombreEstadoProyecto: nombreEstadoProyecto,
    nombrePrioridad: nombrePrioridad,
    nombreEstadoTarea: nombreEstadoTarea,
    nombreMetodoPago: nombreMetodoPago,
    nombreEstadoPago: nombreEstadoPago,
    dinero: dinero,
    numero: numero,
    porcentaje: porcentaje,
    fechaCorta: fechaCorta,
    fechaLarga: fechaLarga,
    fechaHora: fechaHora,
    relativo: relativo,
    diasDesde: diasDesde,
    hoyISO: hoyISO,
    sumarDias: sumarDias,
    claveMes: claveMes,
    nombreMes: nombreMes,
    normalizarInstagram: normalizarInstagram,
    normalizarWhatsapp: normalizarWhatsapp,
    urlConEsquema: urlConEsquema
  };
})(window.ZEK);
