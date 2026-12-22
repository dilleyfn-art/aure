(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var todos = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var IDIOMAS = ['es', 'en', 'ar'], idioma = 'es';
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ahorro = !!(navigator.connection && navigator.connection.saveData);
  var conVideo = !quieto && !ahorro;
  var vertical = matchMedia('(max-aspect-ratio: 4/5)').matches;
  var V = vertical ? 'v' : 'h';

  function limitar(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function suave(p, a, b) { var x = limitar((p - a) / (b - a)); return x * x * (3 - 2 * x); }
  function arrancar(v) { if (v.paused) { var p = v.play(); if (p) p.catch(function () {}); } }

  /* ============ Idioma ============ */
  var ES = { titulo: document.title };
  todos('[data-i]').forEach(function (e) { ES[e.getAttribute('data-i')] = e.textContent; });
  function n() { return IDIOMAS.indexOf(idioma); }
  function t(k) { return idioma === 'es' ? ES[k] : TEXTOS[k][n() - 1]; }
  function ponerIdioma(l, guardar) {
    idioma = IDIOMAS.indexOf(l) < 0 ? 'es' : l;
    document.documentElement.lang = idioma;
    document.documentElement.dir = idioma === 'ar' ? 'rtl' : 'ltr';
    document.title = t('titulo');
    todos('[data-i]').forEach(function (e) { e.textContent = t(e.getAttribute('data-i')); });
    todos('.idiomas button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === idioma)); });
    dicho = -1; pintar(); mensaje(); telefonoIdioma(); cerebroIdioma();
    if (guardar) { try { localStorage.setItem('aure-idioma', idioma); } catch (e) {} }
  }
  todos('.idiomas button').forEach(function (b) { b.addEventListener('click', function () { ponerIdioma(b.dataset.l, true); }); });

  /* ============ Secuencias de fotogramas en un lienzo ============
     Las imágenes se descomprimen antes de necesitarlas (nunca al pintar) y solo se guardan las cercanas.
     Entre dos fotogramas se mueve la imagen con CAMINO, para que no avance a saltos. */
  function Secuencia(lienzo, nombre, total) {
    var ctx = lienzo.getContext('2d', { alpha: false }), ruta = 'media/' + nombre + '/', camino = CAMINO[nombre];
    var datos = [], listas = [], haciendo = {}, activas = 0, pedida = false, centro = 0, sentido = 1, marca = '', yo = this;
    var CERCA = 7, orden = [];
    [16, 8, 4, 2, 1].forEach(function (paso) { for (var i = 0; i < total; i += paso) if (orden.indexOf(i) < 0) orden.push(i); });
    orden.splice(orden.indexOf(total - 1), 1); orden.splice(1, 0, total - 1);
    function fija(i) { return i % 16 === 0 || i === total - 1; }
    function traer(i) {
      var url = ruta + ('00' + i).slice(-3) + '.jpg';
      function comoFoto() { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; im.src = url; }); }
      if (!window.fetch || !window.createImageBitmap || Secuencia.foto) return comoFoto();
      return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).catch(function () { Secuencia.foto = true; return comoFoto(); });
    }
    function preparar(i) {
      if (listas[i] || haciendo[i] || !datos[i] || activas > 2) return;
      haciendo[i] = true; activas++;
      var d = datos[i], fin = function (b) { delete haciendo[i]; activas--; if (b) { listas[i] = b; yo.lista = true; marca = ''; mover(); } cuidar(); };
      var antes = d.decode ? d.decode() : Promise.resolve();
      antes.then(function () { return window.createImageBitmap ? createImageBitmap(d) : d; }).then(fin, function () { fin(d.decode ? d : null); });
    }
    function cuidar() {
      for (var i = 0; i < total; i++) if (listas[i] && !fija(i) && Math.abs(i - centro) > CERCA + 3) { if (listas[i].close) listas[i].close(); listas[i] = null; }
      for (var k = 0; k <= CERCA; k++) { preparar(centro + k * sentido); preparar(centro - k * sentido); }
      for (var j = 0; j < total; j += 16) preparar(j);
      preparar(total - 1);
    }
    this.lista = false;
    this.pedir = function () {
      if (pedida) return; pedida = true;
      var k = 0;
      function otra() { if (k >= orden.length) return; var i = orden[k++]; traer(i).then(function (d) { datos[i] = d; cuidar(); otra(); }, otra); }
      for (var c = 0; c < 5; c++) otra();
    };
    function poner(im, W, H, m, f, alfa) {
      /* m = paso al fotograma siguiente; f = parte del camino ya hecha (negativa: aún por llegar) */
      var w0 = im.width, h0 = im.height, s = Math.max(W / w0, H / h0), e = Math.pow(m[0], f), g = Math.abs(m[0] - 1) > 0.0005 ? (e - 1) / (m[0] - 1) : f;
      ctx.globalAlpha = alfa;
      ctx.drawImage(im, (W - w0 * s) / 2 + m[1] * g * w0 * s, (H - h0 * s) / 2 + m[2] * g * h0 * s, w0 * s * e, h0 * s * e);
    }
    this.dibujar = function (p) {
      var q = limitar(p) * (total - 1);
      q += (Math.round(q) - q) * (1 - limitar(Math.abs(meta - pos) / 0.02));   /* al parar, se posa en un fotograma entero */
      var i = Math.min(total - 2, Math.floor(q)), f = q - i, c = Math.round(q);
      if (c !== centro) { sentido = c > centro ? 1 : -1; centro = c; cuidar(); }
      var a = listas[i], b = listas[i + 1], d = 0, solo = null;
      if (!a || !b) { while (d < total && !listas[c - d] && !listas[c + d]) d++; solo = listas[c - d] || listas[c + d]; if (!solo) return; }
      var im = solo || a, k = Math.min(devicePixelRatio || 1, 2, Math.min(im.width / lienzo.clientWidth, im.height / lienzo.clientHeight) || 1);
      k = Math.max(k, 1);
      var W = Math.round(lienzo.clientWidth * k), H = Math.round(lienzo.clientHeight * k), m = (solo ? 's' + (listas.indexOf(solo)) : q.toFixed(3)) + ':' + W + 'x' + H;
      if (m === marca) return; marca = m;
      if (lienzo.width !== W || lienzo.height !== H) { lienzo.width = W; lienzo.height = H; }
      if (solo) { poner(solo, W, H, [1, 0, 0], 0, 1); return; }
      poner(a, W, H, camino[i], f, 1);
      var mezcla = suave(f, 0.25, 0.75); if (mezcla > 0) poner(b, W, H, camino[i], f - 1, mezcla);
      ctx.globalAlpha = 1;
    };
  }

  /* ============ La película: casa, salón y pasillo ============ */
  var peli = $('#inicio'), lienzo = $('#lienzo'), sala = $('#sala');
  var vuelo = new Secuencia($('#cVuelo'), 'vuelo-' + V, 64);
  var pasillo = new Secuencia($('#cPas'), 'pasillo-' + V, 32);
  var conVuelo = conVideo;
  /* Marcas de tiempo, medidas en pantallas de altura */
  var LV = conVuelo ? 1.65 : 0.45, PASO = 0.95, S0 = 0.1 + LV;
  var ORDEN = ['normal', 'chimenea', 'cine', 'fiesta', 'apagado'];
  var MARCAS = ORDEN.map(function (_, i) { return i === 0 ? S0 : S0 + 0.62 + (i - 1) * PASO; });   /* empieza el cambio */
  var CAMBIO = 0.5;
  var FIN_SALA = MARCAS[4] + CAMBIO + 0.35, P0 = FIN_SALA + 0.4, P1 = P0 + 1.35, FIN = P1 + 0.35;
  peli.style.setProperty('--largo', (FIN + 1).toFixed(3));
  peli.classList.add('viva');

  /* Desde dónde se abre cada cambio de luz: tele o lámpara, en proporción de la imagen */
  var IMG = vertical ? [900, 1912] : [1600, 900];
  var TELE = vertical ? [0.315, 0.463] : [0.498, 0.442], LAMP = vertical ? [0.92, 0.455] : [0.76, 0.43];
  var FOCO = { normal: LAMP, chimenea: TELE, cine: TELE, fiesta: LAMP, apagado: LAMP };
  var CON_VIDEO = { chimenea: 1, cine: 1, fiesta: 1 };
  var capas = {};
  function capa(k) {
    if (capas[k]) return capas[k];
    var e, base = 'media/salon-' + V + '-' + k;
    if (CON_VIDEO[k] && conVideo) {
      e = document.createElement('video'); e.muted = e.loop = e.playsInline = true;
      e.setAttribute('playsinline', ''); e.setAttribute('muted', ''); e.tabIndex = -1;
      e.poster = base + '.jpg'; e.preload = 'auto'; e.src = base + '.mp4';
    } else { e = document.createElement('img'); e.alt = ''; e.src = base + '.jpg'; }
    e.style.zIndex = ORDEN.indexOf(k); e.style.visibility = 'hidden';
    sala.appendChild(e); capas[k] = e; return e;
  }
  /* Cambio de luz: la escena nueva se funde encima mientras un resplandor crece desde la tele o la lámpara.
     Solo cambian opacidad y tamaño, que el móvil resuelve sin esfuerzo. */
  var BRILLO = { chimenea: '255,140,48', cine: '255,214,170', fiesta: '255,52,120' }, brillos = {};
  Object.keys(BRILLO).forEach(function (k) {
    var g = document.createElement('i'); g.className = 'brillo'; g.style.background = 'radial-gradient(circle closest-side, rgba(' + BRILLO[k] + ',.85), rgba(' + BRILLO[k] + ',.34) 38%, rgba(' + BRILLO[k] + ',0))';
    sala.appendChild(g); brillos[k] = g;
  });
  function situar() {
    var W = lienzo.clientWidth, H = lienzo.clientHeight, s = Math.max(W / IMG[0], H / IMG[1]), d = Math.max(W, H) * 0.5;
    Object.keys(brillos).forEach(function (k) { var e = brillos[k].style; e.width = e.height = d + 'px'; e.left = (W - IMG[0] * s) / 2 + FOCO[k][0] * IMG[0] * s - d / 2 + 'px'; e.top = (H - IMG[1] * s) / 2 + FOCO[k][1] * IMG[1] * s - d / 2 + 'px'; });
  }

  var pos = 0, meta = 0, andando = false, antes = 0, dicho = -1, unidad = 1;
  var vCasa = $('#vCasa'), ini = $('#ini'), dice = $('#dice'), noche = $('#noche');
  function ver(e, o) { e.style.opacity = o; e.style.visibility = o > 0.004 ? 'visible' : 'hidden'; }

  function pintar() {
    var p = pos, enSala = p > S0 - 0.3 && p < P0 + 0.05;
    /* portada */
    ver(ini, 1 - suave(p, 0.06, 0.5));
    ini.style.transform = 'translate3d(0,' + (-p * 46) + 'px,0)';
    $('#sombra').style.opacity = 1 - suave(p, 0.15, 0.9) * 0.85;
    /* vuelo */
    if (conVuelo) {
      if (p > 0.002) vuelo.dibujar((p - 0.08) / (LV - 0.12));
      ver($('#cVuelo'), vuelo.lista ? suave(p, 0.004, 0.09) * (p < S0 + 0.1 ? 1 : 0) : 0);
      if (conVideo) { if (p < 0.12) arrancar(vCasa); else vCasa.pause(); }
    }
    /* salón */
    ver(sala, suave(p, S0 - 0.24, S0 + 0.02) * (p < P0 + 0.02 ? 1 : 0));
    var arriba = 0, cuanto = [];
    ORDEN.forEach(function (k, i) { cuanto[i] = i === 0 ? 1 : quieto ? (p > MARCAS[i] + CAMBIO / 2 ? 1 : 0) : suave(p, MARCAS[i], MARCAS[i] + CAMBIO); if (cuanto[i] > 0) arriba = i; });
    ORDEN.forEach(function (k, i) {
      var pronto = p > (i === 0 ? 0.2 : MARCAS[i] - 1.3);
      if (!pronto && !capas[k]) return;
      var e = capa(k), activa = enSala && cuanto[i] > 0 && cuanto[i + 1] !== 1;
      e.style.visibility = activa ? 'inherit' : 'hidden'; e.style.opacity = cuanto[i];
      if (e.play) { if (activa && !(cuanto[i + 1] > 0.6)) arrancar(e); else if (!e.paused) e.pause(); }
      if (brillos[k]) { var c = cuanto[i], b = brillos[k].style, on = enSala && c > 0 && c < 1 && !quieto; b.visibility = on ? 'inherit' : 'hidden'; if (on) { b.opacity = (Math.sin(Math.PI * Math.pow(c, 0.7)) * 0.62).toFixed(3); b.transform = 'scale(' + (0.35 + 2.1 * c).toFixed(3) + ')'; } }
    });
    if (!quieto) {
      sala.style.transformOrigin = TELE[0] * 100 + '% ' + TELE[1] * 100 + '%';
      sala.style.transform = 'scale(' + (1 + 0.085 * limitar((p - S0) / (FIN_SALA - S0))).toFixed(4) + ')';
    }
    var paso = 0; ORDEN.forEach(function (_, i) { if (p > MARCAS[i] + (i ? CAMBIO * 0.45 : 0)) paso = i; });
    if (paso !== dicho) decir(paso);
    var cerca = 1; for (var i = 1; i < 5; i++) { var c = MARCAS[i] + CAMBIO * 0.45, d = Math.abs(p - c); if (d < 0.2) cerca = Math.min(cerca, d / 0.2); }
    ver(dice, suave(p, S0 - 0.02, S0 + 0.22) * (1 - suave(p, FIN_SALA - 0.05, FIN_SALA + 0.22)));
    var o = quieto ? 1 : cerca; $('#eco').style.opacity = $('#resp').style.opacity = $('#hace').style.opacity = o;
    $('#sombra2').style.opacity = Math.max(suave(p, S0 - 0.1, S0 + 0.2), suave(p, P0 - 0.1, P0 + 0.2));
    /* pasillo */
    if (p > MARCAS[3]) pasillo.pedir();
    if (p > FIN_SALA - 0.1) pasillo.dibujar(quieto ? 1 : (p - P0 + 0.1) / (P1 - P0));
    ver($('#cPas'), suave(p, FIN_SALA, P0));
    ver(noche, suave(p, P0 - 0.05, P0 + 0.25) * (1 - suave(p, P1 + 0.05, FIN)));
    $('#velo').style.opacity = suave(p, P1 + 0.1, FIN + 0.05);
  }
  function decir(i) {
    dicho = i; var k = ORDEN[i], d = ESCENAS[k][n()];
    $('#eco').textContent = t('fr.' + k); $('#resp').textContent = d[0]; $('#hace').textContent = d[1];
    todos('#frases button').forEach(function (b) {
      var si = b.dataset.e === k; b.setAttribute('aria-pressed', String(si));
      if (si) { var f = $('#frases'); f.scrollBy({ left: b.getBoundingClientRect().left + b.offsetWidth / 2 - f.getBoundingClientRect().left - f.clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' }); }
    });
  }
  function medir() {
    unidad = lienzo.offsetHeight || innerHeight;
    $('#casa').style.top = (S0 + 0.3) * unidad + 'px'; situar();
  }
  function leer() { return Math.max(0, Math.min(FIN + 1, -peli.getBoundingClientRect().top / unidad)); }
  function paso(ahora) {
    var dt = Math.min(0.05, (ahora - antes) / 1000 || 0.016); antes = ahora;
    meta = leer();
    pos += (meta - pos) * (quieto ? 1 : 1 - Math.exp(-dt * 13));
    if (Math.abs(meta - pos) < 0.0006) { pos = meta; andando = false; }
    pintar();
    if (andando) requestAnimationFrame(paso);
  }
  function mover() { if (!andando) { andando = true; antes = performance.now(); requestAnimationFrame(paso); } }
  addEventListener('scroll', mover, { passive: true });
  addEventListener('resize', function () { medir(); mover(); });
  todos('#frases button').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = ORDEN.indexOf(b.dataset.e), destino = i === 0 ? MARCAS[0] + 0.32 : MARCAS[i] + CAMBIO + 0.12;
      scrollTo({ top: peli.offsetTop + destino * unidad, behavior: quieto ? 'auto' : 'smooth' });
    });
  });
  if (conVideo) {
    vCasa.src = 'media/casa-' + V + '.mp4';
    vCasa.addEventListener('playing', function () { vCasa.style.opacity = 1; vCasa.style.transition = 'opacity .9s'; }, { once: true });
    /* al terminar de encenderse, el agua sigue moviéndose */
    vCasa.addEventListener('ended', function () { vCasa.currentTime = 6; arrancar(vCasa); });
    if (document.readyState === 'complete') vuelo.pedir(); else addEventListener('load', function () { vuelo.pedir(); });
  }

  /* ============ Cabecera ============ */
  var cab = $('#cab');
  function alBajar() { cab.classList.toggle('fija', scrollY > peli.offsetHeight - innerHeight * 0.9); }
  addEventListener('scroll', alBajar, { passive: true }); alBajar();

  /* ============ Teléfono ============ */
  var pant = $('#pant'), ahoraTel = null, turno = 0, ambs = {};
  ORDEN.forEach(function (k) {
    var a = document.createElement('div'); a.className = 'amb'; a.style.backgroundImage = 'url(media/amb-' + k + '.jpg)'; $('#ambs').appendChild(a); ambs[k] = a;
    var b = document.createElement('button'); b.type = 'button'; b.dataset.e = k; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { pedir(k, TELEFONO.pide[k][n()]); }); $('#sug').appendChild(b);
  });
  function ambiente(k) { ORDEN.forEach(function (o) { ambs[o].classList.toggle('ve', o === k); }); todos('#sug button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.e === k)); }); }
  function cita(f) { return n() === 1 ? '“' + f + '”' : '«' + f + '»'; }
  function pedir(k, frase) {
    var yo = ++turno, i = 0; ahoraTel = k;
    pant.classList.add('piensa'); $('#tFr').textContent = '';
    (function letra() {
      if (yo !== turno) return;
      if (!quieto && i < frase.length) { i++; $('#tFr').textContent = cita(frase.slice(0, i)); setTimeout(letra, 34); return; }
      $('#tFr').textContent = cita(frase);
      setTimeout(function () {
        if (yo !== turno) return;
        $('#tRe').textContent = k ? ESCENAS[k][n()][0] : TELEFONO.no[n()];
        if (k) { $('#tEst').textContent = TELEFONO[k === 'apagado' ? 'cero' : 'uno'][n()]; ambiente(k); }
        pant.classList.remove('piensa');
      }, quieto ? 0 : 620);
    })();
  }
  function telefonoIdioma() {
    turno++; pant.classList.remove('piensa');
    todos('#sug button').forEach(function (b) { b.textContent = t('fr.' + b.dataset.e).replace(/[«»“”]/g, ''); });
    $('#tIn').placeholder = TELEFONO.escribe[n()]; $('#tIn').setAttribute('aria-label', TELEFONO.escribe[n()]);
    $('#tEst').textContent = TELEFONO[ahoraTel === 'apagado' ? 'cero' : 'uno'][n()];
    $('#tFr').textContent = ahoraTel ? cita(TELEFONO.pide[ahoraTel][n()]) : '';
    $('#tRe').textContent = ahoraTel ? ESCENAS[ahoraTel][n()][0] : TELEFONO.hola[n()];
  }
  $('#escribe').addEventListener('submit', function (e) {
    e.preventDefault(); var c = $('#tIn'), f = c.value.trim(); if (!f) { c.focus(); return; }
    var x = f.toLowerCase(), k = /cin[eé]|peli|cinema|film|movie|سينما|فيلم/.test(x) ? 'cine' : /fiest|m[uú]sic|party|حفل|موسيق/.test(x) ? 'fiesta' : /apag|off|dark|أطفئ|اطفئ/.test(x) ? 'apagado' : /chimen|fuego|fire|مدفأ|نار/.test(x) ? 'chimenea' : /normal|luz|light|عادي|ضوء/.test(x) ? 'normal' : null;
    c.value = ''; pedir(k, f);
  });
  ambiente('normal'); todos('#sug button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
  new IntersectionObserver(function (es, ob) { es.forEach(function (e) { if (e.isIntersecting) { ob.disconnect(); if (!ahoraTel) setTimeout(function () { if (!ahoraTel) pedir('chimenea', TELEFONO.pide.chimenea[n()]); }, 900); } }); }, { threshold: 0.6 }).observe($('.tel'));

  /* ============ Haspeer: cómo entiende una frase ============ */
  var CLAVES = ['sube', 'enciende', 'musica', 'plan'], cer = $('#cerebro'), pensando = 0, cual = -1;
  function pensar(i) {
    var yo = ++pensando, k = CLAVES[i], d = PENSAR[k][n()], caja = $('#piezas'); cual = i;
    todos('#prueba button').forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); });
    cer.classList.remove('ya'); cer.classList.add('piensa'); caja.textContent = '';
    var filas = d.piezas.map(function (z) {
      var f = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = z[0]; dd.textContent = z[1]; f.appendChild(dt); f.appendChild(dd); caja.appendChild(f); return f;
    });
    $('#dicho').textContent = d.dice; $('#nota').textContent = d.nota;
    function fin() { if (yo !== pensando) return; cer.classList.remove('piensa'); cer.classList.add('ya'); }
    if (quieto) { filas.forEach(function (f) { f.classList.add('ve'); }); fin(); return; }
    filas.forEach(function (f, j) { setTimeout(function () { if (yo === pensando) f.classList.add('ve'); }, 260 + j * 620); });
    setTimeout(fin, 500 + filas.length * 620);
  }
  CLAVES.forEach(function (k, i) { var b = document.createElement('button'); b.type = 'button'; b.addEventListener('click', function () { pensar(i); }); $('#prueba').appendChild(b); });
  function cerebroIdioma() {
    todos('#prueba button').forEach(function (b, i) { b.textContent = cita(PENSAR[CLAVES[i]][n()].frase); b.setAttribute('aria-pressed', String(i === cual)); });
    if (cual >= 0) pensar(cual);
  }
  new IntersectionObserver(function (es, ob) { es.forEach(function (e) { if (e.isIntersecting) { ob.disconnect(); if (cual < 0) pensar(0); } }); }, { threshold: 0.35 }).observe($('#mesa'));

  /* ============ Amanecer ============ */
  var manana = $('#manana');
  function amanecer() { var r = manana.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; manana.style.setProperty('--sol', suave((innerHeight - r.top) / innerHeight, 0.12, 0.9).toFixed(3)); }
  if (!quieto) { addEventListener('scroll', amanecer, { passive: true }); manana.style.setProperty('--sol', 0); amanecer(); }

  /* ============ Mensaje de WhatsApp ============ */
  function elegido(x) { return document.querySelector('input[name=' + x + ']:checked').value; }
  function mensaje() {
    var soy = t('f.s' + elegido('soy')), casa = t('f.c' + elegido('casa'));
    var m = { es: 'Hola, me interesa Auré para una vivienda. Soy: ' + soy + '. La vivienda está: ' + casa + '.',
      en: 'Hello, I’m interested in Auré for a home. I am: ' + soy + '. The home is: ' + casa + '.',
      ar: 'مرحباً، أنا مهتم بأوري لمنزل. أنا: ' + soy + '. حالة المنزل: ' + casa + '.' }[idioma];
    $('#wa').href = 'https://wa.me/34651119817?text=' + encodeURIComponent(m);
  }
  $('#mensaje').addEventListener('change', mensaje);

  var guardado = null; try { guardado = localStorage.getItem('aure-idioma'); } catch (e) {}
  medir(); pos = meta = leer();
  ponerIdioma(guardado || 'es', false);
  mover();
})();
