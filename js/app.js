/* ==========================================================================
   ZEK OS · aplicación
   --------------------------------------------------------------------------
   Router por hash, shell (sidebar + topbar) y búsqueda global.

   El hash se usa a propósito y no la History API: ZEK OS se abre haciendo
   doble clic en el archivo, sin servidor, y con rutas normales el navegador
   buscaría archivos que no existen. Con # todo funciona desde file://.
   ========================================================================== */

window.ZEK = window.ZEK || {};

(function (ZEK) {
  "use strict";

  var M = ZEK.modelo;
  var D = ZEK.datos;
  var U = ZEK.ui;

  /* La navegación va agrupada y no como una lista de siete cosas iguales: los
     grupos siguen el recorrido real de ZEK, de conseguir el cliente a
     entregarle el trabajo y cobrarlo. */
  var SECCIONES = [
    { ruta: "crm", nombre: "CRM", icono: "objetivo", grupo: "Comercial" },
    { ruta: "clientes", nombre: "Clientes", icono: "usuarios", grupo: "Comercial" },
    { ruta: "proyectos", nombre: "Proyectos", icono: "llave", grupo: "Operación" },
    { ruta: "tareas", nombre: "Tareas", icono: "tarea", grupo: "Operación" },
    { ruta: "finanzas", nombre: "Finanzas", icono: "billete", grupo: "Dinero" },
    { ruta: "ia", nombre: "ZEK AI", icono: "chispa", grupo: "Herramientas" }
  ];

  var rutaActual = { seccion: "", id: null };

  /* --- Router -------------------------------------------------------------- */

  function leerHash() {
    var hash = window.location.hash.replace(/^#\/?/, "");
    var partes = hash.split("/").filter(Boolean);
    return { seccion: partes[0] || "", id: partes[1] || null };
  }

  function navegar() {
    rutaActual = leerHash();
    pintar();
    window.scrollTo(0, 0);
  }

  /** Vuelve a dibujar la vista actual sin tocar el scroll. Lo llaman las
      vistas después de cada cambio de datos. */
  function repintar() {
    pintar();
  }

  function tituloDe(seccion) {
    if (!seccion) return "Dashboard";
    var s = SECCIONES.filter(function (x) { return x.ruta === seccion; })[0];
    if (s) return s.nombre;
    if (seccion === "ajustes") return "Ajustes";
    return "Dashboard";
  }

  function pintar() {
    var principal = document.getElementById("principal");
    var titulo = document.getElementById("titulo-seccion");

    pintarSidebar();
    titulo.textContent = tituloDe(rutaActual.seccion);
    document.title = tituloDe(rutaActual.seccion) + " · ZEK OS";

    var seccion = rutaActual.seccion;

    if (seccion === "crm" && rutaActual.id) {
      ZEK.vistas.ficha.render(principal, rutaActual.id, "#/crm");
    } else if (seccion === "clientes" && rutaActual.id) {
      ZEK.vistas.ficha.render(principal, rutaActual.id, "#/clientes");
    } else if (seccion === "crm") {
      ZEK.vistas.crm.render(principal);
    } else if (seccion === "clientes") {
      ZEK.vistas.clientes.render(principal);
    } else if (seccion === "proyectos") {
      ZEK.vistas.proyectos.render(principal);
    } else if (seccion === "finanzas") {
      ZEK.vistas.finanzas.render(principal);
    } else if (seccion === "tareas") {
      ZEK.vistas.tareas.render(principal);
    } else if (seccion === "ia") {
      ZEK.vistas.ia.render(principal);
    } else if (seccion === "ajustes") {
      ZEK.vistas.ajustes.render(principal);
    } else {
      ZEK.vistas.dashboard.render(principal);
    }
  }

  /* --- Sidebar -------------------------------------------------------------
     Los contadores no son decoración: dicen cuánto trabajo hay en cada
     sección sin tener que entrar a mirarla. */

  function contadores() {
    var cuentas = D.cuentas();
    return {
      crm: cuentas.filter(function (c) {
        return M.ESTADOS_ABIERTOS.indexOf(c.estado) !== -1;
      }).length,
      clientes: cuentas.filter(function (c) { return c.estado === "cerrado"; }).length,
      proyectos: D.proyectos().filter(function (p) {
        return M.PROYECTOS_ACTIVOS.indexOf(p.estado) !== -1;
      }).length,
      tareas: D.tareas().filter(function (t) {
        return t.estado !== "completada";
      }).length,
      finanzas: 0,
      ia: 0
    };
  }

  function pintarSidebar() {
    var nav = document.getElementById("sidebar-nav");
    var cuenta = contadores();
    var activa = rutaActual.seccion;

    var html = '<a class="nav-item ' + (activa === "" ? "activo" : "") +
      '" href="#/">' + U.ico("dashboard") + "<span>Dashboard</span></a>";

    var grupoAnterior = null;
    SECCIONES.forEach(function (s) {
      if (s.grupo !== grupoAnterior) {
        html += '<p class="grupo-nav">' + U.esc(s.grupo) + "</p>";
        grupoAnterior = s.grupo;
      }
      var n = cuenta[s.ruta];
      html += '<a class="nav-item ' + (activa === s.ruta ? "activo" : "") +
        '" href="#/' + s.ruta + '">' + U.ico(s.icono) +
        "<span style='flex:1'>" + U.esc(s.nombre) + "</span>" +
        (n ? '<span class="cuenta">' + n + "</span>" : "") + "</a>";
    });

    nav.innerHTML = html;

    var pie = document.getElementById("sidebar-pie");
    var d = D.cargar();
    pie.innerHTML =
      '<a class="nav-item ' + (activa === "ajustes" ? "activo" : "") +
      '" href="#/ajustes">' + U.ico("ajustes") + "<span>Ajustes</span></a>" +
      // Recuento total al pie: recuerda que los datos son locales y da una
      // señal rápida de que el almacenamiento está respondiendo.
      '<p class="grupo-nav" style="margin:8px 0 2px">' +
      d.cuentas.length + " fichas · local</p>";
  }

  /* --- Búsqueda global ------------------------------------------------------ */

  function conectarBusqueda() {
    var entrada = document.getElementById("busqueda-global");
    var caja = document.getElementById("resultados-busqueda");

    function cerrar() {
      caja.innerHTML = "";
      caja.style.display = "none";
    }

    entrada.addEventListener("input", function () {
      var resultados = D.buscar(this.value);
      if (!resultados.length) {
        if (this.value.trim().length >= 2) {
          caja.innerHTML = '<p class="low chico" style="padding:14px">' +
            "Sin resultados</p>";
          caja.style.display = "block";
        } else {
          cerrar();
        }
        return;
      }

      var html = "";
      resultados.forEach(function (r) {
        html += '<a class="nav-item" href="' + U.esc(r.ruta) + '" ' +
          'style="border-radius:0;padding:10px 14px">';
        html += '<div style="flex:1;min-width:0">';
        html += '<div class="truncar">' + U.esc(r.titulo) + "</div>";
        html += '<div class="chico low">' + U.esc(r.tipo) + " · " +
          U.esc(r.detalle) + "</div>";
        html += "</div>";
        html += "</a>";
      });
      caja.innerHTML = html;
      caja.style.display = "block";

      caja.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
          entrada.value = "";
          cerrar();
        });
      });
    });

    entrada.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") {
        this.value = "";
        cerrar();
        this.blur();
      }
    });

    document.addEventListener("click", function (evento) {
      if (!evento.target.closest("#caja-busqueda")) cerrar();
    });
  }

  /* --- Atajos de teclado ----------------------------------------------------
     Solo dos, y solo cuando no estás escribiendo en un campo. */

  function conectarAtajos() {
    document.addEventListener("keydown", function (evento) {
      var enCampo = /^(INPUT|TEXTAREA|SELECT)$/.test(evento.target.tagName);
      if (enCampo || evento.ctrlKey || evento.metaKey || evento.altKey) return;

      if (evento.key === "n" || evento.key === "N") {
        evento.preventDefault();
        ZEK.vistas.crm.abrirFormulario(null);
      }
      if (evento.key === "/") {
        evento.preventDefault();
        document.getElementById("busqueda-global").focus();
      }
    });
  }

  /* --- Menú en móvil -------------------------------------------------------- */

  function conectarMenu() {
    var sidebar = document.getElementById("sidebar");
    var velo = document.getElementById("velo");
    var boton = document.getElementById("boton-menu");

    function abrir() {
      sidebar.classList.add("abierta");
      velo.hidden = false;
    }
    function cerrar() {
      sidebar.classList.remove("abierta");
      velo.hidden = true;
    }

    boton.addEventListener("click", abrir);
    velo.addEventListener("click", cerrar);

    // Al navegar desde el cajón, se cierra solo.
    sidebar.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) cerrar();
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape") cerrar();
    });
  }

  /* --- Arranque ------------------------------------------------------------- */

  function iniciar() {
    D.cargar();

    // Si el navegador bloquea el almacenamiento, hay que decirlo: se puede
    // trabajar igual, pero nada se guarda al cerrar.
    var puedeGuardar = true;
    try {
      window.localStorage.setItem("zek-os:prueba", "1");
      window.localStorage.removeItem("zek-os:prueba");
    } catch (e) {
      puedeGuardar = false;
    }
    if (!puedeGuardar) {
      var aviso = document.createElement("div");
      aviso.className = "aviso aviso-peligro";
      aviso.style.margin = "16px 24px 0";
      aviso.innerHTML = U.ico("alerta") +
        "<div><strong>Este navegador tiene el almacenamiento bloqueado.</strong><br>" +
        "Podés usar ZEK OS, pero al cerrar la pestaña se pierde todo. " +
        "Suele pasar en modo incógnito.</div>";
      document.querySelector(".contenido").insertBefore(
        aviso, document.getElementById("principal")
      );
    }

    document.getElementById("boton-nuevo").addEventListener("click", function () {
      ZEK.vistas.crm.abrirFormulario(null);
    });

    conectarMenu();
    conectarBusqueda();
    conectarAtajos();

    // Cualquier cambio en los datos repinta la vista actual: así los
    // contadores de la sidebar y los totales nunca quedan desfasados.
    D.alCambiar(repintar);

    window.addEventListener("hashchange", navegar);
    navegar();
  }

  ZEK.app = {
    iniciar: iniciar,
    repintar: repintar,
    navegar: navegar
  };
})(window.ZEK);

document.addEventListener("DOMContentLoaded", function () {
  window.ZEK.app.iniciar();
});
