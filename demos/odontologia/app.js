{
  const N = window.NEGOCIO, $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, dos = n => String(n).padStart(2, '0');
  const TRAT = id => N.tratamientos.find(t => t.id === id), PROF = id => N.equipo.find(p => p.id === id);
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const wa = texto => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;

  /* ---------- Datos del negocio en la página ---------- */
  for (const k in N.colores) document.documentElement.style.setProperty('--' + k, N.colores[k]);
  $$('[data-n]').forEach(e => { e.textContent = N[e.dataset.n]; });
  $$('[data-tel]').forEach(e => { e.textContent = N.telefono; e.href = 'tel:' + N.telefono.replace(/[^\d+]/g, ''); });
  $$('[data-mail]').forEach(e => { e.textContent = N.email; e.href = 'mailto:' + N.email; });
  $$('[data-wa]').forEach(e => { e.href = wa(`Hola ${N.nombre}, quiero hacer una consulta.`); });
  if (N.instagram) { $('#ig').hidden = false; $('#ig a').textContent = '@' + N.instagram; $('#ig a').href = 'https://www.instagram.com/' + N.instagram; }
  if (N.nombre !== 'Nácar') document.title = `${N.nombre}, ${N.rubro.toLowerCase()}`;
  $('#mapa').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(N.mapa);
  $('#nota').textContent = N.muestra ? `Sitio de muestra. ${N.nombre}, su equipo y sus datos son ficticios. Fotos de Unsplash.` : `© ${new Date().getFullYear()} ${N.nombre}`;
  $('#motivo').innerHTML = N.tratamientos.map(t => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('');
  $('#motivo').value = 'limpieza'; if (!$('#motivo').value) $('#motivo').selectedIndex = 0;
  const tira = N.tratamientos.map(t => `<span>${esc(t.nombre)}</span>`).join(''); $('#cinta div').innerHTML = tira.repeat(4);
  $('#mosaico').innerHTML = N.tratamientos.map(t => `<button data-t="${t.id}"><img src="fotos/${t.foto}.webp" alt="" loading="lazy" style="object-position:${t.foco}"><span><b>${esc(t.nombre)}</b>${esc(t.corto)}</span></button>`).join('');
  $('#pieTrat').innerHTML = N.tratamientos.map(t => `<li><button data-t="${t.id}">${esc(t.nombre)}</button></li>`).join('');
  $('#riel').innerHTML = N.recorrido.map(r => `<figure><img src="fotos/${r.foto}.webp" alt="${esc(r.pie)}" loading="lazy" draggable="false"><figcaption>${esc(r.pie)}</figcaption></figure>`).join('');
  const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  $('#gente').innerHTML = N.equipo.map(p => `<article><div class="rt"><img src="fotos/${p.foto}.webp" alt="${esc(p.nombre)} trabajando" loading="lazy" style="object-position:${p.foco}"></div><h3>${esc(p.nombre)}</h3><p>${esc(p.hace)}</p><p>${lista(p.dias.map(d => DIAS[d])).replace(/^./, c => c.toUpperCase())}</p><button data-p="${p.id}">Ver sus horarios</button></article>`).join('');
  $('#dudas').innerHTML = N.dudas.map(([q, r], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('');

  /* Buscador por síntoma */
  const CASOS = [['Todos', null], ['Me duele', ['urgencia', 'conducto']], ['Me falta un diente', ['implantes']], ['Tengo los dientes torcidos', ['ortodoncia', 'carillas']], ['Quiero dientes más blancos', ['blanqueamiento', 'carillas', 'limpieza']], ['Es para mi hijo', ['chicos', 'ortodoncia']]].filter(c => !c[1] || c[1].some(TRAT));
  $('#chips').innerHTML = CASOS.map((c, i) => `<button aria-pressed="${!i}">${c[0]}</button>`).join('');
  $$('#chips button').forEach((b, i) => b.addEventListener('click', () => {
    $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('#mosaico button').forEach(m => m.classList.toggle('no', !!CASOS[i][1] && !CASOS[i][1].includes(m.dataset.t)));
  }));

  /* ---------- Horarios ---------- */
  const aMin = h => { const [a, b] = h.split(':'); return +a * 60 + +b; }, aHora = m => `${dos(m / 60 | 0)}:${dos(m % 60)}`;
  const clave = d => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`, deClave = k => { const [a, m, d] = k.split('-'); return new Date(+a, m - 1, +d); };
  const tramos = d => N.feriados.includes(clave(d).slice(5)) ? [] : N.horarios[d.getDay()] || [];
  {
    const h = new Date(), m = h.getHours() * 60 + h.getMinutes(), t = tramos(h), si = t.find(([a, b]) => m >= aMin(a) && m < aMin(b)), el = $('#abierto');
    el.classList.toggle('si', !!si);
    if (si) el.textContent = `Abierto hasta las ${si[1]}`;
    else {
      const hoy = t.find(([a]) => aMin(a) > m); let txt = hoy ? `Cerrado, abre a las ${hoy[0]}` : '';
      for (let i = 1; !txt && i < 15; i++) { const d = new Date(h.getFullYear(), h.getMonth(), h.getDate() + i), x = tramos(d); if (x.length) txt = `Cerrado, abre ${i === 1 ? 'mañana' : 'el ' + DIAS[d.getDay()]} a las ${x[0][0]}`; }
      el.textContent = txt || 'Cerrado';
    }
    $('#horas tbody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr${d === h.getDay() ? ' class="hoy"' : ''}><td>${DIAS[d]}</td><td>${(N.horarios[d] || []).map(x => x.join(' a ')).join('<br>') || 'Cerrado'}</td></tr>`).join('');
  }

  /* ---------- Turnero ---------- */
  const CAJON = 'turnos-' + N.nombre;
  const leer = () => { try { return JSON.parse(localStorage.getItem(CAJON)) || []; } catch { return memoria; } };
  let memoria = [];
  const guardar = l => { memoria = l; try { localStorage.setItem(CAJON, JSON.stringify(l)); } catch { /* sin almacenamiento: queda en memoria */ } };
  const PASO = 30, ANTICIPO = 120, LIMITE = 60;
  const vacio = () => ({ paso: 1, trat: null, prof: null, dia: null, hora: null, mes: null, atiende: null, nombre: '', tel: '', nota: '', id: null, cambia: null });
  let E = vacio();

  const libres = (trat, prof, d) => {
    const t = TRAT(trat), ahora = new Date(), k = clave(d), tom = leer().filter(x => x.dia === k && x.id !== E.cambia), out = new Map();
    for (const id of prof ? [prof] : t.quien) {
      const p = PROF(id); if (!p || !p.dias.includes(d.getDay())) continue;
      for (const [a, b] of tramos(d)) for (let m = aMin(a); m + t.min <= aMin(b); m += PASO) {
        if (new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, m) - ahora < ANTICIPO * 6e4) continue;
        if (tom.some(x => x.atiende === id && m < aMin(x.hora) + x.min && m + t.min > aMin(x.hora))) continue;
        if (!out.has(m)) out.set(m, id);
      }
    }
    return [...out].sort((x, y) => x[0] - y[0]);
  };
  const primero = (trat, prof) => { const h = new Date(); for (let i = 0; i <= LIMITE; i++) { const d = new Date(h.getFullYear(), h.getMonth(), h.getDate() + i), l = libres(trat, prof, d); if (l.length) return { d, l }; } return null; };
  const largo = k => { const d = deClave(k); return `${DIAS[d.getDay()]} ${d.getDate()} de ${d.toLocaleDateString('es-AR', { month: 'long' })}`; };

  const caja = $('#caja');
  const pintar = (foco = true) => {
    const t = E.trat && TRAT(E.trat), prog = `<div class="prog" role="img" aria-label="Paso ${Math.min(E.paso, 4)} de 4">${[1, 2, 3, 4].map(i => `<i class="${i <= E.paso ? 'si' : ''}"></i>`).join('')}</div>`;
    const atras = E.paso > 1 && E.paso < 5 ? '<button class="volver" data-a="atras">Volver al paso anterior</button>' : '';
    let h = '';
    if (E.paso === 1) h = `<h3 tabindex="-1">¿Para qué es el turno?</h3><div class="ops">${N.tratamientos.map(x => `<button data-trat="${x.id}"><b>${esc(x.nombre)}</b><small>Primer turno de ${x.min} minutos</small></button>`).join('')}</div>`;
    if (E.paso === 2) h = `<h3 tabindex="-1">¿Con quién?</h3><div class="ops">${t.quien.length > 1 ? '<button data-prof=""><b>Con cualquiera</b><small>Muestra el primer horario libre</small></button>' : ''}${t.quien.map(PROF).map(p => `<button data-prof="${p.id}"><b>${esc(p.nombre)}</b><small>${esc(p.hace)}</small></button>`).join('')}</div>`;
    if (E.paso === 3) {
      const hoy = new Date(); if (!E.mes) { const p = E.dia ? deClave(E.dia) : (primero(E.trat, E.prof) || { d: hoy }).d; E.mes = clave(p).slice(0, 7); if (!E.dia && primero(E.trat, E.prof)) E.dia = clave(p); }
      const [a, m] = E.mes.split('-').map(Number), ini = new Date(a, m - 1, 1), cant = new Date(a, m, 0).getDate(), hueco = (ini.getDay() + 6) % 7, tope = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + LIMITE);
      let c = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'].map(x => `<small>${x}</small>`).join('') + '<span></span>'.repeat(hueco);
      for (let i = 1; i <= cant; i++) { const d = new Date(a, m - 1, i), k = clave(d), ok = d <= tope && d >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) && libres(E.trat, E.prof, d).length; c += `<button data-dia="${k}" ${ok ? '' : 'disabled'} aria-pressed="${k === E.dia}" aria-label="${largo(k)}${ok ? '' : ', sin turnos'}">${i}</button>`; }
      const ls = E.dia ? libres(E.trat, E.prof, deClave(E.dia)) : [], man = ls.filter(x => x[0] < 780), tar = ls.filter(x => x[0] >= 780), blo = (n, l) => l.length ? `<b>${n}</b><div class="hs">${l.map(([x, id]) => `<button data-hora="${aHora(x)}" data-at="${id}">${aHora(x)}</button>`).join('')}</div>` : '';
      h = `<h3 tabindex="-1">¿Qué día y a qué hora?</h3><div class="mes"><span>${ini.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })}</span><div class="flechas"><button data-mes="-1" aria-label="Mes anterior" ${ini <= hoy ? 'disabled style="opacity:.3"' : ''}></button><button data-mes="1" aria-label="Mes siguiente" ${new Date(a, m, 1) > tope ? 'disabled style="opacity:.3"' : ''}></button></div></div><div class="cal">${c}</div>${E.dia ? `<p style="margin:22px 0 10px">Horarios libres del <b>${largo(E.dia)}</b></p>${blo('Mañana', man)}${blo('Tarde', tar)}` : ''}`;
    }
    if (E.paso === 4) h = `<h3 tabindex="-1">Tus datos</h3><form class="datos" id="fd" novalidate><label for="nombre">Nombre y apellido<input id="nombre" autocomplete="name" value="${esc(E.nombre)}"></label><label for="tel">Celular<input id="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(E.tel)}"></label><label class="todo" for="nota2">¿Algo que debamos saber? <small>Opcional: obra social, miedo, medicación</small><textarea id="nota2">${esc(E.nota)}</textarea></label><p class="error todo" role="alert" id="err" hidden></p><button class="boton todo">${E.cambia ? 'Guardar el cambio' : 'Reservar turno'}</button></form>`;
    if (E.paso === 5) {
      const r = leer().find(x => x.id === E.id);
      if (!r) { E = vacio(); return pintar(foco); }
      const x = TRAT(r.trat), p = PROF(r.atiende), ini = r.dia.replace(/-/g, '') + 'T' + r.hora.replace(':', '') + '00', fin = r.dia.replace(/-/g, '') + 'T' + aHora(aMin(r.hora) + r.min).replace(':', '') + '00';
      const txt = `Hola ${N.nombre}, reservé un turno desde la web:\n\n${x.nombre}\n${largo(r.dia)}, ${r.hora} h\nCon ${p.nombre}\nA nombre de ${r.nombre} (${r.tel})${r.nota ? `\nNota: ${r.nota}` : ''}\n\n¿Me lo confirman?`;
      const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${x.nombre} en ${N.nombre}`)}&dates=${ini}/${fin}&ctz=America/Argentina/Buenos_Aires&location=${encodeURIComponent(N.mapa)}&details=${encodeURIComponent('Con ' + p.nombre)}`;
      h = `<h3 tabindex="-1">Tu turno, ${esc(r.nombre.split(' ')[0])}</h3><div class="ticket"><b>${largo(r.dia)}, ${r.hora} h</b><span>${esc(x.nombre)} con ${esc(p.nombre)}</span><span>${esc(N.direccion)}, ${esc(N.ciudad)}</span></div><p style="margin-bottom:16px"><strong>Falta un paso:</strong> mandá el pedido por WhatsApp para que el consultorio lo confirme.</p><div class="acciones"><a class="boton" target="_blank" rel="noopener" href="${esc(wa(txt))}">Enviar por WhatsApp</a><a class="boton linea" target="_blank" rel="noopener" href="${esc(cal)}">Sumar a Google Calendar</a></div><div class="acciones"><button class="volver" data-a="cambiar">Cambiar día u hora</button><button class="volver" data-a="cancelar">Cancelar turno</button><button class="volver" data-a="otro">Pedir otro turno</button></div>`;
    }
    caja.innerHTML = (E.paso < 5 ? prog : '') + h + atras;
    const fila = (n, v, p) => v ? `<div><span>${n}<br><strong>${esc(v)}</strong></span><button data-ir="${p}">Cambiar</button></div>` : '';
    $('#resumen').innerHTML = E.paso > 1 && E.paso < 5 ? fila('Tratamiento', t.nombre, 1) + (E.paso > 2 ? fila('Profesional', E.prof ? PROF(E.prof).nombre : E.atiende && E.paso > 3 ? PROF(E.atiende).nombre : 'Cualquiera', 2) : '') + (E.paso > 3 ? fila('Día y hora', `${largo(E.dia)}, ${E.hora}`, 3) : '') : '';
    if (foco) { $('h3', caja).focus({ preventScroll: true }); const r = caja.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .7) caja.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' }); }
    window.claude?.hot?.snapshot?.(() => E);
  };
  const elegirTrat = id => { const c = E.cambia; Object.assign(E, { trat: id, prof: null, dia: null, hora: null, mes: null, cambia: c }); const q = TRAT(id).quien; if (q.length === 1) { E.prof = q[0]; E.paso = 3; } else E.paso = 2; };
  const irTurno = () => { pintar(false); $('#turno').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' }); setTimeout(() => $('h3', caja).focus({ preventScroll: true }), 700); };
  caja.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.trat) elegirTrat(d.trat);
    else if ('prof' in d) Object.assign(E, { prof: d.prof || null, dia: null, mes: null, paso: 3 });
    else if (d.mes) { const [a, m] = E.mes.split('-').map(Number); const ini = new Date(a, m - 1 + +d.mes, 1), hoy = new Date(); E.mes = clave(ini).slice(0, 7); E.dia = null; for (let i = 0; i < 31 && !E.dia; i++) { const x = new Date(ini.getFullYear(), ini.getMonth(), 1 + i); if (x.getMonth() === ini.getMonth() && x >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) && (x - hoy) / 864e5 < LIMITE && libres(E.trat, E.prof, x).length) E.dia = clave(x); } pintar(false); $(`[data-mes="${d.mes}"]:not([disabled])`, caja)?.focus({ preventScroll: true }); return; }
    else if (d.dia) { E.dia = d.dia; pintar(false); $(`[data-dia="${d.dia}"]`, caja).focus({ preventScroll: true }); return; }
    else if (d.hora) Object.assign(E, { hora: d.hora, atiende: d.at, paso: 4 });
    else if (d.a === 'atras') { E.paso = E.paso === 3 && TRAT(E.trat).quien.length === 1 ? 1 : E.paso - 1; }
    else if (d.a === 'otro') E = vacio();
    else if (d.a === 'cambiar') { const r = leer().find(x => x.id === E.id); E = { ...vacio(), ...r, prof: r.atiende, cambia: r.id, dia: r.dia, paso: 3 }; }
    else if (d.a === 'cancelar') { b.textContent = 'Tocá de nuevo para cancelar'; b.dataset.a = 'si'; return; }
    else if (d.a === 'si') { guardar(leer().filter(x => x.id !== E.id)); E = vacio(); avisoProximo(); }
    else return;
    pintar();
  });
  caja.addEventListener('input', e => { const k = { nombre: 'nombre', tel: 'tel', nota2: 'nota' }[e.target.id]; if (k) { E[k] = e.target.value; e.target.removeAttribute('aria-invalid'); $('#err').hidden = true; } });
  caja.addEventListener('submit', e => {
    e.preventDefault(); const n = $('#nombre'), t = $('#tel'), err = $('#err'), mal = [];
    if (E.nombre.trim().length < 3) mal.push([n, 'Escribí tu nombre y apellido.']); if (E.tel.replace(/\D/g, '').length < 8) mal.push([t, 'Escribí un celular con al menos 8 números.']);
    if (mal.length) { mal.forEach(x => x[0].setAttribute('aria-invalid', 'true')); err.hidden = false; err.textContent = mal.map(x => x[1]).join(' '); mal[0][0].focus(); return; }
    if (!libres(E.trat, E.atiende, deClave(E.dia)).some(x => aHora(x[0]) === E.hora)) { err.hidden = false; err.textContent = 'Ese horario ya no está libre. Volvé al paso anterior y elegí otro.'; return; }
    const id = E.cambia || 't' + Date.now(), r = { id, trat: E.trat, atiende: E.atiende, dia: E.dia, hora: E.hora, min: TRAT(E.trat).min, nombre: E.nombre.trim(), tel: E.tel.trim(), nota: E.nota.trim() };
    guardar([...leer().filter(x => x.id !== id), r]); E = { ...vacio(), id, paso: 5 }; pintar(); avisoProximo();
  });
  $('#resumen').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { E.paso = +b.dataset.ir === 2 && TRAT(E.trat).quien.length === 1 ? 1 : +b.dataset.ir; pintar(); } });
  $('#gente').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; const t = N.tratamientos.find(x => x.quien.includes(b.dataset.p)); E = { ...vacio(), trat: (N.tratamientos.find(x => x.id === 'limpieza' && x.quien.includes(b.dataset.p)) || t).id, prof: b.dataset.p, paso: 3 }; irTurno(); });
  $('#rapido').addEventListener('submit', e => { e.preventDefault(); E = vacio(); elegirTrat($('#motivo').value); irTurno(); });
  const avisoProximo = () => { const p = primero($('#motivo').value, null); $('#proximo').textContent = p ? `Primer horario libre: ${largo(clave(p.d))}, ${aHora(p.l[0][0])}` : 'Escribinos por WhatsApp para buscar un horario.'; };
  $('#motivo').addEventListener('change', avisoProximo); avisoProximo();
  /* Si ya tiene un turno a futuro, se lo mostramos */
  const mio = leer().filter(x => TRAT(x.trat) && PROF(x.atiende) && x.dia >= clave(new Date())).sort((a, b) => (a.dia + a.hora).localeCompare(b.dia + b.hora))[0];
  if (mio) E = { ...vacio(), id: mio.id, paso: 5 };
  const arrancar = d => { if (d && d.paso && (!d.trat || TRAT(d.trat))) E = { ...vacio(), ...d }; pintar(false); };
  const hot = window.claude?.hot; if (hot?.ready) hot.ready(arrancar); else arrancar(hot?.data);

  /* ---------- Fichas de tratamiento ---------- */
  const ficha = $('#ficha');
  const abrir = id => {
    const t = TRAT(id); if (!t) return;
    $('#fCont').innerHTML = `<div class="fh"><img src="fotos/${t.foto}.webp" alt="" style="object-position:${t.foco}"><h2 id="fTit">${esc(t.nombre)}</h2><button class="fx" aria-label="Cerrar" data-c></button></div><div class="fd"><p>${esc(t.que)}</p><div class="fdat">${t.datos.map(d => `<div><small>${esc(d[0])}</small><b>${esc(d[1])}</b></div>`).join('')}</div><div><h3 style="margin-bottom:20px">Paso a paso</h3><ol class="fp">${t.pasos.map(p => `<li><b>${esc(p[0])}</b>${esc(p[1])}</li>`).join('')}</ol></div><div><h3>Lo que más preguntan</h3>${t.dudas.map(d => `<details><summary>${esc(d[0])}</summary><p>${esc(d[1])}</p></details>`).join('')}</div><p style="font-size:16px">Lo atiende ${esc(lista(t.quien.map(q => PROF(q).nombre)))}. Los tiempos son orientativos: el tuyo sale de la primera consulta.</p></div><div class="fb"><button class="boton" data-r="${t.id}">Ver horarios</button><a class="boton linea" target="_blank" rel="noopener" href="${esc(wa(`Hola ${N.nombre}, quiero consultar por ${t.nombre.toLowerCase()}.`))}">Consultar</a></div>`;
    if (!ficha.open) ficha.showModal(); ficha.scrollTop = 0; document.body.classList.add('traba');
    if (location.hash !== '#tratamiento-' + id) history.pushState(null, '', '#tratamiento-' + id);
  };
  const cerrar = () => ficha.open && ficha.close();
  ficha.addEventListener('close', () => { document.body.classList.remove('traba'); if (location.hash.startsWith('#tratamiento-')) history.replaceState(null, '', '#tratamientos'); });
  ficha.addEventListener('click', e => { if (e.target === ficha || e.target.closest('[data-c]')) return cerrar(); const r = e.target.closest('[data-r]'); if (r) { cerrar(); E = vacio(); elegirTrat(r.dataset.r); irTurno(); } });
  document.addEventListener('click', e => { const b = e.target.closest('#mosaico [data-t],#pieTrat [data-t]'); if (b) abrir(b.dataset.t); });
  const ruta = () => { const m = location.hash.match(/^#tratamiento-(.+)/); m ? abrir(m[1]) : cerrar(); }; addEventListener('hashchange', ruta); addEventListener('popstate', ruta); ruta();

  /* ---------- Menú del celular ---------- */
  const barra = $('#barra'), menu = v => { barra.classList.toggle('menuAbierto', v); $('#abre').setAttribute('aria-expanded', v); $('#abre').setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú'); document.body.classList.toggle('traba', v); mirar(); };
  $('#abre').addEventListener('click', () => menu(!barra.classList.contains('menuAbierto')));
  $('#nav').addEventListener('click', e => e.target.closest('a') && barra.classList.contains('menuAbierto') && menu(false));
  addEventListener('keydown', e => e.key === 'Escape' && barra.classList.contains('menuAbierto') && menu(false));

  /* ---------- Efectos al bajar ---------- */
  const riel = $('#riel'), cons = $('#consultorio'), hero = $('.fondo img'), heroTxt = $('.hero'), cinta = $('#cinta div'), muevo = $$('[data-mueve]'), visor = $$('.visor img'), pasos = $$('.pasos li');
  let fijado = false, corre = 0, xCinta = 0, anchoTira = 1, yAnt = scrollY, vel = 0;
  const medir = () => {
    fijado = innerWidth > 1000 && innerHeight > 560 && !quieto; cons.classList.toggle('fijado', fijado); riel.style.transform = '';
    corre = fijado ? Math.max(0, riel.scrollWidth - innerWidth) : 0; cons.style.height = fijado ? `${innerHeight + corre}px` : ''; anchoTira = cinta.scrollWidth / 4 || 1; mirar();
  };
  function mirar() {
    const y = scrollY, vh = innerHeight; barra.classList.toggle('fija', y > 60 || barra.classList.contains('menuAbierto'));
    const tr = caja.getBoundingClientRect(); $('#wa').classList.toggle('fuera', tr.top < vh - 60 && tr.bottom > vh * .4);
    let act = 0; pasos.forEach((p, i) => { if (p.getBoundingClientRect().top < vh * (innerWidth > 700 ? .55 : .72)) act = i; }); visor.forEach((v, i) => v.classList.toggle('va', i <= act));
    if (quieto) return;
    if (y < vh * 1.1) { hero.style.transform = `translateY(${y * .22}px) scale(${1 + y / vh * .07})`; heroTxt.style.transform = `translateY(${y * .12}px)`; heroTxt.style.opacity = lim(1.25 - y / vh * 1.6); }
    for (const m of muevo) { const r = m.parentElement.getBoundingClientRect(); if (r.bottom > -80 && r.top < vh + 80) m.style.transform = `translateY(${((r.top + r.height / 2) / vh - .5) * +m.dataset.mueve}px)`; }
    if (fijado) riel.style.transform = `translateX(${-lim(-cons.getBoundingClientRect().top, 0, corre)}px)`;
  }
  const paso = s => { const w = riel.children[0].offsetWidth * .85; fijado ? scrollBy({ top: s * w, behavior: 'smooth' }) : riel.scrollBy({ left: s * w, behavior: quieto ? 'auto' : 'smooth' }); };
  $('#antes').addEventListener('click', () => paso(-1)); $('#luego').addEventListener('click', () => paso(1));
  riel.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); paso(e.key === 'ArrowRight' ? 1 : -1); } });
  addEventListener('scroll', mirar, { passive: true }); addEventListener('resize', medir); addEventListener('load', medir); document.fonts?.ready.then(medir); medir();
  if (!quieto) {
    /* La cinta corre sola y se apura con el scroll */
    let t0 = 0; const girar = t => { const dt = Math.min(50, t - t0); t0 = t; vel += ((scrollY - yAnt) - vel) * .1; yAnt = scrollY; if (scrollY < innerHeight * 2) { xCinta = (xCinta + dt * .045 + Math.abs(vel) * .35) % anchoTira; cinta.style.transform = `translateX(${-xCinta}px)`; } requestAnimationFrame(girar); }; requestAnimationFrame(girar);
    const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.remove('oculto'); io.unobserve(x.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.banda h2,.prosa>p,dl div,#mosaico button,#gente article>:not(.rt),#dudas details,.info>*').concat($$('.collage figure,#gente .rt')).forEach((e, i) => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('oculto', 'sale'); io.observe(e); } });
    addEventListener('beforeprint', () => $$('.oculto').forEach(e => e.classList.remove('oculto')));
  }
}
