/* ==========================================================================
   ZEK OS · capa de datos
   --------------------------------------------------------------------------
   Todo vive en localStorage, en una sola clave. No hay servidor ni cuenta:
   la web se abre y funciona.

   Decisión central del modelo: PROSPECTO Y CLIENTE SON LA MISMA FICHA.
   Todo está en `cuentas` con un campo `estado` que atraviesa el pipeline
   entero. Un cliente es una cuenta con estado 'cerrado'. Cerrar una venta no
   copia datos a ninguna parte: cambia un campo. Por eso la timeline de un
   cliente arranca el día que lo cargaste como prospecto.

   Las actividades las escribe esta capa, no las vistas. Así la timeline no
   depende de que una pantalla se acuerde de registrar lo que hizo.
   ========================================================================== */

window.ZEK = window.ZEK || {};

(function (ZEK) {
  "use strict";

  var CLAVE = "zek-os:datos:v1";
  var M = ZEK.modelo;

  var estado = null;
  var suscriptores = [];

  /* --- Utilidades --------------------------------------------------------- */

  function id() {
    if (window.crypto && window.crypto.randomUUID) {
      return window.crypto.randomUUID();
    }
    return "id-" + Date.now().toString(36) + "-" +
           Math.random().toString(36).slice(2, 10);
  }

  function ahora() {
    return new Date().toISOString();
  }

  function vacio() {
    return {
      version: 1,
      cuentas: [],
      proyectos: [],
      ventas: [],
      tareas: [],
      notas: [],
      actividades: [],
      servicios: [],
      etiquetas: [],
      iaGeneraciones: [],
      ajustes: { monedaDefecto: "ARS", nombre: "" }
    };
  }

  function sembrar(base) {
    // El catálogo arranca con lo que ZEK vende hoy. Los precios se cargan
    // después en Ajustes; dejarlos en null es más honesto que inventarlos.
    M.SERVICIOS_INICIALES.forEach(function (nombre, i) {
      base.servicios.push({
        id: id(),
        nombre: nombre,
        descripcion: "",
        precioBase: null,
        moneda: base.ajustes.monedaDefecto,
        activo: true,
        orden: i + 1,
        creadoAt: ahora()
      });
    });
    return base;
  }

  /* --- Persistencia -------------------------------------------------------- */

  function cargar() {
    if (estado) return estado;
    var crudo = null;
    try {
      crudo = window.localStorage.getItem(CLAVE);
    } catch (e) {
      // Navegador con almacenamiento bloqueado: se trabaja en memoria y se
      // avisa desde la interfaz, en vez de romper.
      crudo = null;
    }
    if (!crudo) {
      estado = sembrar(vacio());
      guardar();
      return estado;
    }
    try {
      var leido = JSON.parse(crudo);
      var base = vacio();
      // Mezcla defensiva: si una versión anterior no tenía alguna colección,
      // se completa en vez de explotar más adelante.
      Object.keys(base).forEach(function (clave) {
        if (leido[clave] === undefined) leido[clave] = base[clave];
      });
      estado = leido;
    } catch (e) {
      estado = sembrar(vacio());
    }
    return estado;
  }

  function guardar() {
    try {
      window.localStorage.setItem(CLAVE, JSON.stringify(estado));
      return true;
    } catch (e) {
      return false;
    }
  }

  function cambio() {
    guardar();
    suscriptores.forEach(function (fn) { fn(); });
  }

  function alCambiar(fn) {
    suscriptores.push(fn);
  }

  /* --- Actividades: la timeline ------------------------------------------- */

  function registrar(tipo, descripcion, refs) {
    refs = refs || {};
    cargar().actividades.push({
      id: id(),
      cuentaId: refs.cuentaId || null,
      proyectoId: refs.proyectoId || null,
      tipo: tipo,
      descripcion: descripcion,
      metadata: refs.metadata || {},
      creadoAt: ahora()
    });
  }

  function actividadesDe(cuentaId) {
    return cargar().actividades
      .filter(function (a) { return a.cuentaId === cuentaId; })
      .sort(function (a, b) { return b.creadoAt.localeCompare(a.creadoAt); });
  }

  function actividadesRecientes(limite) {
    return cargar().actividades
      .slice()
      .sort(function (a, b) { return b.creadoAt.localeCompare(a.creadoAt); })
      .slice(0, limite || 8);
  }

  /* --- Cuentas: prospectos y clientes -------------------------------------- */

  function cuentas() {
    return cargar().cuentas;
  }

  function cuenta(idCuenta) {
    return cuentas().filter(function (c) { return c.id === idCuenta; })[0] || null;
  }

  function crearCuenta(datos) {
    var registro = {
      id: id(),
      negocio: (datos.negocio || "").trim(),
      nombreContacto: (datos.nombreContacto || "").trim(),
      instagram: M.normalizarInstagram(datos.instagram),
      whatsapp: M.normalizarWhatsapp(datos.whatsapp),
      email: (datos.email || "").trim(),
      ciudad: (datos.ciudad || "").trim(),
      rubro: (datos.rubro || "").trim(),
      sitioWebUrl: (datos.sitioWebUrl || "").trim(),
      demoUrl: (datos.demoUrl || "").trim(),
      servicioId: datos.servicioId || null,
      precioEstimado: datos.precioEstimado === "" || datos.precioEstimado === undefined
        ? null : Number(datos.precioEstimado),
      moneda: datos.moneda || cargar().ajustes.monedaDefecto,
      estado: datos.estado || "nuevo",
      motivoPerdida: "",
      etiquetas: datos.etiquetas || [],
      notas: (datos.notas || "").trim(),
      ultimoContactoAt: datos.ultimoContactoAt || null,
      proximoSeguimientoAt: datos.proximoSeguimientoAt || null,
      clienteDesde: null,
      creadoAt: ahora(),
      actualizadoAt: ahora()
    };
    if (registro.estado === "cerrado") registro.clienteDesde = ahora();

    cuentas().push(registro);
    registrar("cuenta_creada", "Prospecto creado: " + registro.negocio, {
      cuentaId: registro.id
    });
    cambio();
    return registro;
  }

  function actualizarCuenta(idCuenta, cambios) {
    var c = cuenta(idCuenta);
    if (!c) return null;

    var estadoPrevio = c.estado;

    Object.keys(cambios).forEach(function (clave) {
      c[clave] = cambios[clave];
    });

    if (cambios.instagram !== undefined) {
      c.instagram = M.normalizarInstagram(cambios.instagram);
    }
    if (cambios.whatsapp !== undefined) {
      c.whatsapp = M.normalizarWhatsapp(cambios.whatsapp);
    }
    if (cambios.precioEstimado !== undefined) {
      c.precioEstimado = cambios.precioEstimado === "" || cambios.precioEstimado === null
        ? null : Number(cambios.precioEstimado);
    }

    // Al cerrar por primera vez queda registrado desde cuándo es cliente.
    if (c.estado === "cerrado" && !c.clienteDesde) c.clienteDesde = ahora();

    // Una cuenta cerrada o perdida no arrastra un seguimiento pendiente.
    if (c.estado === "cerrado" || c.estado === "perdido") {
      c.proximoSeguimientoAt = null;
    }

    c.actualizadoAt = ahora();

    if (cambios.estado && cambios.estado !== estadoPrevio) {
      registrar(
        "estado_cambiado",
        M.nombreEstado(estadoPrevio) + " → " + M.nombreEstado(c.estado),
        { cuentaId: c.id, metadata: { desde: estadoPrevio, hasta: c.estado } }
      );
    }

    cambio();
    return c;
  }

  /** Marca contacto hoy y programa el próximo seguimiento. */
  function marcarContacto(idCuenta, diasHastaSeguimiento) {
    var c = cuenta(idCuenta);
    if (!c) return null;
    c.ultimoContactoAt = ahora();
    if (diasHastaSeguimiento !== null && diasHastaSeguimiento !== undefined) {
      c.proximoSeguimientoAt = M.sumarDias(diasHastaSeguimiento);
    }
    if (c.estado === "nuevo") c.estado = "contactado";
    c.actualizadoAt = ahora();
    registrar("contacto", "Contacto registrado", { cuentaId: c.id });
    cambio();
    return c;
  }

  function eliminarCuenta(idCuenta) {
    var d = cargar();
    d.cuentas = d.cuentas.filter(function (c) { return c.id !== idCuenta; });
    // Se va la cuenta y se va todo lo que colgaba de ella: no dejamos
    // proyectos ni ventas huérfanas apuntando a un id que ya no existe.
    d.proyectos = d.proyectos.filter(function (p) { return p.cuentaId !== idCuenta; });
    d.ventas = d.ventas.filter(function (v) { return v.cuentaId !== idCuenta; });
    d.tareas = d.tareas.filter(function (t) { return t.cuentaId !== idCuenta; });
    d.notas = d.notas.filter(function (n) { return n.cuentaId !== idCuenta; });
    d.actividades = d.actividades.filter(function (a) { return a.cuentaId !== idCuenta; });
    d.iaGeneraciones = d.iaGeneraciones.filter(function (g) {
      return g.cuentaId !== idCuenta;
    });
    cambio();
  }

  /** Cierre de venta en un solo paso: estado + venta + proyecto opcional. */
  function cerrarVenta(idCuenta, datos) {
    var c = cuenta(idCuenta);
    if (!c) return null;

    var estadoPrevio = c.estado;
    c.estado = "cerrado";
    if (!c.clienteDesde) c.clienteDesde = ahora();
    c.proximoSeguimientoAt = null;
    c.actualizadoAt = ahora();

    if (estadoPrevio !== "cerrado") {
      registrar("estado_cambiado",
        M.nombreEstado(estadoPrevio) + " → Cerrado",
        { cuentaId: c.id, metadata: { desde: estadoPrevio, hasta: "cerrado" } });
    }

    var proyectoId = null;
    if (datos.crearProyecto) {
      var p = crearProyecto({
        cuentaId: c.id,
        nombre: datos.nombreProyecto || c.negocio,
        servicioId: datos.servicioId || c.servicioId,
        precio: datos.monto,
        moneda: datos.moneda,
        fechaInicio: M.hoyISO(),
        fechaEntrega: datos.fechaEntrega || null
      }, true);
      proyectoId = p.id;
    }

    crearVenta({
      cuentaId: c.id,
      proyectoId: proyectoId,
      servicioId: datos.servicioId || c.servicioId,
      monto: datos.monto,
      moneda: datos.moneda,
      fecha: datos.fecha || M.hoyISO(),
      metodoPago: datos.metodoPago,
      estadoPago: datos.estadoPago,
      montoCobrado: datos.montoCobrado,
      notas: datos.notas
    }, true);

    cambio();
    return c;
  }

  /* --- Proyectos ----------------------------------------------------------- */

  function proyectos() { return cargar().proyectos; }

  function proyecto(idProyecto) {
    return proyectos().filter(function (p) { return p.id === idProyecto; })[0] || null;
  }

  function proyectosDe(idCuenta) {
    return proyectos().filter(function (p) { return p.cuentaId === idCuenta; });
  }

  function crearProyecto(datos, silencioso) {
    var registro = {
      id: id(),
      cuentaId: datos.cuentaId,
      servicioId: datos.servicioId || null,
      nombre: (datos.nombre || "").trim(),
      estado: datos.estado || "pendiente",
      progreso: Number(datos.progreso) || 0,
      precio: datos.precio === "" || datos.precio === undefined || datos.precio === null
        ? null : Number(datos.precio),
      moneda: datos.moneda || cargar().ajustes.monedaDefecto,
      fechaInicio: datos.fechaInicio || null,
      fechaEntrega: datos.fechaEntrega || null,
      demoUrl: (datos.demoUrl || "").trim(),
      urlFinal: (datos.urlFinal || "").trim(),
      dominio: (datos.dominio || "").trim(),
      hosting: (datos.hosting || "").trim(),
      notas: (datos.notas || "").trim(),
      creadoAt: ahora(),
      actualizadoAt: ahora()
    };
    proyectos().push(registro);
    registrar("proyecto_creado", "Proyecto iniciado: " + registro.nombre, {
      cuentaId: registro.cuentaId,
      proyectoId: registro.id
    });
    if (!silencioso) cambio();
    return registro;
  }

  function actualizarProyecto(idProyecto, cambios) {
    var p = proyecto(idProyecto);
    if (!p) return null;
    var estadoPrevio = p.estado;
    Object.keys(cambios).forEach(function (clave) { p[clave] = cambios[clave]; });
    if (cambios.precio !== undefined) {
      p.precio = cambios.precio === "" || cambios.precio === null
        ? null : Number(cambios.precio);
    }
    p.progreso = Math.max(0, Math.min(100, Number(p.progreso) || 0));
    p.actualizadoAt = ahora();

    if (cambios.estado && cambios.estado !== estadoPrevio) {
      registrar("proyecto_estado",
        "Proyecto " + p.nombre + ": " + M.nombreEstadoProyecto(estadoPrevio) +
        " → " + M.nombreEstadoProyecto(p.estado),
        { cuentaId: p.cuentaId, proyectoId: p.id });
    }
    cambio();
    return p;
  }

  function eliminarProyecto(idProyecto) {
    var d = cargar();
    d.proyectos = d.proyectos.filter(function (p) { return p.id !== idProyecto; });
    d.tareas.forEach(function (t) {
      if (t.proyectoId === idProyecto) t.proyectoId = null;
    });
    d.ventas.forEach(function (v) {
      if (v.proyectoId === idProyecto) v.proyectoId = null;
    });
    cambio();
  }

  /* --- Ventas -------------------------------------------------------------- */

  function ventas() { return cargar().ventas; }

  function venta(idVenta) {
    return ventas().filter(function (v) { return v.id === idVenta; })[0] || null;
  }

  function ventasDe(idCuenta) {
    return ventas().filter(function (v) { return v.cuentaId === idCuenta; });
  }

  function crearVenta(datos, silencioso) {
    var registro = {
      id: id(),
      cuentaId: datos.cuentaId,
      proyectoId: datos.proyectoId || null,
      servicioId: datos.servicioId || null,
      monto: Number(datos.monto) || 0,
      moneda: datos.moneda || cargar().ajustes.monedaDefecto,
      fecha: datos.fecha || M.hoyISO(),
      metodoPago: datos.metodoPago || "transferencia",
      estadoPago: datos.estadoPago || "pendiente",
      montoCobrado: Number(datos.montoCobrado) || 0,
      notas: (datos.notas || "").trim(),
      creadoAt: ahora()
    };
    if (registro.estadoPago === "pagado") registro.montoCobrado = registro.monto;

    ventas().push(registro);
    registrar("venta",
      "Venta registrada por " + M.dinero(registro.monto, registro.moneda),
      { cuentaId: registro.cuentaId, proyectoId: registro.proyectoId,
        metadata: { monto: registro.monto, moneda: registro.moneda } });
    if (!silencioso) cambio();
    return registro;
  }

  function actualizarVenta(idVenta, cambios) {
    var v = venta(idVenta);
    if (!v) return null;
    var pagoPrevio = v.estadoPago;
    Object.keys(cambios).forEach(function (clave) { v[clave] = cambios[clave]; });
    v.monto = Number(v.monto) || 0;
    v.montoCobrado = Number(v.montoCobrado) || 0;
    if (v.estadoPago === "pagado") v.montoCobrado = v.monto;
    if (v.estadoPago === "pendiente") v.montoCobrado = 0;

    if (cambios.estadoPago && cambios.estadoPago !== pagoPrevio &&
        cambios.estadoPago === "pagado") {
      registrar("cobro", "Cobro completo: " + M.dinero(v.monto, v.moneda),
        { cuentaId: v.cuentaId });
    }
    cambio();
    return v;
  }

  function eliminarVenta(idVenta) {
    var d = cargar();
    d.ventas = d.ventas.filter(function (v) { return v.id !== idVenta; });
    cambio();
  }

  /* --- Tareas -------------------------------------------------------------- */

  function tareas() { return cargar().tareas; }

  function tarea(idTarea) {
    return tareas().filter(function (t) { return t.id === idTarea; })[0] || null;
  }

  function tareasDe(idCuenta) {
    return tareas().filter(function (t) { return t.cuentaId === idCuenta; });
  }

  function crearTarea(datos) {
    var registro = {
      id: id(),
      titulo: (datos.titulo || "").trim(),
      descripcion: (datos.descripcion || "").trim(),
      cuentaId: datos.cuentaId || null,
      proyectoId: datos.proyectoId || null,
      prioridad: datos.prioridad || "media",
      estado: datos.estado || "pendiente",
      fechaLimite: datos.fechaLimite || null,
      completadaAt: null,
      orden: tareas().length,
      creadoAt: ahora(),
      actualizadoAt: ahora()
    };
    tareas().push(registro);
    cambio();
    return registro;
  }

  function actualizarTarea(idTarea, cambios) {
    var t = tarea(idTarea);
    if (!t) return null;
    var estadoPrevio = t.estado;
    Object.keys(cambios).forEach(function (clave) { t[clave] = cambios[clave]; });
    t.actualizadoAt = ahora();

    if (t.estado === "completada" && estadoPrevio !== "completada") {
      t.completadaAt = ahora();
      if (t.cuentaId) {
        registrar("tarea_completada", "Tarea completada: " + t.titulo,
          { cuentaId: t.cuentaId, proyectoId: t.proyectoId });
      }
    }
    if (t.estado !== "completada") t.completadaAt = null;

    cambio();
    return t;
  }

  function eliminarTarea(idTarea) {
    var d = cargar();
    d.tareas = d.tareas.filter(function (t) { return t.id !== idTarea; });
    cambio();
  }

  /* --- Notas --------------------------------------------------------------- */

  function notasDe(idCuenta) {
    return cargar().notas
      .filter(function (n) { return n.cuentaId === idCuenta; })
      .sort(function (a, b) { return b.creadoAt.localeCompare(a.creadoAt); });
  }

  function crearNota(datos) {
    var registro = {
      id: id(),
      cuentaId: datos.cuentaId || null,
      proyectoId: datos.proyectoId || null,
      contenido: (datos.contenido || "").trim(),
      creadoAt: ahora()
    };
    cargar().notas.push(registro);
    registrar("nota", registro.contenido.slice(0, 90), { cuentaId: registro.cuentaId });
    cambio();
    return registro;
  }

  function eliminarNota(idNota) {
    var d = cargar();
    d.notas = d.notas.filter(function (n) { return n.id !== idNota; });
    cambio();
  }

  /* --- Servicios ----------------------------------------------------------- */

  function servicios() { return cargar().servicios; }

  function serviciosActivos() {
    return servicios()
      .filter(function (s) { return s.activo; })
      .sort(function (a, b) { return a.orden - b.orden; });
  }

  function servicio(idServicio) {
    return servicios().filter(function (s) { return s.id === idServicio; })[0] || null;
  }

  function nombreServicio(idServicio) {
    var s = servicio(idServicio);
    return s ? s.nombre : "—";
  }

  function crearServicio(datos) {
    var registro = {
      id: id(),
      nombre: (datos.nombre || "").trim(),
      descripcion: (datos.descripcion || "").trim(),
      precioBase: datos.precioBase === "" || datos.precioBase === undefined ||
                  datos.precioBase === null ? null : Number(datos.precioBase),
      moneda: datos.moneda || cargar().ajustes.monedaDefecto,
      activo: datos.activo !== false,
      orden: servicios().length + 1,
      creadoAt: ahora()
    };
    servicios().push(registro);
    cambio();
    return registro;
  }

  function actualizarServicio(idServicio, cambios) {
    var s = servicio(idServicio);
    if (!s) return null;
    Object.keys(cambios).forEach(function (clave) { s[clave] = cambios[clave]; });
    if (cambios.precioBase !== undefined) {
      s.precioBase = cambios.precioBase === "" || cambios.precioBase === null
        ? null : Number(cambios.precioBase);
    }
    cambio();
    return s;
  }

  function eliminarServicio(idServicio) {
    var d = cargar();
    d.servicios = d.servicios.filter(function (s) { return s.id !== idServicio; });
    // Las cuentas que lo tenían quedan sin servicio, no apuntando a la nada.
    d.cuentas.forEach(function (c) {
      if (c.servicioId === idServicio) c.servicioId = null;
    });
    d.proyectos.forEach(function (p) {
      if (p.servicioId === idServicio) p.servicioId = null;
    });
    d.ventas.forEach(function (v) {
      if (v.servicioId === idServicio) v.servicioId = null;
    });
    cambio();
  }

  /* --- Etiquetas ----------------------------------------------------------- */

  function etiquetas() { return cargar().etiquetas; }

  function crearEtiqueta(nombre) {
    var limpio = (nombre || "").trim();
    if (!limpio) return null;
    var existe = etiquetas().filter(function (e) {
      return e.nombre.toLowerCase() === limpio.toLowerCase();
    })[0];
    if (existe) return existe;
    var registro = { id: id(), nombre: limpio, creadoAt: ahora() };
    etiquetas().push(registro);
    cambio();
    return registro;
  }

  function eliminarEtiqueta(idEtiqueta) {
    var d = cargar();
    var etq = d.etiquetas.filter(function (e) { return e.id === idEtiqueta; })[0];
    d.etiquetas = d.etiquetas.filter(function (e) { return e.id !== idEtiqueta; });
    if (etq) {
      d.cuentas.forEach(function (c) {
        c.etiquetas = (c.etiquetas || []).filter(function (n) {
          return n !== etq.nombre;
        });
      });
    }
    cambio();
  }

  /* --- ZEK AI -------------------------------------------------------------- */

  function generacionesDe(idCuenta) {
    return cargar().iaGeneraciones
      .filter(function (g) { return g.cuentaId === idCuenta; })
      .sort(function (a, b) { return b.creadoAt.localeCompare(a.creadoAt); });
  }

  function guardarGeneracion(datos) {
    var registro = {
      id: id(),
      cuentaId: datos.cuentaId,
      accion: datos.accion,
      entrada: datos.entrada || {},
      salida: datos.salida || "",
      modelo: datos.modelo || null,
      creadoAt: ahora()
    };
    cargar().iaGeneraciones.push(registro);
    cambio();
    return registro;
  }

  /* --- Ajustes ------------------------------------------------------------- */

  function ajustes() { return cargar().ajustes; }

  function actualizarAjustes(cambios) {
    var a = ajustes();
    Object.keys(cambios).forEach(function (clave) { a[clave] = cambios[clave]; });
    cambio();
    return a;
  }

  /* --- Copia de seguridad --------------------------------------------------
     localStorage no es eterno: si limpiás el navegador, se va. Por eso hay
     exportar e importar de verdad, no como adorno. */

  function exportar() {
    return JSON.stringify(cargar(), null, 2);
  }

  function importar(texto) {
    var leido = JSON.parse(texto);
    if (!leido || typeof leido !== "object" || !Array.isArray(leido.cuentas)) {
      throw new Error("El archivo no tiene el formato de una copia de ZEK OS.");
    }
    var base = vacio();
    Object.keys(base).forEach(function (clave) {
      if (leido[clave] === undefined) leido[clave] = base[clave];
    });
    estado = leido;
    cambio();
  }

  function borrarTodo() {
    estado = sembrar(vacio());
    cambio();
  }

  /* --- Métricas del dashboard ---------------------------------------------- */

  function metricas() {
    var d = cargar();
    var mesActual = M.claveMes(new Date().toISOString());
    var anioActual = new Date().getFullYear();

    var ingresosMes = 0, ingresosAnio = 0, ingresosTotales = 0, cobrado = 0;
    d.ventas.forEach(function (v) {
      var monto = Number(v.monto) || 0;
      ingresosTotales += monto;
      cobrado += Number(v.montoCobrado) || 0;
      if (M.claveMes(v.fecha) === mesActual) ingresosMes += monto;
      if (new Date(v.fecha).getFullYear() === anioActual) ingresosAnio += monto;
    });

    var prospectos = d.cuentas.filter(function (c) {
      return M.ESTADOS_ABIERTOS.indexOf(c.estado) !== -1;
    });
    var nuevos = d.cuentas.filter(function (c) { return c.estado === "nuevo"; });
    var calientes = d.cuentas.filter(function (c) {
      return M.ESTADOS_CALIENTES.indexOf(c.estado) !== -1;
    });
    var clientes = d.cuentas.filter(function (c) { return c.estado === "cerrado"; });
    var perdidos = d.cuentas.filter(function (c) { return c.estado === "perdido"; });
    var activos = d.proyectos.filter(function (p) {
      return M.PROYECTOS_ACTIVOS.indexOf(p.estado) !== -1;
    });

    // La conversión se mide sobre tratos resueltos: incluir los que todavía
    // están en el pipeline la haría bajar sin que nada haya salido mal.
    var resueltos = clientes.length + perdidos.length;
    var conversion = resueltos > 0 ? (clientes.length / resueltos) * 100 : 0;

    return {
      ingresosMes: ingresosMes,
      ingresosAnio: ingresosAnio,
      ingresosTotales: ingresosTotales,
      cobrado: cobrado,
      porCobrar: ingresosTotales - cobrado,
      ventas: d.ventas.length,
      ticket: d.ventas.length ? ingresosTotales / d.ventas.length : 0,
      prospectos: prospectos.length,
      nuevos: nuevos.length,
      calientes: calientes.length,
      clientes: clientes.length,
      perdidos: perdidos.length,
      proyectosActivos: activos.length,
      conversion: conversion,
      moneda: d.ajustes.monedaDefecto
    };
  }

  /** Seguimientos vencidos y de hoy: lo primero que se mira a la mañana. */
  function seguimientosPendientes() {
    return cuentas()
      .filter(function (c) {
        if (!c.proximoSeguimientoAt) return false;
        if (c.estado === "cerrado" || c.estado === "perdido") return false;
        return M.diasDesde(c.proximoSeguimientoAt) >= 0;
      })
      .sort(function (a, b) {
        return a.proximoSeguimientoAt.localeCompare(b.proximoSeguimientoAt);
      });
  }

  function tareasPendientes() {
    return tareas()
      .filter(function (t) { return t.estado !== "completada"; })
      .sort(function (a, b) {
        if (!a.fechaLimite && !b.fechaLimite) return 0;
        if (!a.fechaLimite) return 1;
        if (!b.fechaLimite) return -1;
        return a.fechaLimite.localeCompare(b.fechaLimite);
      });
  }

  /** Ingresos agrupados por mes, para el gráfico de Finanzas. */
  function ingresosPorMes(cantidadMeses) {
    var meses = [];
    var hoy = new Date();
    for (var i = cantidadMeses - 1; i >= 0; i--) {
      var d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
      var clave = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
      meses.push({ clave: clave, etiqueta: M.nombreMes(clave), total: 0 });
    }
    ventas().forEach(function (v) {
      var clave = M.claveMes(v.fecha);
      for (var i = 0; i < meses.length; i++) {
        if (meses[i].clave === clave) meses[i].total += Number(v.monto) || 0;
      }
    });
    return meses;
  }

  /** Ranking de servicios por facturación. */
  function ingresosPorServicio() {
    var mapa = {};
    ventas().forEach(function (v) {
      var nombre = v.servicioId ? nombreServicio(v.servicioId) : "Sin servicio";
      mapa[nombre] = (mapa[nombre] || 0) + (Number(v.monto) || 0);
    });
    return Object.keys(mapa)
      .map(function (nombre) { return { nombre: nombre, total: mapa[nombre] }; })
      .sort(function (a, b) { return b.total - a.total; });
  }

  /** Búsqueda global: cuentas, proyectos y tareas en una sola pasada. */
  function buscar(termino) {
    var t = (termino || "").trim().toLowerCase();
    if (t.length < 2) return [];
    var resultados = [];

    cuentas().forEach(function (c) {
      var texto = [c.negocio, c.nombreContacto, c.instagram, c.ciudad, c.rubro]
        .join(" ").toLowerCase();
      if (texto.indexOf(t) !== -1) {
        resultados.push({
          tipo: c.estado === "cerrado" ? "Cliente" : "Prospecto",
          titulo: c.negocio,
          detalle: c.rubro || c.ciudad || M.nombreEstado(c.estado),
          ruta: (c.estado === "cerrado" ? "#/clientes/" : "#/crm/") + c.id
        });
      }
    });

    proyectos().forEach(function (p) {
      if (p.nombre.toLowerCase().indexOf(t) !== -1) {
        resultados.push({
          tipo: "Proyecto",
          titulo: p.nombre,
          detalle: M.nombreEstadoProyecto(p.estado),
          ruta: "#/proyectos"
        });
      }
    });

    tareas().forEach(function (ta) {
      if (ta.titulo.toLowerCase().indexOf(t) !== -1) {
        resultados.push({
          tipo: "Tarea",
          titulo: ta.titulo,
          detalle: M.nombrePrioridad(ta.prioridad),
          ruta: "#/tareas"
        });
      }
    });

    return resultados.slice(0, 12);
  }

  ZEK.datos = {
    cargar: cargar,
    alCambiar: alCambiar,
    nuevoId: id,

    cuentas: cuentas,
    cuenta: cuenta,
    crearCuenta: crearCuenta,
    actualizarCuenta: actualizarCuenta,
    marcarContacto: marcarContacto,
    eliminarCuenta: eliminarCuenta,
    cerrarVenta: cerrarVenta,

    proyectos: proyectos,
    proyecto: proyecto,
    proyectosDe: proyectosDe,
    crearProyecto: crearProyecto,
    actualizarProyecto: actualizarProyecto,
    eliminarProyecto: eliminarProyecto,

    ventas: ventas,
    venta: venta,
    ventasDe: ventasDe,
    crearVenta: crearVenta,
    actualizarVenta: actualizarVenta,
    eliminarVenta: eliminarVenta,

    tareas: tareas,
    tarea: tarea,
    tareasDe: tareasDe,
    crearTarea: crearTarea,
    actualizarTarea: actualizarTarea,
    eliminarTarea: eliminarTarea,

    notasDe: notasDe,
    crearNota: crearNota,
    eliminarNota: eliminarNota,

    servicios: servicios,
    serviciosActivos: serviciosActivos,
    servicio: servicio,
    nombreServicio: nombreServicio,
    crearServicio: crearServicio,
    actualizarServicio: actualizarServicio,
    eliminarServicio: eliminarServicio,

    etiquetas: etiquetas,
    crearEtiqueta: crearEtiqueta,
    eliminarEtiqueta: eliminarEtiqueta,

    actividadesDe: actividadesDe,
    actividadesRecientes: actividadesRecientes,

    generacionesDe: generacionesDe,
    guardarGeneracion: guardarGeneracion,

    ajustes: ajustes,
    actualizarAjustes: actualizarAjustes,

    exportar: exportar,
    importar: importar,
    borrarTodo: borrarTodo,

    metricas: metricas,
    seguimientosPendientes: seguimientosPendientes,
    tareasPendientes: tareasPendientes,
    ingresosPorMes: ingresosPorMes,
    ingresosPorServicio: ingresosPorServicio,
    buscar: buscar
  };
})(window.ZEK);
