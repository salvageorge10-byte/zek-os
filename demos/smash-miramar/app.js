(function () {
  function $(id) { return document.getElementById(id); }
  function todos(s) { return [].slice.call(document.querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function pesos(n) { return '$' + n.toString().replace(/\B(?=(\d{3})+$)/g, '.'); }

  if (!LOCAL.cartaDeMuestra) todos('[data-muestra]').forEach(function (e) { e.remove(); });

  /* --- Hamburguesas dibujadas a partir de sus capas ------------------------ */
  var ALTO = { carne: 20, veggie: 20, cheddar: 7, panceta: 11, cebolla: 8, crispy: 14, lechuga: 12, tomate: 11, pepino: 8, huevo: 22, salsa: 6, bbq: 6 };
  function onda(y, a, n, amp, color) {
    var w = 260 / n, d = 'M20 ' + y + 'H280v' + a * .5;
    for (var i = 0; i < n; i++) d += 'q' + -w / 2 + ' ' + (i % 2 ? amp : amp * .4) + ' ' + -w + ' 0';
    return '<path fill="' + color + '" d="' + d + 'z"/>';
  }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? h / 2 : r) + '" fill="' + c + '"/>'; }
  function capa(tipo, y) {
    var a = ALTO[tipo], s = '', i;
    switch (tipo) {
      case 'carne': // borde irregular: es el encaje crocante de la smash
        s = 'M18 ' + (y + 5) + 'Q24 ' + y + ' 40 ' + y + 'H262Q276 ' + y + ' 283 ' + (y + 6) + 'l-4 5 7 5-14 4';
        for (i = 0; i < 12; i++) s += 'l-10 ' + (i % 2 ? 3 : -2) + 'l-10 ' + (i % 2 ? -3 : 2);
        return '<path fill="#5C1710" d="' + s + 'l-16-4 8-5z"/>' + rect(52, y + 5, 60, 3, '#8A3323') + rect(150, y + 9, 84, 3, '#8A3323');
      case 'veggie': return rect(20, y, 260, a, '#7A8B2F', 8);
      case 'cheddar': return '<path fill="#FFC223" d="M16 ' + y + 'H284l-34 ' + (a + 2) + '-22 9-26-9H120l-24 13-28-13H46z"/>';
      case 'panceta': return onda(y, a, 9, 16, '#B5302A') + '<path fill="none" stroke="#FFC9B0" stroke-width="3" d="M24 ' + (y + 4) + 'q16 5 32 0t32 0 32 0 32 0 32 0 32 0 32 0 24 0"/>';
      case 'cebolla': for (i = 0; i < 8; i++) s += '<ellipse cx="' + (40 + i * 31.5) + '" cy="' + (y + 5) + '" rx="19" ry="4" fill="none" stroke="' + (i % 2 ? '#E2B1CB' : '#F0D3A0') + '" stroke-width="3.5"/>'; return s;
      case 'crispy': for (i = 0; i < 9; i++) s += '<ellipse cx="' + (36 + i * 28.5) + '" cy="' + (y + 7 + (i % 2) * 2) + '" rx="17" ry="6" fill="none" stroke="' + (i % 2 ? '#C97A1E' : '#E39A3B') + '" stroke-width="5"/>'; return s;
      case 'lechuga': return onda(y, a, 9, 17, '#5DB02E');
      case 'tomate': for (i = 0; i < 3; i++) s += rect(24 + i * 86, y, 80, a, '#D9291C') + rect(32 + i * 86, y + 3, 64, 2.5, '#FF7A5C'); return s;
      case 'pepino': for (i = 0; i < 5; i++) s += rect(32 + i * 49, y, 42, a, '#4E8A2B') + rect(36 + i * 49, y + 2.5, 34, 2.5, '#B6D77A'); return s;
      case 'huevo': return '<path fill="#FFF" stroke="#E8DCD6" stroke-width="1.5" d="M14 ' + (y + 17) + 'q6-8 40-7h190q36 0 42 8-10 9-36 6-20-3-34 3t-50-2-60 3-52-4-40-7z"/><path fill="#FFA414" d="M102 ' + (y + 13) + 'q4-12 48-12t48 12z"/>';
      case 'salsa': return onda(y, a, 7, 14, '#F0803C');
      case 'bbq': return onda(y, a, 7, 14, '#7A1F14');
    }
    return '';
  }
  function armar(capas, carnes) {
    var l = [], i, k;
    for (i = 0; i < capas.length; i++) {
      if (capas[i] !== 'carne') { l.push(capas[i]); continue; }
      var queso = capas[i + 1] === 'cheddar';
      for (k = 0; k < carnes; k++) { if (queso) l.push('cheddar'); l.push('carne'); }
      if (queso) i++;
    }
    return l;
  }
  function dibujo(b, carnes) {
    var l = armar(b.capas, carnes), y = 216, s = rect(22, y, 256, 30, '#E39A3B', 13) + rect(22, y, 256, 7, '#FFE0A6', 3), partes = [];
    for (var i = l.length - 1; i >= 0; i--) { y -= ALTO[l[i]]; partes.push(capa(l[i], y)); }
    s += partes.join('');
    s += '<path fill="#E39A3B" d="M20 ' + (y - 6) + 'C20 ' + (y - 48) + ' 74 ' + (y - 62) + ' 150 ' + (y - 62) + 'S280 ' + (y - 48) + ' 280 ' + (y - 6) + 'Q280 ' + (y + 2) + ' 268 ' + (y + 2) + 'H32Q20 ' + (y + 2) + ' 20 ' + (y - 6) + 'z"/>' +
      '<path fill="none" stroke="#F6BE68" stroke-width="5" stroke-linecap="round" d="M42 ' + (y - 34) + 'q14-14 44-18"/>';
    [[90, 34, -20], [120, 48, 10], [150, 36, -8], [182, 49, 20], [208, 33, 12], [236, 24, 35], [66, 22, -35], [172, 20, 5], [122, 18, 15]].forEach(function (m) {
      s += '<ellipse cx="0" cy="0" rx="4.6" ry="2.6" fill="#FFF0CC" transform="translate(' + m[0] + ' ' + (y - m[1]) + ') rotate(' + m[2] + ')"/>';
    });
    return s;
  }

  /* --- Carta ---------------------------------------------------------------- */
  var tam = 1;
  function precio(b) { return b.precio + TAMANOS[tam].suma; }
  $('tamanos').innerHTML = TAMANOS.map(function (t, i) { return '<button type="button" data-t="' + i + '">' + esc(t.nombre) + '</button>'; }).join('');
  $('burgers').innerHTML = BURGERS.map(function (b) {
    return '<article class="burger" data-b="' + b.id + '"><svg viewBox="0 0 300 250" aria-hidden="true"></svg><h3>' + esc(b.nombre) + '</h3><p>' + esc(b.detalle) +
      '</p><div class="pie"><b></b><button type="button" class="sumar">Sumar</button></div></article>';
  }).join('');
  function pintarCarta() {
    todos('#tamanos button').forEach(function (e, i) { e.setAttribute('aria-pressed', i === tam); });
    BURGERS.forEach(function (b) {
      var e = document.querySelector('[data-b="' + b.id + '"]');
      e.querySelector('svg').innerHTML = dibujo(b, TAMANOS[tam].carnes);
      e.querySelector('b').textContent = pesos(precio(b));
      e.querySelector('.sumar').setAttribute('aria-label', 'Sumar ' + b.nombre + ' ' + TAMANOS[tam].nombre.toLowerCase());
    });
  }
  $('tamanos').addEventListener('click', function (e) { var t = e.target.closest('button'); if (t) { tam = +t.dataset.t; pintarCarta(); } });
  $('burgers').addEventListener('click', function (e) {
    if (!e.target.closest('.sumar')) return;
    var id = e.target.closest('.burger').dataset.b, b = BURGERS.filter(function (x) { return x.id === id; })[0];
    sumar(b.id + '-' + tam, b.nombre + ' ' + TAMANOS[tam].nombre.toLowerCase(), precio(b));
  });
  $('listas').innerHTML = EXTRAS.map(function (g) {
    return '<div><h2>' + esc(g.titulo) + '</h2><ul>' + g.items.map(function (i) {
      return '<li class="item"><span>' + esc(i.nombre) + '</span><b>' + pesos(i.precio) + '</b><button type="button" data-i="' + i.id + '" aria-label="Sumar ' + esc(i.nombre) + '">+</button></li>';
    }).join('') + '</ul></div>';
  }).join('');
  $('listas').addEventListener('click', function (e) {
    var x = e.target.closest('[data-i]'); if (!x) return;
    EXTRAS.forEach(function (g) { g.items.forEach(function (i) { if (i.id === x.dataset.i) sumar(i.id, i.nombre, i.precio); }); });
  });

  /* --- Pedido --------------------------------------------------------------- */
  var pedido = [], reloj;
  function sumar(id, nombre, valor) {
    var l = pedido.filter(function (x) { return x.id === id; })[0];
    if (l) l.n++; else pedido.push({ id: id, nombre: nombre, precio: valor, n: 1 });
    pintarPedido();
    $('toast').textContent = 'Sumaste ' + nombre; $('toast').classList.add('on');
    clearTimeout(reloj); reloj = setTimeout(function () { $('toast').classList.remove('on'); }, 1600);
  }
  function total() { return pedido.reduce(function (s, l) { return s + l.n * l.precio; }, 0); }
  function pintarPedido() {
    var n = pedido.reduce(function (s, l) { return s + l.n; }, 0);
    todos('[data-cuenta]').forEach(function (e) { e.textContent = n; });
    todos('[data-total]').forEach(function (e) { e.textContent = pesos(total()); });
    document.querySelector('.barra').hidden = !n;
    $('resto').hidden = !n;
    $('lineas').innerHTML = n ? pedido.map(function (l) {
      return '<div class="linea"><div>' + esc(l.nombre) + '<br><b>' + pesos(l.n * l.precio) + '</b></div><div class="cant"><button type="button" data-id="' + l.id + '" data-d="-1" aria-label="Quitar un ' + esc(l.nombre) + '">−</button><span>' + l.n +
        '</span><button type="button" data-id="' + l.id + '" data-d="1" aria-label="Sumar otro ' + esc(l.nombre) + '">+</button></div></div>';
    }).join('') : '<p class="vacio">Todavía no sumaste nada. Elegí una hamburguesa de la carta y aparece acá.</p>';
  }
  $('lineas').addEventListener('click', function (e) {
    var b = e.target.closest('[data-id]'); if (!b) return;
    pedido.forEach(function (l) { if (l.id === b.dataset.id) l.n += +b.dataset.d; });
    pedido = pedido.filter(function (l) { return l.n > 0; });
    var id = b.dataset.id, d = b.dataset.d;
    pintarPedido();
    (document.querySelector('[data-id="' + id + '"][data-d="' + d + '"]') || $('cerrar')).focus();
  });
  var dlg = $('pedido');
  todos('[data-abrir]').forEach(function (b) { b.addEventListener('click', function () { dlg.showModal(); }); });
  $('cerrar').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  function modo() { return document.querySelector('[name=modo]:checked').value; }
  $('form').addEventListener('change', function () { $('c-dir').hidden = modo() !== 'Delivery'; });
  $('form').addEventListener('input', function () { $('error').textContent = ''; });
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var falta = !$('nombre').value.trim() ? ['nombre', 'Escribí tu nombre para que sepan de quién es el pedido.'] :
      modo() === 'Delivery' && !$('direccion').value.trim() ? ['direccion', 'Escribí la dirección para que te lo puedan llevar.'] : null;
    $('error').textContent = falta ? falta[1] : '';
    if (falta) { $(falta[0]).focus(); return; }
    var m = ['Hola, soy ' + $('nombre').value.trim() + '. Quiero pedir:', '']
      .concat(pedido.map(function (l) { return l.n + ' x ' + l.nombre + ' (' + pesos(l.n * l.precio) + ')'; }), ['', 'Total: ' + pesos(total()), modo() === 'Delivery' ? 'Delivery a: ' + $('direccion').value.trim() : 'Lo paso a buscar']);
    if ($('notas').value.trim()) m.push('Aclaraciones: ' + $('notas').value.trim());
    window.open('https://wa.me/' + LOCAL.whatsapp + '?text=' + encodeURIComponent(m.join('\n')), '_blank', 'noopener');
  });

  /* --- Abierto o cerrado, con la hora de Argentina --------------------------- */
  function minutos(h) { var x = h.split(':'); return +x[0] * 60 + +x[1]; }
  function estado() {
    var h = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
    var t = minutos(h), a = minutos(LOCAL.abre), c = minutos(LOCAL.cierra), abierto = c > a ? t >= a && t < c : t >= a || t < c;
    document.querySelector('[data-estado]').textContent = abierto ? 'Abierto ahora, hasta las ' + LOCAL.cierra : 'Hoy abrimos a las ' + LOCAL.abre + '. Todos los días hasta las ' + LOCAL.cierra;
  }
  estado(); setInterval(estado, 60000);
  pintarCarta(); pintarPedido();
})();
