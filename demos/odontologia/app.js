{
  const N = window.NEGOCIO, $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), dos = n => String(n).padStart(2, '0');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TRAT = id => N.tratamientos.find(t => t.id === id), PROF = id => N.equipo.find(p => p.id === id);
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const wa = texto => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(texto)}`;
  const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const ico = i => `<svg aria-hidden="true"><use href="#i-${i}"/></svg>`, afuera = 'target="_blank" rel="noopener"';

  /* ---------- Datos del negocio en la página ---------- */
  for (const k in N.colores) document.documentElement.style.setProperty('--' + k, N.colores[k]);
  // Los textos fijos nombran al consultorio, el barrio y la ciudad: acá se cambian por los del negocio
  const cambios = [['Nácar', N.nombre], ['Retiro', N.barrio], ['Buenos Aires', N.ciudad]].filter(([a, b]) => a !== b);
  if (cambios.length) {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) for (const [a, b] of cambios) w.currentNode.data = w.currentNode.data.replaceAll(a, b);
    document.title = `${N.nombre} odontología`;
  }
  $('#inicial').textContent = N.nombre[0].toUpperCase();
  const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(N.mapa), dato = { ...N, corto: 'Odontología', dirTotal: `${N.direccion}, ${N.ciudad}` };
  $$('[data-n]').forEach(e => { e.textContent = dato[e.dataset.n]; });
  const poner = (e, t) => { const s = $('svg', e); e.textContent = t; if (s) e.prepend(s); };
  $$('[data-tel]').forEach(e => { poner(e, N.telefono); e.href = 'tel:' + N.telefono.replace(/[^\d+]/g, ''); });
  $$('[data-mail]').forEach(e => { poner(e, N.email); e.href = 'mailto:' + N.email; });
  $('#wa').href = wa(`Hola ${N.nombre}, quiero hacer una consulta.`);
  $('#pago').href = wa(`Hola ${N.nombre}, quiero consultar por las formas de pago.`);
  $('#ir').href = mapa;
  const redes = [['wa', 'WhatsApp', $('#wa').href], ['instagram', 'Instagram', N.instagram && 'https://www.instagram.com/' + N.instagram], ['facebook', 'Facebook', N.facebook && 'https://www.facebook.com/' + N.facebook], ['tiktok', 'TikTok', N.tiktok && 'https://www.tiktok.com/@' + N.tiktok], ['pin', 'Cómo llegar', mapa], ['mail', 'Correo', 'mailto:' + N.email]].filter(r => r[2]);
  $$('[data-redes]').forEach(e => { e.innerHTML = redes.map(r => `<a href="${esc(r[2])}" ${afuera} aria-label="${r[1]}">${ico(r[0])}</a>`).join(''); });
  $('#nota').textContent = N.muestra ? `Sitio de muestra: ${N.nombre}, su equipo y sus datos son ficticios. Fotos de Unsplash.` : `© ${new Date().getFullYear()} ${N.nombre}`;
  $$('.cinta div').forEach(e => { e.innerHTML = e.textContent.split('|').map(t => `<span>${esc(t)}</span>`).join('').repeat(4); });
  $('#recorrido div').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map(i => `<img src="fotos/r${i}.webp" alt="" width="520" height="702">`).join('').repeat(2);
  $$('[data-lista]').forEach(e => { e.innerHTML = N.tratamientos.map(t => `<li><a href="#tratamiento-${t.id}">${esc(t.nombre)}</a></li>`).join(''); });
  $('#mosaico').innerHTML = N.tratamientos.map((t, i) => `<button data-t="${t.id}" ${i > 4 ? 'class="extra"' : `data-a="${['izq', 'abajo', 'der', 'arriba', 'der'][i]}"`}><img src="fotos/${t.foto}.webp" alt="" style="object-position:${t.foco}"><h3>${esc(t.nombre)}</h3><p>${esc(t.corto)}</p></button>`).join('');
  if (N.tratamientos.length < 6) $('#todos').remove();
  else $('#todos').addEventListener('click', e => { const v = $('#mosaico').classList.toggle('todo'); e.currentTarget.setAttribute('aria-expanded', v); e.currentTarget.textContent = v ? 'Ver menos' : 'Ver todos los tratamientos'; });
  $('#dudas').innerHTML = N.dudas.map(([q, r]) => `<details name="dudas"><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('');
  const real = N.resenas.length > 0, ops = real ? N.resenas : [['L', 'Me mostraron la radiografía y entendí por fin qué tenía. Salí con el presupuesto escrito y sin apuro para decidir.'], ['M', 'Saqué turno desde el celular y me lo confirmaron por WhatsApp. Me atendieron a la hora que había elegido.'], ['S', 'Llevé a mi hijo con miedo y le explicaron todo como un juego. Ya preguntó cuándo volvemos.']].map(x => ({ nombre: 'Reseña de ejemplo', letra: x[0], texto: x[1] }));
  $('#opTxt').textContent = real ? `Lo que cuentan quienes se atienden en ${N.nombre}.` : 'Estas tres son de ejemplo. Acá se muestran las reseñas reales del consultorio.';
  $('#ops').innerHTML = ops.slice(0, 6).map((o, i) => `<article data-a="${['izq', 'arriba', 'der'][i % 3]}"><header><i>${esc(o.letra || o.nombre[0])}</i><b>${esc(o.nombre)}</b><small>${real ? 'Paciente' : 'No es un paciente real'}</small></header>${o.estrellas ? `<div class="est" role="img" aria-label="${o.estrellas} de 5 estrellas">${'★'.repeat(o.estrellas)}</div>` : ''}<p>${esc(o.texto)}</p></article>`).join('');

  /* ---------- Ventanas ---------- */
  const VENT = $$('dialog'), cerrarTodo = menos => VENT.forEach(d => d.open && d.id !== menos && d.close());
  VENT.forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-c]')) d.close(); }));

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
    $('#horas').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr${d === h.getDay() ? ' class="hoy"' : ''}><td>${DIAS[d]}</td><td>${(N.horarios[d] || []).map(x => x.join(' a ')).join('<br>') || 'Cerrado'}</td></tr>`).join('');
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
    if (E.paso === 4) h = `<h3 tabindex="-1">Tus datos</h3><form class="datos" id="fd" novalidate><label for="nombre">Nombre y apellido<input id="nombre" autocomplete="name" value="${esc(E.nombre)}"></label><label for="tel">Celular<input id="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(E.tel)}"></label><label class="todo" for="nota2">¿Algo que debamos saber? <small>Opcional: obra social, miedo, medicación</small><textarea id="nota2">${esc(E.nota)}</textarea></label><p class="error todo" role="alert" id="err" hidden></p><button class="btn todo">${E.cambia ? 'Guardar el cambio' : 'Reservar turno'}</button></form>`;
    if (E.paso === 5) {
      const r = leer().find(x => x.id === E.id);
      if (!r) { E = vacio(); return pintar(foco); }
      const x = TRAT(r.trat), p = PROF(r.atiende), ini = r.dia.replace(/-/g, '') + 'T' + r.hora.replace(':', '') + '00', fin = r.dia.replace(/-/g, '') + 'T' + aHora(aMin(r.hora) + r.min).replace(':', '') + '00';
      const txt = `Hola ${N.nombre}, reservé un turno desde la web:\n\n${x.nombre}\n${largo(r.dia)}, ${r.hora} h\nCon ${p.nombre}\nA nombre de ${r.nombre} (${r.tel})${r.nota ? `\nNota: ${r.nota}` : ''}\n\n¿Me lo confirman?`;
      const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${x.nombre} en ${N.nombre}`)}&dates=${ini}/${fin}&ctz=America/Argentina/Buenos_Aires&location=${encodeURIComponent(N.mapa)}&details=${encodeURIComponent('Con ' + p.nombre)}`;
      h = `<h3 tabindex="-1">Tu turno, ${esc(r.nombre.split(' ')[0])}</h3><div class="ticket"><b>${largo(r.dia)}, ${r.hora} h</b><span>${esc(x.nombre)} con ${esc(p.nombre)}</span><span>${esc(N.direccion)}, ${esc(N.ciudad)}</span></div><p style="margin-bottom:16px"><strong>Falta un paso:</strong> mandá el pedido por WhatsApp para que el consultorio lo confirme.</p><div class="acciones"><a class="btn" target="_blank" rel="noopener" href="${esc(wa(txt))}">Enviar por WhatsApp</a><a class="btn linea osc" target="_blank" rel="noopener" href="${esc(cal)}">Sumar a Google Calendar</a></div><div class="acciones"><button class="volver" data-a="cambiar">Cambiar día u hora</button><button class="volver" data-a="cancelar">Cancelar turno</button><button class="volver" data-a="otro">Pedir otro turno</button></div>`;
    }
    const fila = (n, v, p) => `<div><span>${n}: <b>${esc(v)}</b></span><button data-ir="${p}" aria-label="Cambiar ${n.toLowerCase()}">Cambiar</button></div>`;
    const res = E.paso > 1 && E.paso < 5 ? `<div id="resumen">${fila('Tratamiento', t.nombre, 1)}${E.paso > 2 ? fila('Con', E.prof ? PROF(E.prof).nombre : E.paso > 3 ? PROF(E.atiende).nombre : 'cualquiera', 2) : ''}${E.paso > 3 ? fila('Día', `${largo(E.dia)}, ${E.hora}`, 3) : ''}</div>` : '';
    caja.innerHTML = (E.paso < 5 ? prog : '') + res + h + atras;
    if (foco) { $('#turnero').scrollTop = 0; $('h3', caja).focus({ preventScroll: true }); }
    window.claude?.hot?.snapshot?.(() => ({ ...E, abierto: $('#turnero').open }));
  };
  const elegirTrat = id => { const c = E.cambia; Object.assign(E, { trat: id, prof: null, dia: null, hora: null, mes: null, cambia: c }); const q = TRAT(id).quien; if (q.length === 1) { E.prof = q[0]; E.paso = 3; } else E.paso = 2; };
  const abrirTurno = () => { cerrarTodo('turnero'); pintar(false); const d = $('#turnero'); if (!d.open) d.showModal(); d.scrollTop = 0; $('h3', caja).focus({ preventScroll: true }); };
  caja.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.ir) E.paso = +d.ir === 2 && TRAT(E.trat).quien.length === 1 ? 1 : +d.ir;
    else if (d.trat) elegirTrat(d.trat);
    else if ('prof' in d) Object.assign(E, { prof: d.prof || null, dia: null, mes: null, paso: 3 });
    else if (d.mes) { const [a, m] = E.mes.split('-').map(Number); const ini = new Date(a, m - 1 + +d.mes, 1), hoy = new Date(); E.mes = clave(ini).slice(0, 7); E.dia = null; for (let i = 0; i < 31 && !E.dia; i++) { const x = new Date(ini.getFullYear(), ini.getMonth(), 1 + i); if (x.getMonth() === ini.getMonth() && x >= new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) && (x - hoy) / 864e5 < LIMITE && libres(E.trat, E.prof, x).length) E.dia = clave(x); } pintar(false); $(`[data-mes="${d.mes}"]:not([disabled])`, caja)?.focus({ preventScroll: true }); return; }
    else if (d.dia) { E.dia = d.dia; pintar(false); $(`[data-dia="${d.dia}"]`, caja).focus({ preventScroll: true }); return; }
    else if (d.hora) Object.assign(E, { hora: d.hora, atiende: d.at, paso: 4 });
    else if (d.a === 'atras') { E.paso = E.paso === 3 && TRAT(E.trat).quien.length === 1 ? 1 : E.paso - 1; }
    else if (d.a === 'otro') E = vacio();
    else if (d.a === 'cambiar') { const r = leer().find(x => x.id === E.id); E = { ...vacio(), ...r, prof: r.atiende, cambia: r.id, dia: r.dia, paso: 3 }; }
    else if (d.a === 'cancelar') { b.textContent = 'Tocá de nuevo para cancelar'; b.dataset.a = 'si'; return; }
    else if (d.a === 'si') { guardar(leer().filter(x => x.id !== E.id)); E = vacio(); }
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
    guardar([...leer().filter(x => x.id !== id), r]); E = { ...vacio(), id, paso: 5 }; pintar();
  });
  /* Si ya tiene un turno a futuro, se lo mostramos */
  const mio = leer().filter(x => TRAT(x.trat) && PROF(x.atiende) && x.dia >= clave(new Date())).sort((a, b) => (a.dia + a.hora).localeCompare(b.dia + b.hora))[0];
  if (mio) E = { ...vacio(), id: mio.id, paso: 5 };
  const arrancar = d => { if (d && d.paso && (!d.trat || TRAT(d.trat))) E = { ...vacio(), ...d }; pintar(false); if (d?.abierto) abrirTurno(); };
  const hot = window.claude?.hot; if (hot?.ready) hot.ready(arrancar); else arrancar(hot?.data);

  document.addEventListener('click', e => {
    if (e.target.closest('[data-turno]')) return abrirTurno();
    if (e.target.closest('[data-virtual]')) { cerrarTodo('virtual'); if (!$('#virtual').open) $('#virtual').showModal(); }
    const t = e.target.closest('#mosaico [data-t]'); if (t) abrirFicha(t.dataset.t);
  });

  /* ---------- Consulta virtual ---------- */
  const MOT = ['Dientes torcidos', 'Color de los dientes', 'Me falta un diente', 'Dolor o molestia', 'Otra cosa']; let motivo = '';
  const armar = () => { const n = $('#vNombre').value.trim(), x = $('#vTexto').value.trim(); $('#vIr').href = wa(`Hola ${N.nombre}, soy ${n || '…'} y quiero una consulta virtual.\nMotivo: ${motivo || '…'}${x ? '\n' + x : ''}\n\nAhora les mando las fotos.`); };
  $('#motivos').innerHTML = MOT.map(m => `<button type="button" aria-pressed="false">${m}</button>`).join('');
  $('#motivos').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; motivo = b.textContent; $$('#motivos button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#vErr').hidden = true; armar(); });
  $('#virtual').addEventListener('input', () => { $('#vErr').hidden = true; armar(); }); armar();
  $('#vIr').addEventListener('click', e => { const f = !motivo ? 'Elegí qué te gustaría ver.' : $('#vNombre').value.trim().length < 2 ? 'Escribí tu nombre.' : ''; if (f) { e.preventDefault(); $('#vErr').textContent = f; $('#vErr').hidden = false; (motivo ? $('#vNombre') : $('#motivos button')).focus(); } });

  /* ---------- Fichas de tratamiento ---------- */
  const ficha = $('#ficha');
  const abrirFicha = id => {
    const t = TRAT(id); if (!t) return; cerrarTodo('ficha');
    $('#fCont').innerHTML = `<div class="fh"><img src="fotos/${t.foto}.webp" alt="" style="object-position:${t.foco}"><h2 id="fTit">${esc(t.nombre)}</h2><button class="x" aria-label="Cerrar" data-c></button></div><div class="fd"><p>${esc(t.que)}</p><div class="fdat">${t.datos.map(d => `<div><small>${esc(d[0])}</small><b>${esc(d[1])}</b></div>`).join('')}</div><div><h3>Paso a paso</h3><ol class="fp">${t.pasos.map(p => `<li><b>${esc(p[0])}</b>${esc(p[1])}</li>`).join('')}</ol></div><div><h3>Lo que más preguntan</h3>${t.dudas.map(d => `<details><summary>${esc(d[0])}</summary><p>${esc(d[1])}</p></details>`).join('')}</div><p>Lo atiende ${esc(lista(t.quien.map(q => PROF(q).nombre)))}. Los tiempos son orientativos: el tuyo sale de la primera consulta.</p></div><div class="fb"><button class="btn" data-r="${t.id}">${ico('cal')}Ver horarios</button><a class="btn linea osc" ${afuera} href="${esc(wa(`Hola ${N.nombre}, quiero consultar por ${t.nombre.toLowerCase()}.`))}">Consultar</a></div>`;
    if (!ficha.open) ficha.showModal(); ficha.scrollTop = 0;
    if (location.hash !== '#tratamiento-' + id) history.pushState(null, '', '#tratamiento-' + id);
  };
  ficha.addEventListener('close', () => { if (location.hash.startsWith('#tratamiento-')) history.replaceState(null, '', '#tratamientos'); });
  ficha.addEventListener('click', e => { const r = e.target.closest('[data-r]'); if (r) { ficha.close(); E = vacio(); elegirTrat(r.dataset.r); abrirTurno(); } });
  const ruta = () => { const m = location.hash.match(/^#tratamiento-(.+)/); m ? abrirFicha(m[1]) : ficha.open && ficha.close(); }; addEventListener('hashchange', ruta); addEventListener('popstate', ruta); ruta();

  /* ---------- Menú del celular (sale del mismo menú de arriba) ---------- */
  $('#cajonIn').innerHTML = '<ul>' + $$('nav>ul>li').map(li => { const s = $('ul', li), a = $('a', li); return s ? `<li><details name="menu"><summary>${a.textContent}</summary><ul>${s.innerHTML}</ul></details></li>` : `<li>${a.outerHTML}</li>`; }).join('') + `</ul><button class="btn" data-turno>${ico('cal')}Pedir turno</button><button class="btn" data-virtual>${ico('gente')}Consulta virtual</button>`;
  $('#abre').addEventListener('click', () => $('#cajon').showModal());
  $('#cajonIn').addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); $('#cajon').close(); location.hash === a.hash ? $(a.hash)?.scrollIntoView() : location.hash = a.hash; } });

  /* ---------- Al bajar: barra fija y entradas ---------- */
  const barra = $('#barra'), mirar = () => barra.classList.toggle('fija', scrollY > 190); addEventListener('scroll', mirar, { passive: true }); mirar();
  const partes = ['inicio', 'nosotros', 'tratamientos', 'primera-visita', 'contacto'].map(i => document.getElementById(i)), enlaces = $$('nav>ul>li>a');
  addEventListener('scroll', () => { let k = 0; partes.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .4) k = i; }); if (scrollY + innerHeight > document.documentElement.scrollHeight - 80) k = 4; enlaces.forEach((a, i) => a.classList.toggle('aqui', i === k)); }, { passive: true });
  if (!quieto) {
    const todos = $$('[data-a]'), io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.remove('antes'); x.target.classList.add('va'); } }), { threshold: .08 });
    todos.forEach(e => { if (e.getBoundingClientRect().top > innerHeight) e.classList.add('antes'); else e.classList.add('va'); if (e.classList.contains('antes')) io.observe(e); });
    document.addEventListener('animationend', e => { if (e.target.classList.contains('va')) { e.target.classList.remove('va'); e.target.removeAttribute('data-a'); } });
    addEventListener('beforeprint', () => $$('.antes').forEach(e => e.classList.remove('antes')));
  }
}
