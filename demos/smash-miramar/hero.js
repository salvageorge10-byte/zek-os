/* La portada: una hamburguesa donde la carne es la palabra SMASH.
   p = 0 en reposo (letras altas), p = 1 aplastada. Un resorte mueve p. */
(function () {
  var escena = document.getElementById('escena'), svg = document.getElementById('burger');
  var lienzo = document.getElementById('chispas'), ctx = lienzo.getContext('2d');
  var tss = document.querySelector('.tss'), boton = document.getElementById('aplastar');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAYUSCULA = 0.675; // alto de mayúscula de Anybody, en em
  var p = 0, v = 0, meta = 0, W = 0, H = 0, golpe = false, chispas = [], corriendo = false, audio;

  svg.innerHTML =
    '<g id="abajo"></g><path id="hoja" fill="#5DB02E"/><g id="tomates"></g>' +
    '<text id="palabra" font-size="100" fill="#5C1710">SMASH</text>' +
    '<path id="queso" fill="#FFC223"/><path id="brillo" fill="none" stroke="#FFE28A" stroke-linecap="round"/>' +
    '<g id="arriba"></g>';
  function $(id) { return document.getElementById(id); }
  var palabra = $('palabra');

  // Semillas repartidas sobre la cúpula: x, y (0 a 1 dentro del pan) y giro
  var SEM = [[.2,.5,-40],[.29,.3,-25],[.36,.55,10],[.43,.2,-10],[.5,.42,30],[.57,.16,8],[.64,.5,-20],[.71,.27,25],[.8,.48,40],[.26,.68,15],[.5,.68,-12],[.74,.7,20]];

  function dibujar() {
    var q = Math.max(-0.08, Math.min(1.12, p));
    var B = Math.min(W * .9, 1120, H * 2.1), cx = W / 2;
    var ancho = B * (1 + .05 * q), x = cx - ancho / 2;
    var domo = Math.min(B * .2, H * .25) * (1 - .1 * q), base = Math.min(B * .1, H * .12) * (1 - .1 * q);
    var verde = base * .42, rojo = base * .36, piso = H + 2;
    var alta = H - domo - base - verde - rojo - H * .05;
    var alto = alta * (1 - q) + Math.max(alta * .2, B * .075) * q;

    // Pan de abajo
    var y = piso - base;
    $('abajo').innerHTML =
      '<path fill="#E39A3B" d="M' + x + ' ' + y + 'h' + ancho + 'v' + base * .35 + 'q0 ' + base * .65 + ' ' + -base * .8 + ' ' + base * .65 +
      'H' + (x + base * .8) + 'q' + -base * .8 + ' 0 ' + -base * .8 + ' ' + -base * .65 + 'z"/>' +
      '<rect fill="#FFE0A6" x="' + x + '" y="' + y + '" width="' + ancho + '" height="' + base * .2 + '"/>';

    // Tomate
    y -= rojo;
    var t = '', n = 3, tw = ancho * .31;
    for (var i = 0; i < n; i++) {
      var tx = x + ancho * .02 + i * (ancho * .325);
      t += '<rect fill="#D9291C" x="' + tx + '" y="' + y + '" width="' + tw + '" height="' + rojo + '" rx="' + rojo * .5 + '"/>' +
           '<rect fill="#FF7A5C" x="' + (tx + tw * .08) + '" y="' + (y + rojo * .25) + '" width="' + tw * .84 + '" height="' + rojo * .2 + '" rx="' + rojo * .1 + '"/>';
    }
    $('tomates').innerHTML = t;

    // Lechuga ondulada
    var ondas = 11, paso = ancho * 1.04 / ondas, lx = x - ancho * .02;
    y -= verde * .75;
    var d = 'M' + lx + ' ' + y + 'H' + (lx + paso * ondas) + 'v' + verde * .55;
    for (i = 0; i < ondas; i++) d += 'q' + -paso / 2 + ' ' + verde * (i % 2 ? 1.9 : 1.4) + ' ' + -paso + ' 0';
    $('hoja').setAttribute('d', d + 'z');

    // SMASH: el eje de ancho de la tipografía acompaña el aplaste
    palabra.style.fontVariationSettings = '"wght" 900,"wdth" ' + (50 + 100 * Math.max(0, Math.min(1, q))).toFixed(1);
    var largo = palabra.getComputedTextLength() || 300;
    var pw = ancho * .97;
    palabra.setAttribute('transform', 'translate(' + (cx - pw / 2) + ' ' + y + ') scale(' + pw / largo + ' ' + alto / (100 * MAYUSCULA) + ')');

    // Queso: chorrea más cuanto más se aprieta
    y -= alto;
    var qy = y - base * .18, qa = base * .5, gotas = [.25, 1, .4, .75, .2, 1.15, .5, .3, .9], gw = ancho / gotas.length;
    var tope = Math.min(alto * .34, base * 1.7), largoG = function (k) { return qa * .35 + gotas[k] * Math.min(tope, base * (.55 + .6 * q)); };
    d = 'M' + (x + ancho) + ' ' + qy + 'v' + qa * .5;
    var br = '';
    for (i = gotas.length - 1; i >= 0; i--) {
      var gx = x + gw * i, L = largoG(i), r = gw * .3, h0 = qy + qa * .5;
      d += 'Q' + (gx + gw * .82) + ' ' + h0 + ' ' + (gx + gw * .5 + r) + ' ' + (h0 + L * .5) +
           'V' + (h0 + L) + 'a' + r + ' ' + Math.min(r, L) + ' 0 0 1 ' + -2 * r + ' 0V' + (h0 + L * .5) +
           'Q' + (gx + gw * .18) + ' ' + h0 + ' ' + gx + ' ' + h0;
      if (gotas[i] > .7) br += 'M' + (gx + gw * .5 - r * .45) + ' ' + (h0 + L * .6) + 'V' + (h0 + L * .95);
    }
    $('queso').setAttribute('d', d + 'V' + qy + 'z');
    $('brillo').setAttribute('d', br); $('brillo').setAttribute('stroke-width', gw * .07);

    // Pan de arriba
    y = qy + 2;
    var s = '<path fill="#E39A3B" d="M' + x + ' ' + (y - domo * .12) + 'C' + x + ' ' + (y - domo * .85) + ' ' + (x + ancho * .2) + ' ' + (y - domo) + ' ' + cx + ' ' + (y - domo) +
      'S' + (x + ancho) + ' ' + (y - domo * .85) + ' ' + (x + ancho) + ' ' + (y - domo * .12) + 'Q' + (x + ancho) + ' ' + y + ' ' + (x + ancho - domo * .2) + ' ' + y + 'H' + (x + domo * .2) + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - domo * .12) + 'z"/>' +
      '<path fill="none" stroke="#F6BE68" stroke-linecap="round" stroke-width="' + domo * .09 + '" d="M' + (x + ancho * .07) + ' ' + (y - domo * .5) + 'Q' + (x + ancho * .14) + ' ' + (y - domo * .8) + ' ' + (x + ancho * .3) + ' ' + (y - domo * .87) + '"/>';
    SEM.forEach(function (m) {
      var sx = x + ancho * m[0], sy = y - domo + domo * m[1];
      s += '<ellipse fill="#FFF0CC" rx="' + domo * .062 + '" ry="' + domo * .036 + '" transform="translate(' + sx + ' ' + sy + ') rotate(' + m[2] + ')"/>';
    });
    $('arriba').innerHTML = s;

    tss.style.opacity = Math.max(0, Math.min(1, (q - .55) * 2.6));
    tss.style.transform = 'translateY(' + ((y - domo) / 2 - tss.offsetHeight / 2) + 'px) scaleY(' + (.6 + .4 * q) + ')';
    return { y: y, alto: alto, x: x, ancho: ancho };
  }

  function salpicar() {
    var g = dibujar(), col = ['#FFC223', '#FFC223', '#5C1710', '#D9291C', '#fff'];
    for (var i = 0; i < 46; i++) {
      var lado = i % 2 ? 1 : -1;
      chispas.push({ x: lado > 0 ? g.x + g.ancho * (.75 + Math.random() * .25) : g.x + g.ancho * Math.random() * .25,
        y: g.y + g.alto * Math.random(), vx: lado * (2 + Math.random() * 11), vy: -4 - Math.random() * 13,
        r: 3 + Math.random() * W * .006, c: col[i % col.length] });
    }
  }
  function pintarChispas(k) {
    ctx.clearRect(0, 0, W, H);
    chispas = chispas.filter(function (c) { return c.y < H + 40; });
    chispas.forEach(function (c) {
      c.vy += .6 * k; c.x += c.vx * k; c.y += c.vy * k;
      ctx.fillStyle = c.c; ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 7); ctx.fill();
    });
  }

  // Chirrido de plancha: ruido filtrado. Suena solo si la persona aplasta.
  function chirriar() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      var n = audio.sampleRate * .9, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2) * (Math.random() > .4 ? 1 : .2);
      var f = audio.createBufferSource(), hp = audio.createBiquadFilter(), g = audio.createGain();
      f.buffer = b; hp.type = 'highpass'; hp.frequency.value = 3200; g.gain.value = .12;
      f.connect(hp); hp.connect(g); g.connect(audio.destination); f.start();
    } catch (e) { /* sin audio no pasa nada */ }
  }

  var antes = 0;
  function cuadro(t) {
    var k = Math.min(2.5, (t - antes) / 16.67 || 1); antes = t;
    for (var paso = 0; paso < 4; paso++) { // pasos chicos: el resorte es estable a cualquier frecuencia
      var dt = k / 4;
      v += ((meta - p) * (meta ? .12 : .05) - v * (meta ? .3 : .16)) * dt; p += v * dt;
    }
    if (meta && p > .88 && !golpe) { golpe = true; salpicar(); }
    if (p < .4) golpe = false;
    dibujar(); pintarChispas(k);
    if (Math.abs(v) > .0004 || Math.abs(meta - p) > .001 || chispas.length) requestAnimationFrame(cuadro);
    else { p = meta; v = 0; corriendo = false; dibujar(); }
  }
  function mover(m) {
    meta = m; boton.classList.toggle('on', !!m);
    if (quieto) { p = m; dibujar(); return; }
    if (!corriendo) { corriendo = true; antes = performance.now(); requestAnimationFrame(cuadro); }
  }

  var suelta = 0, desde = 0, demo = 0;
  function apretar() { clearTimeout(suelta); clearTimeout(demo); desde = performance.now(); if (!meta) chirriar(); mover(1); }
  function soltar() { if (!meta) return; clearTimeout(suelta); suelta = setTimeout(function () { mover(0); }, Math.max(0, 450 - (performance.now() - desde))); }
  [escena, boton].forEach(function (el) {
    el.addEventListener('pointerdown', function (e) { if (e.button) return; apretar(); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  });
  addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar); addEventListener('blur', soltar);
  boton.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); apretar(); } });
  boton.addEventListener('keyup', soltar); boton.addEventListener('blur', soltar);

  function medir() {
    W = escena.clientWidth; H = escena.clientHeight;
    var r = Math.min(2, devicePixelRatio || 1);
    lienzo.width = W * r; lienzo.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    dibujar();
  }
  new ResizeObserver(medir).observe(escena);
  medir();
  var lista = document.fonts ? document.fonts.load('900 100px Anybody', 'SMASH') : Promise.resolve();
  lista.catch(function () {}).then(function () {
    dibujar();
    if (!quieto) demo = setTimeout(function () { mover(1); demo = setTimeout(function () { mover(0); }, 1100); }, 700);
  });
})();
