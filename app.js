(function () {
'use strict';
/* Versículo del día: Reina-Valera Antigua (1909, dominio público). Cada fila: cita, texto, explicación sencilla, dibujo */
var VERSOS = [
['Salmos 118:24', 'Este es el día que hizo Jehová; nos gozaremos y alegraremos en él.', 'Hoy es un regalo de Dios: disfrútalo con alegría.', 0],
['Salmos 23:1', 'Jehová es mi pastor; nada me faltará.', 'Dios me cuida como un pastor cuida a sus ovejas.', 4],
['Génesis 1:1', 'En el principio crió Dios los cielos y la tierra.', 'Todo lo que ves comenzó con Dios.', 0],
['Salmos 119:105', 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.', 'La Biblia me ayuda a saber por dónde ir.', 6],
['Mateo 19:14', 'Dejad a los niños, y no les impidáis de venir a mí; porque de los tales es el reino de los cielos.', 'Jesús quiere a los niños cerca de Él.', 3],
['Salmos 4:8', 'En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.', 'Puedo dormir tranquilo porque Dios me cuida.', 1],
['Génesis 9:13', 'Mi arco pondré en las nubes, el cual será por señal de convenio entre mí y la tierra.', 'El arcoíris nos recuerda que Dios cumple lo que promete.', 5],
['Filipenses 4:13', 'Todo lo puedo en Cristo que me fortalece.', 'Con la fuerza de Jesús puedo enfrentar lo difícil.', 0],
['Josué 1:9', 'Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.', 'Sé valiente: Dios va contigo a todas partes.', 2],
['Juan 3:16', 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.', 'Dios nos amó tanto que nos dio a Jesús.', 0],
['Salmos 19:1', 'Los cielos cuentan la gloria de Dios, y la expansión denuncia la obra de sus manos.', 'El cielo nos muestra lo grande que es Dios.', 1],
['Efesios 4:32', 'Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos a los otros, como también Dios os perdonó en Cristo.', 'Sean buenos y perdónense, como Dios nos perdona.', 3],
['Salmos 56:3', 'En el día que temo, yo en ti confío.', 'Cuando tengo miedo, confío en Dios.', 2],
['Mateo 5:14', 'Vosotros sois la luz del mundo: una ciudad asentada sobre un monte no se puede esconder.', 'Tus buenas acciones alumbran a los demás.', 6],
['Salmos 100:3', 'Reconoced que Jehová él es Dios: él nos hizo, y no nosotros a nosotros mismos. Pueblo suyo somos, y ovejas de su prado.', 'Dios nos hizo y somos suyos.', 4],
['Proverbios 3:5', 'Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia.', 'Confía en Dios más que en tus propias ideas.', 6],
['1 Juan 4:19', 'Nosotros le amamos a él, porque él nos amó primero.', 'Dios nos quiso primero, por eso lo queremos.', 3],
['Isaías 41:10', 'No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.', 'No tengas miedo: Dios te ayuda y te sostiene.', 2],
['Salmos 139:14', 'Te alabaré; porque formidables, maravillosas son tus obras: estoy maravillado, y mi alma lo conoce mucho.', 'Dios me hizo de una manera maravillosa.', 3],
['Juan 8:12', 'Yo soy la luz del mundo: el que me sigue, no andará en tinieblas, mas tendrá la lumbre de la vida.', 'Con Jesús nunca caminamos a oscuras.', 6],
['1 Pedro 5:7', 'Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.', 'Cuéntale a Dios lo que te preocupa: Él te cuida.', 4],
['Salmos 46:1', 'Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.', 'Dios nos protege y nos ayuda en los problemas.', 5],
['Proverbios 17:17', 'En todo tiempo ama el amigo; y el hermano para la angustia es nacido.', 'Un buen amigo te quiere siempre, también en lo difícil.', 3],
['Salmos 136:1', 'Alabad a Jehová, porque es bueno; porque para siempre es su misericordia.', 'Demos gracias a Dios: su amor nunca se acaba.', 0],
['Lucas 6:31', 'Y como queréis que os hagan los hombres, así hacedles también vosotros.', 'Trata a los demás como quieres que te traten.', 3],
['Santiago 1:17', 'Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.', 'Todo lo bueno viene de Dios, y Él no cambia.', 1],
['Salmos 150:6', 'Todo lo que respira alabe a Jah. Aleluya.', 'Que todo lo que vive cante a Dios.', 4],
['Jeremías 33:3', 'Clama a mí, y te responderé, y te enseñaré cosas grandes y dificultosas que tú no sabes.', 'Habla con Dios: Él te escucha y te enseña.', 1],
['Hebreos 13:8', 'Jesucristo es el mismo ayer, y hoy, y por los siglos.', 'Jesús nunca cambia: siempre es bueno.', 2],
['Números 6:24', 'Jehová te bendiga, y te guarde.', 'Que Dios te bendiga y te cuide hoy.', 5],
['Salmos 34:8', 'Gustad, y ved que es bueno Jehová: dichoso el hombre que confiará en él.', 'Quien confía en Dios descubre lo bueno que es.', 0]
];
function escena(n) {
  function nube(x, y, e, c, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><g class="' + (k || 'va') + '"><path fill="' + (c || '#fff') + '" d="M8 40a18 18 0 0 1 4-35a26 26 0 0 1 48-2a20 20 0 0 1 30 14a13 13 0 0 1-2 23z"/></g></g>'; }
  function flor(x, y, c, k) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0q3 18 0 44" stroke="#1c7a46" stroke-width="4" fill="none"/><path d="M1 26q14-12 20-4q-8 12-20 8z" fill="#2f9e5b"/><g class="mece' + (k ? ' r1' : '') + '">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-11" rx="7" ry="10" fill="' + c + '" transform="rotate(' + a + ')"/>'; }).join('') + '<circle r="6" fill="#ffd268"/></g></g>'; }
  function mari(x, y, c, k) { return '<g transform="translate(' + x + ' ' + y + ')"><g class="sube ' + (k || '') + '"><g class="ala"><path fill="' + c + '" d="M0 0C-6-20-26-22-24-6C-23 2-10 4 0 0C-14 4-18 18-8 18C-2 18 0 8 0 0zM0 0C6-20 26-22 24-6C23 2 10 4 0 0C14 4 18 18 8 18C2 18 0 8 0 0z"/></g><path d="M0-8V13" stroke="#2e1458" stroke-width="4" stroke-linecap="round"/></g></g>'; }
  function oveja(x, y, e, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><path d="M-14 16V32M14 16V32" stroke="#2e1458" stroke-width="6" stroke-linecap="round"/><path fill="#fff" d="M-28 12a13 13 0 0 1-2-22a15 15 0 0 1 20-14a18 18 0 0 1 26 1a15 15 0 0 1 15 18a13 13 0 0 1-7 19q-26 10-52-2z"/><g class="come' + (k ? ' r1' : '') + '"><path d="M24-12q18-8 22 6q0 14-12 15q-11-2-10-21z" fill="#4a2f6b"/><path d="M25-10q-9 0-11 8q9 3 13-3z" fill="#4a2f6b"/><circle cx="35" cy="-4" r="2.500" fill="#fff"/></g></g>'; }
  function sol(x, y, r) { var s = ''; for (var i = 0; i < 12; i++) s += '<path d="M-7 ' + (-r - 8) + 'L0 ' + (-r - 30) + 'L7 ' + (-r - 8) + 'z" transform="rotate(' + i * 30 + ')"/>'; return '<g transform="translate(' + x + ' ' + y + ')"><g class="gira" fill="#ffd268">' + s + '</g><circle r="' + r + '" fill="#ffe9a8"/></g>'; }
  function estr(l) { return l.map(function (p, i) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + (p[2] || 1) + ')"><path class="brilla r' + i % 4 + '" fill="#ffe9a8" d="M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2z"/></g>'; }).join(''); }
  var d = [
    /* 0 amanecer en los cerros */ function () { return '<rect width="400" height="260" fill="#ff9d5c"/><path fill="#ffb87a" d="M0 0H400V96Q200 140 0 96z"/>' + sol(210, 122, 40) + nube(20, 30, .9, '#fff3e2') + nube(270, 24, .7, '#fff3e2', 'va r1') + '<path fill="#7a3f9e" d="M0 172L70 112L122 158L196 96L262 160L330 116L400 168V260H0z"/><path fill="#1f9d8f" d="M0 196Q90 140 200 188T400 178V260H0z"/><path fill="#2f9e5b" d="M0 226Q120 180 250 220T400 212V260H0z"/><g transform="translate(96 74)"><g class="sube"><path d="M0 0q8-9 15 0q8-9 15 0M34 14q6-7 11 0q6-7 11 0" fill="none" stroke="#2e1458" stroke-width="3.500" stroke-linecap="round"/></g></g>'; },
    /* 1 noche */ function () { return '<rect width="400" height="260" fill="#2e1458"/><path fill="#3f1c70" d="M0 90Q200 30 400 100V260H0z"/><path fill="#ffe9a8" d="M306 30a38 38 0 1 0 34 56a32 32 0 1 1-34-56z"/>' + estr([[40, 40], [92, 74, .7], [142, 30, 1.200], [190, 82, .8], [236, 40], [262, 98, .6], [66, 112, .9], [366, 112, .8], [128, 116, .6], [22, 84, .6]]) + '<path fill="#1b0c38" d="M0 196Q110 140 230 184T400 168V260H0z"/><g fill="#14786d"><path d="M0 226Q140 186 270 220T400 210V260H0z"/></g><path fill="#5a2a9c" d="M92 178h52v42H92z"/><path fill="#e8364f" d="M84 182l34-28l34 28z"/><path class="brilla" fill="#ffd268" d="M108 192h20v16h-20z"/>'; },
    /* 2 barca */ function () { return '<rect width="400" height="260" fill="#8fdcd3"/>' + sol(326, 56, 26) + nube(34, 26, 1, '#fff') + nube(200, 44, .7, '#fff', 'va r1') + '<path fill="#35b8a8" d="M0 148H400V260H0z"/><g transform="translate(196 150)"><g class="barca"><path d="M0 14V-92" stroke="#4a2f6b" stroke-width="6"/><path fill="#fff" d="M6-88Q60-40 56 4H6z"/><path fill="#ffab1f" d="M-6-74Q-44-34-40 4H-6z"/><path fill="#e8364f" d="M-66 14H66Q56 46 32 46H-32Q-56 46-66 14z"/><path fill="#ffd268" d="M-62 20H62L58 28H-58z"/></g></g><g class="ola"><path fill="#1f9d8f" d="M-60 186q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V260H-60z"/></g><g class="ola r1"><path fill="#14786d" d="M-60 216q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V270H-60z"/></g>'; },
    /* 3 jardín */ function () { return '<rect width="400" height="260" fill="#c9efe9"/>' + nube(30, 22, .9) + nube(290, 34, .8, '#fff', 'va r1') + '<path fill="#67cf97" d="M0 172Q110 128 220 166T400 154V260H0z"/><path fill="#2f9e5b" d="M0 214Q130 178 260 208T400 200V260H0z"/>' + flor(52, 180, '#e8364f') + flor(112, 196, '#ffab1f', 1) + flor(176, 176, '#8a54d1') + flor(240, 194, '#f7597c', 1) + flor(306, 178, '#ffab1f') + flor(360, 192, '#8a54d1', 1) + mari(128, 92, '#5a2a9c') + mari(228, 66, '#ff8a4d', 'r1') + mari(312, 106, '#e8364f', 'r2'); },
    /* 4 ovejas */ function () { return '<rect width="400" height="260" fill="#b9e6f5"/>' + sol(70, 54, 24) + nube(150, 22, .9) + nube(286, 40, .8, '#fff', 'va r1') + '<path fill="#7fd08a" d="M0 146Q100 98 210 142T400 122V260H0z"/><path fill="#3fae5a" d="M0 198Q140 158 280 194T400 184V260H0z"/><path fill="#8a5a35" d="M344 92h12v62h-12z"/><circle cx="350" cy="80" r="34" fill="#1c7a46"/><circle cx="328" cy="94" r="20" fill="#2f9e5b"/>' + oveja(116, 160, 1) + oveja(238, 150, .8, 1) + oveja(300, 204, 1.150) + oveja(56, 212, .9, 1); },
    /* 5 arca y arcoíris */ function () { return '<rect width="400" height="260" fill="#cfe9fb"/><g fill="none" stroke-width="13" class="brillo">' + ['#e8364f', '#ffab1f', '#ffd268', '#2f9e5b', '#35b8a8', '#8a54d1'].map(function (c, i) { return '<path stroke="' + c + '" d="M' + (40 + i * 13) + ' 200a' + (160 - i * 13) + ' ' + (160 - i * 13) + ' 0 0 1 ' + (320 - i * 26) + ' 0"/>'; }).join('') + '</g>' + nube(4, 116, 1.200) + nube(292, 116, 1.200, '#fff', 'va r1') + '<g transform="translate(200 170)"><g class="barca"><path fill="#b5713a" d="M-78 4H78Q68 50 40 50H-40Q-68 50-78 4z"/><path stroke="#8a5226" stroke-width="4" d="M-72 20H72M-62 35H62"/><path fill="#ffe0ae" d="M-42-32H42V4H-42z"/><path fill="#e8364f" d="M-54-30L0-60L54-30z"/><path fill="#5a2a9c" d="M-28-20h18v16h-18zM10-20h18v16H10z"/></g></g><g class="ola"><path fill="#1f9d8f" d="M-60 206q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V270H-60z"/></g><g class="ola r1"><path fill="#14786d" d="M-60 230q20-14 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V280H-60z"/></g>'; },
    /* 6 lámpara en el camino */ function () { return '<rect width="400" height="260" fill="#4a2085"/><path fill="#5a2a9c" d="M0 70Q200 10 400 80V260H0z"/>' + estr([[44, 34], [110, 60, .7], [330, 36, 1.100], [370, 84, .7], [270, 30, .6], [66, 96, .6]]) + '<path fill="#14786d" d="M0 168Q120 118 210 146T400 142V260H0z"/><path fill="#0f5a52" d="M0 210Q90 176 180 200T400 190V260H0z"/><path fill="#ffe0ae" d="M196 146C184 168 244 176 226 198C206 220 150 230 142 262H286C296 232 268 216 262 196C256 172 212 166 208 146z"/><g transform="translate(120 128)"><circle class="brillo" r="66" fill="#ffd268" opacity=".35"/><circle r="40" fill="#ffd268" opacity=".45"/><path d="M-16-34q16-18 32 0" stroke="#ffab1f" stroke-width="6" fill="none"/><path fill="#e8364f" d="M-24-34H24L18-20H-18zM-24 34H24L20 46H-20z"/><path fill="#fff3d0" d="M-20-20H20L24 34H-24z"/><g class="llama"><path fill="#ff8a4d" d="M0-14C16 4 14 28 0 28C-14 28-16 4 0-14z"/><path fill="#ffd268" d="M0 4C8 12 7 26 0 26C-7 26-8 12 0 4z"/></g></g>'; }
  ];
  return '<svg class="escena" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + d[n % 7]() + '</svg>';
}
function versoDe(f) { var p = f.split('-'), n = Math.round(Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5); return VERSOS[((n % VERSOS.length) + VERSOS.length) % VERSOS.length]; }


var DEMO = !!window.IDS_DEMO, API = String(window.IDS_CONEXION || '').trim();
var S = { token: null, d: null, vista: 'inicio', mes: null, dia: null, fPlan: 'todos', fGrupo: '', ia: 'planeacion', chat: [], resIA: null, resumen: null };
var $ = function (s, r) { return (r || document).querySelector(s); }, app = $('#app'), hoja = $('#hoja'), AV = $('#aviso');
hoja.addEventListener('close', function () { document.body.appendChild(AV); });
var COL = ['#ffc529', '#4db4ee', '#ff8a70', '#67cf97', '#c093ea', '#f7a8cf'];
function h(v) { return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

/* ---------- dibujos ---------- */
var LETRAS = '<rect x="14" y="72" width="46" height="110" rx="16" fill="#1f9d8f"/><path d="M38 24C42 6 62 2 78 8C72 24 56 32 38 24z" fill="#2f9e5b"/><circle cx="37" cy="44" r="22" fill="#e8364f"/><circle cx="30" cy="37" r="5" fill="#fff"/><path d="M78 88A16 16 0 0 1 94 72H124A55 55 0 0 1 124 182H94A16 16 0 0 1 78 166z" fill="#5a2a9c"/><path d="M126 158C92 134 98 102 114 102C122 102 126 108 126 112C126 108 130 102 138 102C154 102 160 134 126 158z" fill="#fff"/><path d="M264 104C257 92 245 88 233 88C196 88 198 121 232 127C268 133 268 166 232 166C218 166 208 161 201 150" fill="none" stroke="#ffab1f" stroke-width="32" stroke-linecap="round"/>';
var MARCA = '<svg viewBox="-22 -14 334 218" aria-hidden="true"><rect x="-22" y="-14" width="334" height="218" rx="52" fill="#fff"/>' + LETRAS + '</svg>', LOGO = '<svg class="logo" viewBox="0 0 290 190" role="img" aria-label="IDS Kids Coatepec">' + LETRAS + '</svg>';
var IC = {
  inicio: '<path d="M4 11l8-7 8 7v9h-6v-6h-4v6H4z"/>', clases: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>',
  planes: '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>', ninos: '<circle cx="8" cy="8" r="3.4"/><circle cx="17" cy="9.5" r="2.6"/><path d="M2.5 20c0-8 11-8 11 0zM15.500 14c4-1 6 2 6 6h-4"/>',
  ia: '<path d="M4 5h16v11h-8l-5 4v-4H4zM12 7.500l1 2.300 2.300 1-2.300 1-1 2.300-1-2.300-2.300-1 2.300-1z"/>'
};
function ico(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + IC[n] + '</svg>'; }

/* ---------- fechas ---------- */
function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function hoy() { return iso(new Date()); }
function dat(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
function larga(s) { return dat(s).toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }); }
function corta(s) { return dat(s).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }); }
function hh(t) { var p = t.split(':'), n = +p[0]; return (n % 12 || 12) + ':' + p[1] + (n < 12 ? '\u00a0am' : '\u00a0pm'); }
function mas(s, n) { var d = dat(s); d.setDate(d.getDate() + n); return iso(d); }
function mesNom(m) { var t = dat(m + '-01').toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }); return t.charAt(0).toUpperCase() + t.slice(1); }
function moverMes(m, n) { var d = dat(m + '-01'); d.setMonth(d.getMonth() + n); return iso(d).slice(0, 7); }

/* ---------- conexión ---------- */
var tk = { leer: function () { try { return localStorage.getItem('ids_token'); } catch (e) { return null; } }, poner: function (t) { S.token = t; if (DEMO) return; try { if (t) localStorage.setItem('ids_token', t); else localStorage.removeItem('ids_token'); } catch (e) {} } };
async function api(accion, datos) {
  var pet = { accion: accion, datos: datos || {}, token: S.token }, r;
  if (DEMO) { await new Promise(function (k) { setTimeout(k, accion === 'ia' ? 900 : 150); }); r = JSON.parse(JSON.stringify(window.IDS_DEMO.atender(JSON.parse(JSON.stringify(pet))))); }
  else {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 90000), tx;
    try { tx = await (await fetch(API, { method: 'POST', body: JSON.stringify(pet), signal: c.signal })).text(); }
    catch (e) { throw new Error(navigator.onLine === false ? 'No hay internet. Conéctate e intenta de nuevo.' : 'No se pudo conectar. Revisa tu internet e intenta de nuevo.'); }
    finally { clearTimeout(t); }
    try { r = JSON.parse(tx); } catch (e) { throw new Error('La conexión con Google no respondió bien. Revisa la dirección en config.js y que el acceso sea "Cualquier usuario".'); }
  }
  if (!r.ok) { if (r.codigo === 'sesion') { tk.poner(null); S.d = null; hoja.open && hoja.close(); entrada(r.error); } var x = new Error(r.error); x.codigo = r.codigo; throw x; }
  return r.datos;
}
async function cargar() { S.d = await api('datos'); }
function avisa(t) { var a = AV; (hoja.open ? hoja : document.body).appendChild(a); a.textContent = t; a.classList.add('ver'); clearTimeout(avisa.t); avisa.t = setTimeout(function () { a.classList.remove('ver'); }, 3800); }
/* ejecuta algo que guarda: bloquea el botón, recarga y avisa */
async function hacer(btn, f, ok) {
  if (btn && btn.disabled) return; var t = btn && btn.textContent;
  if (btn) { btn.disabled = true; btn.textContent = 'Un momento…'; }
  try { var r = await f(); if (ok) avisa(ok); return r === undefined ? true : r; }
  catch (e) { var er = btn && btn.closest('form,.cont') && $('.err', btn.closest('form,.cont')); if (er) { er.textContent = e.message; er.scrollIntoView({ block: 'nearest' }); } else avisa(e.message); return null; }
  finally { if (btn) { btn.disabled = false; btn.textContent = t; } }
}
function preguntar(t, boton) {
  var q = $('#pregunta');
  q.innerHTML = '<div class="cont" style="padding-top:24px"><h2>' + h(t) + '</h2><div class="fila"><button class="btn claro crece" value="no">Cancelar</button><button class="btn rojo crece" value="si">' + h(boton) + '</button></div></div>';
  q.showModal();
  return new Promise(function (k) { q.returnValue = ''; q.onclick = function (e) { var b = e.target.closest('button'); if (b) q.close(b.value); }; q.onclose = function () { k(q.returnValue === 'si'); }; });
}

/* ---------- consultas ---------- */
function dir() { return S.d.yo.rol === 'directora'; }
function de(l, id) { return S.d[l].filter(function (x) { return x.id === id; })[0]; }
function gru(id) { return de('grupos', id) || { nombre: 'Sin grupo', color: 0, edades: '' }; }
function mae(id) { return (de('usuarios', id) || { nombre: 'Sin maestro' }).nombre; }
function color(g) { return COL[(+g.color || 0) % 6]; }
function pto(g) { return '<i class="pto" style="background:' + color(g) + '"></i>'; }
function planDe(c) { return S.d.planes.filter(function (p) { return p.claseId === c.id; })[0]; }
function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
function porFecha(a, b) { return (a.fecha + a.hora).localeCompare(b.fecha + b.hora); }
var EST = { borrador: ['nada', 'Borrador'], entregada: ['ojo', 'Por revisar'], cambios: ['mal', 'Pide cambios'], revisada: ['bien', 'Aprobada'] }, TIPO = { planeacion: 'Planeación', proyecto: 'Proyecto', material: 'Material' };
function chipPlan(p) { return p ? '<span class="chip ' + EST[p.estado][0] + '">' + EST[p.estado][1] + '</span>' : '<span class="chip nada">Sin planeación</span>'; }
function chipClase(c) {
  if (c.estado === 'impartida') return '<span class="chip bien">Impartida</span>'; if (c.estado === 'cancelada') return '<span class="chip nada">Cancelada</span>';
  return c.fecha < hoy() ? '<span class="chip mal">Falta la lista</span>' : '';
}
function puedoLista(c) { return c.estado !== 'cancelada' && c.fecha <= hoy() && (dir() || c.maestroId === S.d.yo.id || S.d.misGrupos.indexOf(c.grupoId) >= 0); }
function avance(n) {
  var l = S.d.asistencia.filter(function (a) { return a.datos[n.id]; }).sort(function (a, b) { return a.fecha.localeCompare(b.fecha); }).map(function (a) { return a.datos[n.id]; });
  var s = function (k) { return l.reduce(function (t, x) { return t + (x[k] ? 1 : 0); }, 0); };
  return { l: l, n: l.length, a: s('a'), v: s('v'), p: s('p'), pct: pct(s('a'), l.length) };
}
function delMes(m) {
  var cs = S.d.clases.filter(function (c) { return c.fecha.slice(0, 7) === m && c.estado !== 'cancelada'; }), ya = cs.filter(function (c) { return c.fecha <= hoy(); }), t = 0, v = 0;
  function ent(l) { return l.filter(function (c) { var p = planDe(c); return p && p.estado !== 'borrador'; }).length; }
  function imp(l) { return l.filter(function (c) { return c.estado === 'impartida'; }).length; }
  S.d.asistencia.forEach(function (a) { if (a.fecha.slice(0, 7) === m) Object.keys(a.datos).forEach(function (k) { t++; v += a.datos[k].a; }); });
  return {
    clases: cs.length, plan: ent(cs), pasadas: ya.length, imp: imp(ya), asis: t ? pct(v, t) : null,
    maestros: S.d.usuarios.map(function (u) { var l = cs.filter(function (c) { return c.maestroId === u.id; }), y = l.filter(function (c) { return c.fecha <= hoy(); }); return { u: u, n: l.length, plan: ent(l), pas: y.length, imp: imp(y) }; }).filter(function (x) { return x.n; })
  };
}
function md(t) {
  var o = '', ul = false;
  h(t).split('\n').forEach(function (l) {
    l = l.trim().replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); var li = /^[-*•]\s+/.test(l);
    if (li && !ul) { o += '<ul>'; ul = true; } if (!li && ul) { o += '</ul>'; ul = false; }
    if (li) o += '<li>' + l.replace(/^[-*•]\s+/, '') + '</li>'; else if (/^#{1,4}\s/.test(l)) o += '<h3>' + l.replace(/^#+\s*/, '') + '</h3>'; else if (l) o += '<p>' + l + '</p>';
  });
  return '<div class="texto">' + o + (ul ? '</ul>' : '') + '</div>';
}

/* ---------- entrada ---------- */
function entrada(msj) {
  var nueva = S.nueva, ver = versoDe(mas(hoy(), S.otro || 0));
  app.innerHTML = '<div class="entrada"><div class="dibujo">' + escena(ver[3]) + '<div class="cita"><p>' + h(ver[1]) + '</p><b>' + h(ver[0]) + '</b></div></div><form id="fEntrar">' + LOGO + '<div class="junto"><h1>' + h(S.escuela || 'IDS Kids Coatepec') + '</h1><p class="gris">' +
    (nueva ? 'Es la primera vez que se abre. Crea la cuenta de la directora.' : 'Entra con el usuario y PIN que te dio la directora.') + '</p></div>' +
    (nueva ? '<label>Nombre completo<input id="eNom" name="nombre" required autocomplete="name"></label>' : '') +
    '<label>Usuario<input id="eUsu" name="usuario" required autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username"></label>' +
    '<label>PIN de 6 números<input id="ePin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="' + (nueva ? 'new' : 'current') + '-password"></label>' +
    '<p class="err" role="alert">' + h(msj || '') + '</p><button class="btn lleno">' + (nueva ? 'Crear cuenta' : 'Entrar') + '</button>' + (nueva ? '' : '<p class="ayuda">¿Olvidaste tu PIN? Pídele uno nuevo a la directora.</p>') + '</form></div>';
  window.scrollTo(0, 0);
  $('#fEntrar').onsubmit = function (e) {
    e.preventDefault(); var d = Object.fromEntries(new FormData(e.target));
    hacer($('.btn', e.target), async function () { var r = await api(nueva ? 'primeraVez' : 'entrar', d); tk.poner(r.token); await cargar(); S.nueva = false; S.vista = 'inicio'; pinta(); });
  };
}

/* ---------- pantallas ---------- */
var V = {};
function pinta() {
  if (!S.d) return entrada();
  if (!S.mes) S.mes = hoy().slice(0, 7);
  var yo = S.d.yo, y = S.pv === S.vista ? window.scrollY : 0; S.pv = S.vista;
  app.innerHTML = '<div class="marco"><header class="tapa"><span class="marca">' + MARCA + '</span><b>' + h(S.d.escuela) + '</b><button class="yo" data-a="menu" aria-label="Mi cuenta y ajustes">' + h(yo.nombre.charAt(0).toUpperCase()) + '</button></header>' +
    (DEMO ? '<div class="demo"><span>Demo con datos inventados. Estás como <b>' + (dir() ? 'directora' : 'maestro') + '</b>.</span><button data-a="cambiaDemo">Ver como ' + (dir() ? 'maestro' : 'directora') + '</button></div>' : '') +
    '<main>' + V[S.vista]() + '</main><nav aria-label="Secciones">' + [['inicio', 'Inicio'], ['clases', 'Clases'], ['planes', 'Planes'], ['ninos', 'Niños'], ['ia', 'Ayuda IA']].map(function (n) {
      return '<button data-a="ir" data-v="' + n[0] + '"' + (S.vista === n[0] ? ' aria-current="page"' : '') + '><i>' + ico(n[0]) + '</i>' + n[1] + '</button>';
    }).join('') + '</nav></div>';
  window.scrollTo(0, y);
}
function mesNav() { return '<div class="fila"><button class="flecha" data-a="mes" data-n="-1" aria-label="Mes anterior">‹</button><h2 class="crece" style="text-align:center">' + mesNom(S.mes) + '</h2><button class="flecha" data-a="mes" data-n="1" aria-label="Mes siguiente">›</button></div>'; }
V.inicio = function () {
  var yo = S.d.yo, sig = S.d.clases.filter(function (c) { return c.fecha >= hoy() && c.estado === 'programada' && (dir() || c.maestroId === yo.id); }).sort(porFecha), o = '';
  var ver = versoDe(mas(hoy(), S.otro || 0));
  o += '<h1>Hola, ' + h(yo.nombre.split(' ')[0]) + '</h1><section class="verso">' + escena(ver[3]) + '<div class="txt"><p class="peq">Versículo de hoy</p><p class="frase">' + h(ver[1]) + '</p><p><b>' + h(ver[0]) + '</b></p><p class="gris">' + h(ver[2]) + '</p><div class="fila"><button class="btn claro chico" data-a="copiaVerso">Copiar versículo</button>' + (DEMO ? '<button class="btn sol chico" data-a="otroVerso">Ver otro día (solo demo)</button>' : '') + '</div></div></section>';
  if (sig.length) {
    var f = sig[0].fecha, l = sig.filter(function (c) { return c.fecha === f; });
    o += '<section class="prox"><div class="txt"><div class="junto"><p>' + (f === hoy() ? 'Hoy hay clase' : (dir() ? 'La próxima clase' : 'Tu próxima clase')) + '</p><h2 class="may">' + h(larga(f)) + '</h2></div><div>' +
      l.map(function (c) { var g = gru(c.grupoId); return '<button class="turno" data-a="clase" data-id="' + h(c.id) + '">' + pto(g) + '<span class="crece junto"><b>' + h(g.nombre) + ', ' + hh(c.hora) + '</b><span class="peq">' + h(dir() ? mae(c.maestroId) : (c.tema || 'Sin tema todavía')) + '</span></span>' + chipPlan(planDe(c)) + '</button>'; }).join('') + '</div></div></section>';
  } else o += '<div class="vacio"><h2>No hay clases programadas</h2><p>' + (dir() ? 'Genera el rol de maestros y aparecerán aquí.' : 'Cuando la directora te asigne una clase, la verás aquí.') + '</p>' + (dir() ? '<button class="btn" data-a="rol">Generar rol</button>' : '') + '</div>';
  if (dir()) {
    if (S.d.usuarios.length < 2 || !S.d.ninos.length) o += '<div class="caja"><h2>Para empezar</h2><div class="fila"><button class="btn claro chico" data-a="maestros">Agregar maestros</button><button class="btn claro chico" data-a="nino">Agregar niños</button><button class="btn claro chico" data-a="grupos">Revisar grupos</button></div></div>';
    var m = delMes(S.mes), rev = S.d.planes.filter(function (p) { return p.estado === 'entregada'; }).length;
    o += '<section class="pila">' + mesNav() + '<div class="cifras">' +
      '<button class="cifra" style="background:#ffdf85" data-a="porRevisar"><b>' + rev + '</b><span>planeaciones por revisar</span></button>' +
      '<button class="cifra" style="background:#c4e6fb" data-a="ir" data-v="planes"><b>' + m.plan + ' de ' + m.clases + '</b><span>clases con planeación</span></button>' +
      '<button class="cifra" style="background:#c6efd6" data-a="ir" data-v="clases"><b>' + m.imp + ' de ' + m.pasadas + '</b><span>clases impartidas a la fecha</span></button>' +
      '<button class="cifra" style="background:#ffd3c9" data-a="ir" data-v="ninos"><b>' + (m.asis === null ? '—' : m.asis + '%') + '</b><span>de asistencia</span></button></div></section>';
    if (m.maestros.length) o += '<section class="pila"><h2>Avance de los maestros</h2><div class="lista">' + m.maestros.map(function (x) {
      return '<div class="item"><span class="crece"><b>' + h(x.u.nombre) + '</b><span class="barra" role="img" aria-label="' + x.plan + ' de ' + x.n + ' planeaciones"><i style="width:' + pct(x.plan, x.n) + '%"></i></span><span class="peq gris">' + x.plan + ' de ' + x.n + ' planeaciones, ' + x.imp + ' de ' + x.pas + ' clases impartidas</span></span></div>';
    }).join('') + '</div></section>';
    var ojo = S.d.ninos.map(function (n) { return { n: n, v: avance(n) }; }).filter(function (x) { return x.v.n >= 3 && x.v.pct < 60; }).sort(function (a, b) { return a.v.pct - b.v.pct; }).slice(0, 5);
    if (ojo.length) o += '<section class="pila"><h2>Niños que han faltado mucho</h2><div class="lista">' + ojo.map(function (x) { return filaNino(x.n, x.v); }).join('') + '</div></section>';
    o += '<section class="caja"><h2>Resumen del mes con IA</h2><p>Lee los avances de ' + mesNom(S.mes).toLowerCase() + ' y sugiere qué atender. No se envían nombres.</p>' + (S.resumen && S.resumen.m === S.mes ? md(S.resumen.t) : '') + '<div><button class="btn sol" data-a="resumen">' + (S.resumen && S.resumen.m === S.mes ? 'Hacer otro resumen' : 'Hacer resumen') + '</button></div></section>';
  } else {
    var cam = S.d.planes.filter(function (p) { return p.estado === 'cambios'; }), falta = S.d.clases.filter(function (c) { return c.maestroId === yo.id && c.estado === 'programada' && c.fecha < hoy(); }).sort(porFecha);
    if (cam.length) o += '<section class="pila"><h2>La directora pidió cambios</h2><div class="lista">' + cam.map(filaPlan).join('') + '</div></section>';
    if (falta.length) o += '<section class="pila"><h2>Te falta pasar lista</h2><div class="lista">' + falta.map(filaClase).join('') + '</div></section>';
    if (sig.length > 1) o += '<section class="pila"><h2>Después te toca</h2><div class="lista">' + sig.filter(function (c) { return c.fecha !== sig[0].fecha; }).slice(0, 4).map(function (c) { return filaClase(c, true); }).join('') + '</div></section>';
  }
  return o;
};
function filaClase(c, conFecha) {
  var g = gru(c.grupoId);
  return '<button class="item" data-a="clase" data-id="' + h(c.id) + '">' + pto(g) + '<span class="crece"><b>' + h(g.nombre) + ', ' + (conFecha ? h(corta(c.fecha)) : hh(c.hora)) + '</b><span class="peq gris">' + h(mae(c.maestroId)) + (c.tema ? ': ' + h(c.tema) : '') + '</span></span>' + (chipClase(c) || (dir() || c.maestroId === S.d.yo.id ? chipPlan(planDe(c)) : '')) + '</button>';
}
V.clases = function () {
  var cs = S.d.clases.filter(function (c) { return c.fecha.slice(0, 7) === S.mes; }).sort(porFecha), dias = {}, o = '';
  cs.forEach(function (c) { (dias[c.fecha] = dias[c.fecha] || []).push(c); });
  o += '<div class="fila entre"><h1>Clases y rol</h1>' + (dir() ? '<div class="fila"><button class="btn" data-a="rol">Generar rol</button><button class="btn claro" data-a="editaClase">Nueva clase</button></div>' : '') + '</div>';
  o += '<section class="pila">' + mesNav() + '<div class="mes">' + ['do', 'lu', 'ma', 'mi', 'ju', 'vi', 'sá'].map(function (d) { return '<span>' + d + '</span>'; }).join('');
  var p = dat(S.mes + '-01'), n = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate();
  for (var i = 0; i < p.getDay(); i++) o += '<div></div>';
  for (i = 1; i <= n; i++) {
    var f = S.mes + '-' + ('0' + i).slice(-2), k = f === hoy() ? ' class="hoy"' : '';
    o += dias[f] ? '<button' + k + ' data-a="dia" data-f="' + f + '" aria-pressed="' + (S.dia === f) + '" aria-label="' + h(larga(f)) + ', ' + dias[f].length + ' clases">' + i + '<em>' + dias[f].slice(0, 4).map(function (c) { return '<i style="background:' + color(gru(c.grupoId)) + '"></i>'; }).join('') + '</em></button>' : '<div' + k + '>' + i + '</div>';
  }
  o += '</div></section>';
  var ver = Object.keys(dias).filter(function (f) { return !S.dia || S.dia === f; });
  if (!cs.length) return o + '<div class="vacio"><h2>Este mes no tiene clases</h2><p>' + (dir() ? 'Genera el rol para llenar varios domingos de una vez.' : 'La directora todavía no publica el rol de este mes.') + '</p></div>';
  return o + '<section>' + (S.dia ? '<button class="liga" data-a="dia" data-f="">Ver todo el mes</button>' : '<button class="btn claro chico" data-a="copiaRol">Copiar rol para WhatsApp</button>') + ver.map(function (f) { return '<p class="dia">' + h(larga(f)) + '</p><div class="lista">' + dias[f].map(function (c) { return filaClase(c); }).join('') + '</div>'; }).join('') + '</section>';
};
function filaPlan(p) {
  var c = p.claseId && de('clases', p.claseId), g = gru(p.grupoId);
  return '<button class="item" data-a="plan" data-id="' + h(p.id) + '">' + pto(g) + '<span class="crece"><b>' + h(p.titulo) + '</b><span class="peq gris">' + TIPO[p.tipo] + ', ' + h(g.nombre) + (c ? ', ' + h(corta(c.fecha)) : '') + (dir() ? '. ' + h(mae(p.maestroId)) : '') + '</span></span>' + chipPlan(p) + '</button>';
}
V.planes = function () {
  var fs = [['todos', 'Todos'], ['entregada', 'Por revisar'], ['cambios', 'Con cambios'], ['revisada', 'Aprobados']].concat(dir() ? [] : [['borrador', 'Borradores']]);
  var l = S.d.planes.filter(function (p) { return S.fPlan === 'todos' || p.estado === S.fPlan; }).sort(function (a, b) { return b.actualizado.localeCompare(a.actualizado); });
  return '<div class="fila entre"><h1>Planeaciones</h1><button class="btn" data-a="editaPlan">Nueva</button></div><div class="filtros">' + fs.map(function (f) { return '<button data-a="fPlan" data-f="' + f[0] + '" aria-pressed="' + (S.fPlan === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div>' +
    (l.length ? '<div class="lista">' + l.map(filaPlan).join('') + '</div>' : '<div class="vacio"><h2>Nada por aquí</h2><p>' + (S.fPlan !== 'todos' ? 'No hay planeaciones con este filtro.' : dir() ? 'Cuando un maestro entregue una planeación, la verás aquí.' : 'Escribe tu planeación, súbela en PDF o Word, o pídele ayuda a la IA.') + '</p></div>');
};
function filaNino(n, v) {
  v = v || avance(n); var g = gru(n.grupoId);
  return '<button class="item" data-a="verNino" data-id="' + h(n.id) + '"><span class="cara" style="background:' + color(g) + '">' + h(n.nombre.charAt(0)) + '</span><span class="crece"><b>' + h(n.nombre) + '</b>' + (v.n ? '<span class="barra"><i style="width:' + v.pct + '%"></i></span><span class="peq gris">Vino a ' + v.a + ' de ' + v.n + ', ' + v.v + (v.v === 1 ? ' versículo' : ' versículos') + '</span>' : '<span class="peq gris">' + h(g.nombre) + ', sin asistencias todavía</span>') + '</span></button>';
}
V.ninos = function () {
  var gs = S.d.grupos.filter(function (g) { return S.d.misGrupos.indexOf(g.id) >= 0; }), l = S.d.ninos.filter(function (n) { return !S.fGrupo || n.grupoId === S.fGrupo; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
  return '<div class="fila entre"><h1>Niños</h1>' + (gs.length ? '<button class="btn" data-a="nino">Agregar niño</button>' : '') + '</div>' + (gs.length > 1 ? '<div class="filtros"><button data-a="fGrupo" data-f="" aria-pressed="' + !S.fGrupo + '">Todos</button>' + gs.map(function (g) { return '<button data-a="fGrupo" data-f="' + h(g.id) + '" aria-pressed="' + (S.fGrupo === g.id) + '">' + h(g.nombre) + '</button>'; }).join('') + '</div>' : '') +
    (l.length ? '<div class="lista">' + l.map(function (n) { return filaNino(n); }).join('') + '</div>' : '<div class="vacio"><h2>Aún no hay niños</h2><p>' + (gs.length ? 'Agrégalos una vez y saldrán al pasar lista.' : 'La directora todavía no te asigna un grupo.') + '</p></div>');
};
var EDADES = function () { return S.d.grupos.map(function (g) { return '<option value="' + h(g.edades) + '">' + h(g.nombre) + ' (' + h(g.edades) + ')</option>'; }).join(''); };
V.ia = function () {
  var o = '<h1>Ayuda con IA</h1><div class="filtros">' + [['planeacion', 'Hacer planeación'], ['actividades', 'Ideas de actividades'], ['chat', 'Preguntar']].map(function (f) { return '<button data-a="fIA" data-f="' + f[0] + '" aria-pressed="' + (S.ia === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div>';
  if (!S.d.ia) return o + '<div class="vacio"><h2>La IA todavía no está conectada</h2><p>' + (dir() ? 'Necesitas una clave gratuita de Google. La guía de instalación explica cómo sacarla.' : 'Pídele a la directora que la conecte en Ajustes.') + '</p>' + (dir() ? '<button class="btn" data-a="ajustes">Conectar la IA</button>' : '') + '</div>';
  var nota = '<p class="ayuda">La IA puede equivocarse: revisa las citas en tu Biblia. No escribas nombres ni datos de los niños.</p>';
  if (S.ia === 'chat') return o + '<section class="charla" id="charla">' + (S.chat.length ? S.chat.map(function (m) { return '<div class="msj' + (m.r === 'user' ? ' mio">' + h(m.t) : '">' + md(m.t)) + '</div>'; }).join('') : '<div class="msj">Pregúntame sobre una historia bíblica, cómo mantener la atención de los niños o cómo explicar un tema difícil.</div>') + '</section><form id="fChat" class="pila"><label>Tu pregunta<textarea id="cTxt" name="t" required maxlength="2000" style="min-height:80px"></textarea></label><p class="err" role="alert"></p><button class="btn">Preguntar</button>' + nota + '</form>';
  o += '<form id="fIA" class="caja"><label>Tema o pasaje<input id="iTema" name="tema" required maxlength="300" placeholder="Ej.: El buen samaritano, Lucas 10"></label><div class="dos"><label>Grupo<select id="iEd" name="edades">' + EDADES() + '</select></label>' + (S.ia === 'planeacion' ? '<label>Minutos<input id="iMin" name="minutos" type="number" inputmode="numeric" min="15" max="180" value="60"></label>' : '') + '</div><p class="err" role="alert"></p><button class="btn">' + (S.ia === 'planeacion' ? 'Hacer planeación' : 'Dame ideas') + '</button>' + nota + '</form>';
  var r = S.resIA; if (r && r.tipo === S.ia) o += '<section class="pila">' + (r.titulo ? '<div class="junto"><h2>' + h(r.titulo) + '</h2><p class="gris">' + h(r.pasaje) + '</p></div>' : '') + md(r.contenido) + '<div class="fila"><button class="btn sol" data-a="usarIA">Guardar como planeación</button></div></section>';
  return o;
};

/* ---------- hojas ---------- */
function abre(t, cuerpo) { hoja.innerHTML = '<div class="cab"><h2 tabindex="-1">' + h(t) + '</h2><button class="cerrar" data-a="cierra" aria-label="Cerrar">×</button></div><div class="cont">' + cuerpo + '</div>'; if (!hoja.open) hoja.showModal(); hoja.appendChild(AV); hoja.scrollTop = 0; $('h2', hoja).focus({ preventScroll: true }); }
function forma(f) { return Object.fromEntries(new FormData(f)); }
function envia(sel, f) { var x = $(sel, hoja); x.onsubmit = function (e) { e.preventDefault(); f(x, e.submitter || $('.btn', x)); }; }
function opGrupos(sel, soloMios) { return S.d.grupos.filter(function (g) { return !soloMios || S.d.misGrupos.indexOf(g.id) >= 0; }).map(function (g) { return '<option value="' + h(g.id) + '"' + (g.id === sel ? ' selected' : '') + '>' + h(g.nombre) + '</option>'; }).join(''); }
async function guardaYcierra(btn, accion, datos, ok) { return hacer(btn, async function () { var r = await api(accion, datos); await cargar(); pinta(); if (hoja.open) hoja.close(); return r; }, ok); }
var ERR = '<p class="err" role="alert"></p>';

function hClase(id) {
  var c = de('clases', id), g = gru(c.grupoId), p = planDe(c), mia = c.maestroId === S.d.yo.id, as = de('asistencia', c.id), pres = as ? Object.keys(as.datos).filter(function (k) { return as.datos[k].a; }).length : 0;
  abre(g.nombre, '<div class="junto"><p class="dia" style="padding:0">' + h(larga(c.fecha)) + ', ' + hh(c.hora) + '</p><p class="gris">' + h(mae(c.maestroId)) + (g.edades ? ', niños de ' + h(g.edades) : '') + '</p></div><div class="fila">' + chipClase(c) + (dir() || mia ? chipPlan(p) : '') + (as ? '<span class="chip">' + pres + ' de ' + Object.keys(as.datos).length + ' presentes</span>' : '') + '</div>' +
    (c.tema ? '<p><b>Tema:</b> ' + h(c.tema) + '</p>' : '') + (c.notas ? '<p style="white-space:pre-wrap">' + h(c.notas) + '</p>' : '') + ERR + '<div class="pila">' +
    (puedoLista(c) ? '<button class="btn" data-a="lista" data-id="' + h(id) + '">' + (as ? 'Corregir lista' : 'Pasar lista') + '</button>' : '') +
    (p ? '<button class="btn ' + (puedoLista(c) ? 'claro' : '') + '" data-a="plan" data-id="' + h(p.id) + '">Ver planeación</button>' : mia && c.estado !== 'cancelada' ? '<button class="btn sol" data-a="editaPlan" data-clase="' + h(id) + '">Hacer planeación</button>' : '') +
    (dir() || mia ? '<button class="btn claro" data-a="editaClase" data-id="' + h(id) + '">' + (dir() ? 'Editar clase' : 'Escribir tema y notas') + '</button>' : '') + '</div>');
}
function hEditaClase(id) {
  var c = id ? de('clases', id) : { fecha: S.dia || hoy(), hora: '10:00', estado: 'programada', tema: '', notas: '' }, d = dir();
  abre(id ? 'Editar clase' : 'Nueva clase', '<form id="f" class="pila">' + (d ? '<div class="dos"><label>Fecha<input id="cF" type="date" name="fecha" value="' + h(c.fecha) + '" required></label><label>Hora<input id="cH" type="time" name="hora" value="' + h(c.hora) + '" required></label></div><div class="dos"><label>Grupo<select id="cG" name="grupoId">' + opGrupos(c.grupoId) + '</select></label><label>Maestro<select id="cM" name="maestroId"><option value="">Sin maestro</option>' + S.d.usuarios.filter(function (u) { return u.activo || u.id === c.maestroId; }).map(function (u) { return '<option value="' + h(u.id) + '"' + (u.id === c.maestroId ? ' selected' : '') + '>' + h(u.nombre) + '</option>'; }).join('') + '</select></label></div>' : '') +
    '<label>Tema<input id="cT" name="tema" maxlength="120" value="' + h(c.tema) + '"></label><label>Notas<textarea id="cN" name="notas" maxlength="1000">' + h(c.notas) + '</textarea></label>' +
    (d && id ? '<label>Estado<select id="cE" name="estado">' + [['programada', 'Programada'], ['impartida', 'Impartida'], ['cancelada', 'Cancelada']].map(function (e) { return '<option value="' + e[0] + '"' + (e[0] === c.estado ? ' selected' : '') + '>' + e[1] + '</option>'; }).join('') + '</select></label>' : '') + ERR + '<button class="btn">Guardar</button>' + (d && id ? '<button type="button" class="btn rojo" data-a="borra" data-que="Clase" data-id="' + h(id) + '">Borrar clase</button>' : '') + '</form>');
  envia('#f', function (f, b) { var x = forma(f); x.id = id; guardaYcierra(b, 'guardarClase', x, 'Clase guardada'); });
}
function hLista(id) {
  var c = de('clases', id), as = de('asistencia', id), l = S.d.ninos.filter(function (n) { return n.grupoId === c.grupoId; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }), x = {};
  l.forEach(function (n) { x[n.id] = Object.assign({ a: 0, v: 0, p: 0 }, as && as.datos[n.id]); });
  if (!l.length) return abre('Pasar lista', '<p>Este grupo no tiene niños registrados.</p><button class="btn" data-a="nino" data-g="' + h(c.grupoId) + '">Agregar niño</button>');
  function tr(n) { var d = x[n.id]; return '<div class="nino"><b>' + h(n.nombre) + '</b><div class="tres">' + [['a', 'Vino'], ['v', 'Versículo'], ['p', 'Participó']].map(function (k) { return '<button type="button" data-n="' + h(n.id) + '" data-k="' + k[0] + '" aria-pressed="' + !!d[k[0]] + '"' + (k[0] !== 'a' && !d.a ? ' disabled' : '') + '>' + k[1] + '</button>'; }).join('') + '</div></div>'; }
  abre('Lista de ' + gru(c.grupoId).nombre, '<p class="gris">Marca quién vino. "Versículo" es si lo dijo de memoria.</p><button type="button" class="btn claro chico" id="todos">Marcar que todos vinieron</button><div id="nn">' + l.map(tr).join('') + '</div>' + ERR + '<button class="btn" id="gl">Guardar lista</button>');
  var nn = $('#nn', hoja);
  nn.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var d = x[b.dataset.n]; d[b.dataset.k] = d[b.dataset.k] ? 0 : 1; if (!d.a) d.v = d.p = 0; [].forEach.call(b.parentNode.children, function (q) { q.setAttribute('aria-pressed', !!d[q.dataset.k]); q.disabled = q.dataset.k !== 'a' && !d.a; }); };
  $('#todos', hoja).onclick = function () { l.forEach(function (n) { x[n.id].a = 1; }); nn.innerHTML = l.map(tr).join(''); };
  $('#gl', hoja).onclick = function (e) { guardaYcierra(e.target, 'pasarLista', { claseId: id, datos: x }, 'Lista guardada'); };
}
function hRol() {
  var us = S.d.usuarios.filter(function (u) { return u.activo; }), ult = S.d.clases.map(function (c) { return c.fecha; }).sort().pop(), ini = ult && ult >= hoy() ? mas(ult, 1) : hoy();
  abre('Generar rol de maestros', '<form id="f" class="pila"><p class="gris">La app reparte las clases por turnos entre los maestros que elijas y evita que alguien quede en dos grupos el mismo día.</p><div class="dos"><label>Desde<input id="rD" type="date" name="desde" value="' + ini + '" required></label><label>Hasta<input id="rH" type="date" name="hasta" value="' + mas(ini, 84) + '" required></label></div><div class="dos"><label>Día<select id="rDia" name="dia">' + ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map(function (d, i) { return '<option value="' + i + '">' + d + '</option>'; }).join('') + '</select></label><label>Hora<input id="rHr" type="time" name="hora" value="10:00" required></label></div>' +
    S.d.grupos.map(function (g) { return '<fieldset><legend>' + h(g.nombre) + ' <span class="gris peq">' + h(g.edades) + '</span></legend>' + us.map(function (u) { return '<label class="ck"><input type="checkbox" name="g' + h(g.id) + '" value="' + h(u.id) + '"' + (u.grupos.indexOf(g.id) >= 0 ? ' checked' : '') + '>' + h(u.nombre) + '</label>'; }).join('') + '</fieldset>'; }).join('') + ERR + '<button class="btn">Generar rol</button><p class="ayuda">No cambia las clases que ya existen. Después puedes editar cualquier día.</p></form>');
  envia('#f', async function (f, b) {
    var x = forma(f), fd = new FormData(f); x.turnos = S.d.grupos.map(function (g) { return { grupoId: g.id, maestros: fd.getAll('g' + g.id) }; });
    var r = await guardaYcierra(b, 'generarRol', x); if (!r) return;
    S.vista = 'clases'; S.dia = null; S.mes = x.desde.slice(0, 7); pinta(); avisa('Se crearon ' + r.creadas + ' clases' + (r.sinMaestro ? '; ' + r.sinMaestro + ' quedaron sin maestro' : '') + (r.saltadas ? '; ' + r.saltadas + ' ya existían' : ''));
  });
}
function hPlan(id) {
  var p = de('planes', id), c = p.claseId && de('clases', p.claseId), mio = p.maestroId === S.d.yo.id;
  abre(p.titulo, '<div class="fila">' + chipPlan(p) + '<span class="chip">' + TIPO[p.tipo] + '</span></div><p class="gris">' + h(mae(p.maestroId)) + ', ' + h(gru(p.grupoId).nombre) + (c ? ', ' + h(larga(c.fecha)) : '') + '</p>' +
    (p.comentario ? '<div class="caja ojo"><b>Comentario de la directora</b><p style="white-space:pre-wrap">' + h(p.comentario) + '</p></div>' : '') + (p.pasaje ? '<p><b>Pasaje:</b> ' + h(p.pasaje) + '</p>' : '') + (p.contenido ? md(p.contenido) : '') +
    p.archivos.map(function (a) { return '<div class="arch"><span class="crece">' + h(a.nombre) + '</span><button class="btn claro chico" data-a="abreArch" data-p="' + h(id) + '" data-id="' + h(a.id) + '">Abrir</button></div>'; }).join('') + '<div id="verArch"></div>' +
    (dir() && !mio && p.estado !== 'revisada' ? '<form id="rev" class="caja"><label>Comentario para el maestro<textarea id="rC" name="c" maxlength="1000" style="min-height:80px"></textarea></label>' + ERR + '<div class="fila"><button class="btn crece" value="1">Aprobar</button><button class="btn claro crece" value="0">Pedir cambios</button></div></form>' : ERR) +
    (mio && p.estado !== 'revisada' ? '<button class="btn" data-a="editaPlan" data-id="' + h(id) + '">Editar</button>' : '') + (mio && dir() && p.estado === 'entregada' ? '<button class="btn claro" data-a="apruebo" data-id="' + h(id) + '">Marcar como aprobada</button>' : '') + (dir() || (mio && p.estado !== 'revisada') ? '<button class="liga" style="color:#a82a16" data-a="borra" data-que="Plan" data-id="' + h(id) + '">Borrar</button>' : ''));
  if ($('#rev', hoja)) envia('#rev', function (f, b) { var ap = b.value === '1'; guardaYcierra(b, 'revisarPlan', { id: id, aprobar: ap, comentario: f.c.value }, ap ? 'Planeación aprobada' : 'Se pidieron los cambios'); });
}
function hEditaPlan(id, pre) {
  pre = pre || {}; var p = id ? de('planes', id) : Object.assign({ tipo: 'planeacion', titulo: '', pasaje: '', contenido: '', archivos: [], claseId: '' }, pre), arch = p.archivos.slice();
  var cs = S.d.clases.filter(function (c) { return c.id === p.claseId || (c.maestroId === S.d.yo.id && c.estado !== 'cancelada' && c.fecha >= mas(hoy(), -30) && !planDe(c)); }).sort(porFecha);
  if (!p.titulo && p.claseId) p.titulo = de('clases', p.claseId).tema;
  abre(id ? 'Editar' : 'Nueva planeación o proyecto', '<form id="f" class="pila"><div class="dos"><label>Tipo<select id="pT" name="tipo">' + Object.keys(TIPO).map(function (k) { return '<option value="' + k + '"' + (k === p.tipo ? ' selected' : '') + '>' + TIPO[k] + '</option>'; }).join('') + '</select></label><label>Para la clase<select id="pC" name="claseId"><option value="">Ninguna en especial</option>' + cs.map(function (c) { return '<option value="' + h(c.id) + '"' + (c.id === p.claseId ? ' selected' : '') + '>' + h(corta(c.fecha) + ', ' + gru(c.grupoId).nombre) + '</option>'; }).join('') + '</select></label></div><label id="pGL">Grupo<select id="pG" name="grupoId">' + opGrupos(p.grupoId) + '</select></label>' +
    '<label>Título<input id="pTi" name="titulo" required maxlength="120" value="' + h(p.titulo) + '"></label><label>Pasaje bíblico<input id="pP" name="pasaje" maxlength="120" value="' + h(p.pasaje) + '" placeholder="Ej.: Lucas 10:25-37"></label>' +
    (S.d.ia ? '<div class="caja"><b>¿Te ayudo a escribirla?</b><p class="ayuda">Uso el título y el pasaje de arriba para llenar el contenido. Después lo corriges.</p><button type="button" class="btn sol" id="pIA">Escribir con IA</button></div>' : '') +
    '<label>Contenido<textarea id="pCo" name="contenido" maxlength="40000" style="min-height:220px">' + h(p.contenido) + '</textarea></label><label>Archivos <small>PDF, Word, PowerPoint, Excel, fotos o MP3. Máximo 10 MB cada uno.</small><input id="pA" type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.webp,.gif,.txt,.mp3"></label><div id="aa" class="pila"></div>' + ERR + '<button class="btn" value="1">Entregar a la directora</button><button class="btn claro" value="0" formnovalidate>Guardar borrador</button></form>');
  var f = $('#f', hoja), aa = $('#aa', hoja), ver = function () { $('#pGL', hoja).hidden = !!f.claseId.value; }; ver(); f.claseId.onchange = ver;
  if (id && p.estado !== 'borrador') $('[value="0"]', f).remove();
  function pa() { aa.innerHTML = arch.map(function (a, i) { return '<div class="arch"><span class="crece">' + h(a.nombre) + '</span><button type="button" class="btn claro chico" data-i="' + i + '">Quitar</button></div>'; }).join(''); } pa();
  aa.onclick = function (e) { var i = e.target.dataset.i; if (i) { arch.splice(i, 1); pa(); } };
  $('#pA', hoja).onchange = async function (e) {
    var inp = e.target, fs = [].slice.call(inp.files), er = $('.err', f), bs = f.querySelectorAll('.btn'); er.textContent = ''; inp.disabled = true; bs.forEach(function (b) { b.disabled = true; });
    for (var i = 0; i < fs.length; i++) { try { avisa('Subiendo ' + fs[i].name + '…'); var z = await achica(fs[i]); if (z.blob.size > 10485760) throw new Error(fs[i].name + ' pesa más de 10 MB.'); arch.push(await api('subir', { nombre: z.nombre, base64: await b64(z.blob) })); pa(); avisa('Archivo listo'); } catch (x) { er.textContent = x.message; } }
    inp.disabled = false; inp.value = ''; bs.forEach(function (b) { b.disabled = false; });
  };
  if ($('#pIA', hoja)) $('#pIA', hoja).onclick = async function (e) {
    var t = (f.titulo.value + ' ' + f.pasaje.value).trim(); if (!t) { f.titulo.focus(); $('.err', f).textContent = 'Primero escribe el título o el pasaje.'; return; }
    if (f.contenido.value.trim() && !await preguntar('¿Reemplazar lo que ya escribiste?', 'Reemplazar')) return;
    var b = $('#pIA', hoja), cl = f.claseId.value && de('clases', f.claseId.value); $('.err', f).textContent = '';
    await hacer(b, async function () { var r = await api('ia', { tipo: 'planeacion', tema: t, edades: gru(cl ? cl.grupoId : f.grupoId.value).edades }); f.contenido.value = r.contenido; if (!f.titulo.value) f.titulo.value = r.titulo; if (!f.pasaje.value) f.pasaje.value = r.pasaje; }, 'Revísala antes de entregar');
  };
  envia('#f', function (f, b) { var x = forma(f); x.id = id; x.archivos = arch; x.entregar = b.value === '1'; guardaYcierra(b, 'guardarPlan', x, x.entregar ? 'Planeación entregada' : 'Borrador guardado'); });
}
function b64(bl) { return new Promise(function (k, m) { var r = new FileReader(); r.onload = function () { k(r.result.split(',')[1] || ''); }; r.onerror = function () { m(new Error('No se pudo leer el archivo.')); }; r.readAsDataURL(bl); }); }
/* reduce las fotos grandes del celular antes de subirlas */
async function achica(f) {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size < 600000) return { nombre: f.name, blob: f };
  try { var im = await createImageBitmap(f), e = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * e; c.height = im.height * e; var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); var b = await new Promise(function (k) { c.toBlob(k, 'image/jpeg', .82); }); return b && b.size < f.size ? { nombre: f.name.replace(/\.[^.]+$/, '') + '.jpg', blob: b } : { nombre: f.name, blob: f }; }
  catch (e) { return { nombre: f.name, blob: f }; }
}
async function abreArch(b) {
  var a = await hacer(b, function () { return api('archivo', { planId: b.dataset.p, id: b.dataset.id }); }); if (!a) return;
  var bin = atob(a.base64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  var bl = new Blob([u8], { type: a.mime }), url = URL.createObjectURL(bl), z = $('#verArch', hoja), file = null; if (!z) return;
  try { file = new File([bl], a.nombre, { type: a.mime }); if (!navigator.canShare || !navigator.canShare({ files: [file] })) file = null; } catch (e) { file = null; }
  z.innerHTML = '<div class="caja">' + (/^image/.test(a.mime) ? '<img alt="" style="max-width:100%;border-radius:12px" src="' + url + '">' : '<b>' + h(a.nombre) + '</b>') + (DEMO ? '<p class="ayuda">En el demo no se guardan archivos en tu equipo.</p>' : '<div class="fila"><a class="btn" style="text-decoration:none" download="' + h(a.nombre) + '" href="' + url + '">Guardar en mi equipo</a>' + (file ? '<button class="btn claro" id="comp">Abrir con otra app</button>' : '') + '</div>') + '</div>';
  if (file && $('#comp', z)) $('#comp', z).onclick = function () { navigator.share({ files: [file] }).catch(function () {}); }; z.scrollIntoView({ block: 'nearest' });
}
function hVerNino(id) {
  var n = de('ninos', id), v = avance(n), g = gru(n.grupoId), ns = S.d.notas.filter(function (x) { return x.ninoId === id; }).sort(function (a, b) { return b.fecha.localeCompare(a.fecha); });
  abre(n.nombre, '<p class="gris">' + h(g.nombre) + (g.edades ? ', ' + h(g.edades) : '') + '</p>' + (n.tutor || n.telefono ? '<p><b>Tutor:</b> ' + h(n.tutor) + (n.telefono ? ' <a href="tel:' + h(n.telefono.replace(/[^\d+]/g, '')) + '">' + h(n.telefono) + '</a>' : '') + '</p>' : '') +
    '<div class="cifras" style="grid-template-columns:repeat(3,1fr)">' + [['#c6efd6', v.n ? v.pct + '%' : '—', 'asistencia'], ['#ffdf85', v.v, 'versículos'], ['#c4e6fb', v.p, 'veces participó']].map(function (c) { return '<div class="cifra" style="min-height:0;padding:12px;background:' + c[0] + '"><b style="font-size:28px">' + c[1] + '</b><span style="font-size:14px">' + c[2] + '</span></div>'; }).join('') + '</div>' +
    (v.n ? '<div class="junto"><b>Últimas clases</b><div class="ptos" role="img" aria-label="Vino a ' + v.a + ' de ' + v.n + '">' + v.l.slice(-10).map(function (x) { return '<i class="' + (x.a ? 'si' : 'no') + '"></i>'; }).join('') + '</div><span class="peq gris">Verde: vino. Rosa: faltó.</span></div>' : '') +
    '<form id="fn" class="pila"><label>Agregar observación<textarea id="nT" name="texto" maxlength="600" required style="min-height:80px" placeholder="Ej.: Ya ora en voz alta frente al grupo"></textarea></label>' + ERR + '<button class="btn">Guardar observación</button></form>' +
    ns.map(function (x) { return '<div class="caja"><p style="white-space:pre-wrap">' + h(x.texto) + '</p><div class="fila entre"><span class="peq gris">' + h(mae(x.maestroId)) + ', ' + h(corta(x.fecha)) + '</span>' + (dir() || x.maestroId === S.d.yo.id ? '<button class="liga" data-a="borra" data-que="Nota" data-id="' + h(x.id) + '">Borrar</button>' : '') + '</div></div>'; }).join('') + '<button class="btn claro" data-a="nino" data-id="' + h(id) + '">Editar datos</button>');
  envia('#fn', async function (f, b) { if (await hacer(b, async function () { await api('guardarNota', { ninoId: id, fecha: hoy(), texto: f.texto.value }); await cargar(); }, 'Observación guardada')) hVerNino(id); });
}
function hNino(id, g) {
  var n = id ? de('ninos', id) : { nombre: '', grupoId: g || S.fGrupo, tutor: '', telefono: '' };
  abre(id ? 'Editar niño' : 'Agregar niño', '<form id="f" class="pila"><label>Nombre completo<input id="nN" name="nombre" required maxlength="80" value="' + h(n.nombre) + '"></label><label>Grupo<select id="nG" name="grupoId">' + opGrupos(n.grupoId, true) + '</select></label><div class="dos"><label>Papá, mamá o tutor<input id="nTu" name="tutor" maxlength="80" value="' + h(n.tutor) + '"></label><label>Teléfono<input id="nTe" name="telefono" type="tel" maxlength="20" value="' + h(n.telefono) + '"></label></div>' + ERR + '<button class="btn" value="1">Guardar</button>' + (id ? (dir() ? '<button type="button" class="btn rojo" data-a="borra" data-que="Nino" data-id="' + h(id) + '">Borrar niño</button>' : '') : '<button class="btn claro" value="2">Guardar y agregar otro</button>') + '</form>');
  envia('#f', async function (f, b) { var x = forma(f), otro = b.value === '2'; x.id = id; if (await guardaYcierra(b, 'guardarNino', x, 'Guardado') && otro) hNino('', x.grupoId); });
}
function hMenu() {
  var y = S.d.yo;
  abre(y.nombre, '<p class="gris">' + (dir() ? 'Directora' : 'Maestro') + '</p><div class="lista">' + (dir() ? [['maestros', 'Maestros', 'Cuentas, grupos y PIN'], ['grupos', 'Grupos', 'Nombres y edades'], ['ajustes', 'Ajustes', 'Nombre de la escuela y clave de IA']] : []).concat([['miPin', 'Cambiar mi PIN', ''], ['salir', 'Salir', '']]).map(function (m) { return '<button class="item" data-a="' + m[0] + '"><span class="crece"><b>' + m[1] + '</b>' + (m[2] ? '<span class="peq gris">' + m[2] + '</span>' : '') + '</span></button>'; }).join('') + '</div>');
}
function hMaestros() { abre('Maestros', '<button class="btn" data-a="maestro">Agregar maestro</button><div class="lista">' + S.d.usuarios.map(function (u) { return '<button class="item" data-a="maestro" data-id="' + h(u.id) + '"><span class="crece"><b>' + h(u.nombre) + '</b><span class="peq gris">' + (u.rol === 'directora' ? 'Directora' : u.grupos.length ? u.grupos.map(function (g) { return h(gru(g).nombre); }).join(', ') : 'Sin grupo fijo') + ', usuario: ' + h(u.usuario) + '</span></span>' + (u.activo ? '' : '<span class="chip nada">Sin acceso</span>') + '</button>'; }).join('') + '</div>'); }
function hMaestro(id) {
  var u = id ? de('usuarios', id) : { nombre: '', usuario: '', grupos: [], rol: 'maestro', activo: true }, yo = id === S.d.yo.id;
  abre(id ? 'Editar cuenta' : 'Agregar maestro', '<form id="f" class="pila"><label>Nombre completo<input id="mN" name="nombre" required maxlength="80" value="' + h(u.nombre) + '"></label><div class="dos"><label>Usuario<input id="mU" name="usuario" required maxlength="40" autocapitalize="none" autocomplete="off" value="' + h(u.usuario) + '"></label><label>' + (id ? 'PIN nuevo <small>Déjalo vacío para no cambiarlo</small>' : 'PIN de 6 números') + '<input id="mP" name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="off"' + (id ? '' : ' required') + '></label></div><fieldset><legend>Grupos que atiende</legend>' + S.d.grupos.map(function (g) { return '<label class="ck"><input type="checkbox" name="gg" value="' + h(g.id) + '"' + (u.grupos.indexOf(g.id) >= 0 ? ' checked' : '') + '>' + h(g.nombre) + '</label>'; }).join('') + '</fieldset>' +
    (yo ? '' : '<label class="ck"><input type="checkbox" name="esDir"' + (u.rol === 'directora' ? ' checked' : '') + '>Tiene permisos de directora</label>' + (id ? '<label class="ck"><input type="checkbox" name="act"' + (u.activo ? ' checked' : '') + '>Puede entrar a la app</label>' : '')) + ERR + '<button class="btn">Guardar</button></form>');
  envia('#f', async function (f, b) { var x = { id: id, nombre: f.nombre.value, usuario: f.usuario.value, pin: f.pin.value, grupos: new FormData(f).getAll('gg'), rol: f.esDir && f.esDir.checked ? 'directora' : 'maestro', activo: f.act ? f.act.checked : true }; if (await hacer(b, async function () { var r = await api('guardarMaestro', x); if (yo && x.pin) { var e = await api('entrar', { usuario: x.usuario, pin: x.pin }); tk.poner(e.token); } await cargar(); pinta(); return r; }, 'Cuenta guardada')) hMaestros(); });
}
function hGrupos() { abre('Grupos', '<button class="btn" data-a="grupo">Agregar grupo</button><div class="lista">' + S.d.grupos.map(function (g) { return '<button class="item" data-a="grupo" data-id="' + h(g.id) + '">' + pto(g) + '<span class="crece"><b>' + h(g.nombre) + '</b><span class="peq gris">' + h(g.edades) + '</span></span></button>'; }).join('') + '</div>'); }
function hGrupo(id) {
  var g = id ? de('grupos', id) : { nombre: '', edades: '', color: S.d.grupos.length % 6 };
  abre(id ? 'Editar grupo' : 'Agregar grupo', '<form id="f" class="pila"><label>Nombre<input id="gN" name="nombre" required maxlength="40" value="' + h(g.nombre) + '"></label><label>Edades<input id="gE" name="edades" maxlength="40" value="' + h(g.edades) + '" placeholder="Ej.: 4 a 6 años"></label><label>Color<select id="gC" name="color">' + ['Amarillo', 'Azul', 'Coral', 'Verde', 'Morado', 'Rosa'].map(function (c, i) { return '<option value="' + i + '"' + (+g.color === i ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' + ERR + '<button class="btn">Guardar</button>' + (id ? '<button type="button" class="btn rojo" data-a="borra" data-que="Grupo" data-id="' + h(id) + '">Borrar grupo</button>' : '') + '</form>');
  envia('#f', async function (f, b) { var x = forma(f); x.id = id; if (await hacer(b, async function () { await api('guardarGrupo', x); await cargar(); pinta(); }, 'Grupo guardado')) hGrupos(); });
}
function hAjustes() {
  abre('Ajustes', '<form id="f1" class="pila"><label>Nombre de la escuela<input id="aE" name="escuela" required maxlength="60" value="' + h(S.d.escuela) + '"></label>' + ERR + '<button class="btn">Guardar nombre</button></form><form id="f2" class="caja"><h3>Clave de la IA</h3><p>' + (DEMO ? 'En el demo la IA responde con ejemplos.' : S.d.ia ? 'La IA está conectada. Pega otra clave solo si quieres cambiarla.' : 'Pega aquí la clave gratuita que sacaste en Google AI Studio.') + '</p><label>Clave<input id="aC" name="clave" type="password" autocomplete="off" required></label>' + ERR + '<button class="btn"' + (DEMO ? ' hidden' : '') + '>Probar y guardar</button><p class="ayuda">Se guarda en la cuenta de Google de la escuela. Los maestros no la ven.</p></form>');
  envia('#f1', function (f, b) { guardaYcierra(b, 'ajustes', { escuela: f.escuela.value }, 'Nombre guardado'); });
  envia('#f2', function (f, b) { guardaYcierra(b, 'ajustes', { clave: f.clave.value }, 'La IA quedó conectada'); });
}
function hPin() {
  abre('Cambiar mi PIN', '<form id="f" class="pila"><label>PIN actual<input id="p0" name="actual" type="password" inputmode="numeric" maxlength="6" required autocomplete="current-password"></label><label>PIN nuevo de 6 números<input id="p1" name="pin" type="password" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="new-password"></label>' + ERR + '<button class="btn">Cambiar PIN</button></form>');
  envia('#f', function (f, b) { hacer(b, async function () { var r = await api('cambiarPin', forma(f)); tk.poner(r.token); hoja.close(); }, 'Tu PIN cambió'); });
}

/* ---------- acciones ---------- */
var BORRA = { Clase: '¿Borrar esta clase?', Plan: '¿Borrar esta planeación y sus archivos?', Nota: '¿Borrar esta observación?', Nino: '¿Borrar a este niño y todo su historial?', Grupo: '¿Borrar este grupo?' };
var ACC = {
  ir: function (b) { S.vista = b.dataset.v; S.dia = null; if (S.vista === 'planes') S.fPlan = 'todos'; pinta(); }, mes: function (b) { S.mes = moverMes(S.mes, +b.dataset.n); S.dia = null; pinta(); }, dia: function (b) { S.dia = b.dataset.f && S.dia !== b.dataset.f ? b.dataset.f : null; pinta(); },
  fPlan: function (b) { S.fPlan = b.dataset.f; pinta(); }, porRevisar: function () { S.vista = 'planes'; S.fPlan = 'entregada'; pinta(); }, fGrupo: function (b) { S.fGrupo = b.dataset.f; pinta(); }, fIA: function (b) { S.ia = b.dataset.f; pinta(); },
  cierra: function () { hoja.close(); }, menu: hMenu, clase: function (b) { hClase(b.dataset.id); }, editaClase: function (b) { hEditaClase(b.dataset.id); }, lista: function (b) { hLista(b.dataset.id); }, rol: hRol, plan: function (b) { hPlan(b.dataset.id); },
  editaPlan: function (b) { hEditaPlan(b.dataset.id, b.dataset.clase ? { claseId: b.dataset.clase } : null); }, abreArch: abreArch, verNino: function (b) { hVerNino(b.dataset.id); }, nino: function (b) { hNino(b.dataset.id, b.dataset.g); },
  maestros: hMaestros, maestro: function (b) { hMaestro(b.dataset.id); }, grupos: hGrupos, grupo: function (b) { hGrupo(b.dataset.id); }, ajustes: hAjustes, miPin: hPin,
  apruebo: function (b) { guardaYcierra(b, 'revisarPlan', { id: b.dataset.id, aprobar: true }, 'Planeación aprobada'); },
  borra: async function (b) { if (await preguntar(BORRA[b.dataset.que], 'Borrar')) guardaYcierra(b, 'borrar' + b.dataset.que, { id: b.dataset.id }, 'Se borró'); },
  salir: function () { tk.poner(null); S.d = null; S.chat = []; S.resIA = S.resumen = S.mes = S.dia = null; hoja.close(); entrada(); },
  cambiaDemo: async function (b) { S.token = window.IDS_DEMO.token(dir() ? 'maestro' : 'directora'); S.chat = []; S.resIA = S.mes = S.dia = null; await hacer(b, cargar); S.vista = 'inicio'; pinta(); },
  usarIA: function () { var r = S.resIA; hEditaPlan('', { titulo: r.titulo || r.tema, pasaje: r.pasaje || '', contenido: r.contenido, tipo: r.tipo === 'actividades' ? 'material' : 'planeacion' }); },
  otroVerso: function () { S.otro = (S.otro || 0) + 1; pinta(); },
  copiaVerso: function () {
    var v = versoDe(mas(hoy(), S.otro || 0)), t = '"' + v[1] + '"\n' + v[0] + ' (Reina-Valera Antigua)';
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { avisa('Versículo copiado. Pégalo en WhatsApp.'); }, function () { abre('Versículo para copiar', '<textarea id="cp" readonly>' + h(t) + '</textarea>'); $('#cp').select(); });
  },
  copiaRol: function () {
    var t = '*Rol de ' + mesNom(S.mes) + '*\n', u = '';
    S.d.clases.filter(function (c) { return c.fecha.slice(0, 7) === S.mes && c.estado !== 'cancelada'; }).sort(porFecha).forEach(function (c) { if (c.fecha !== u) { u = c.fecha; t += '\n*' + larga(u) + '*\n'; } t += gru(c.grupoId).nombre + ' (' + hh(c.hora) + '): ' + mae(c.maestroId) + '\n'; });
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { avisa('Rol copiado. Pégalo en WhatsApp.'); }, function () { abre('Rol para copiar', '<textarea id="cp" readonly style="min-height:300px">' + h(t) + '</textarea>'); $('#cp').select(); });
  },
  resumen: async function (b) {
    var m = delMes(S.mes), mm = {}, l = ['Mes: ' + mesNom(S.mes), 'Clases con planeación: ' + m.plan + ' de ' + m.clases, 'Clases impartidas a la fecha: ' + m.imp + ' de ' + m.pasadas, 'Asistencia: ' + (m.asis === null ? 'sin datos' : m.asis + '%')];
    m.maestros.forEach(function (x, i) { mm['M' + (i + 1)] = x.u.nombre; l.push('Maestro M' + (i + 1) + ': planeaciones ' + x.plan + ' de ' + x.n + ', impartidas ' + x.imp + ' de ' + x.pas); });
    S.d.ninos.forEach(function (n, i) { var v = avance(n); if (v.n >= 3) { mm['N' + (i + 1)] = n.nombre; l.push('Niño N' + (i + 1) + ' (' + gru(n.grupoId).nombre + '): asistió ' + v.a + ' de ' + v.n + ', versículos ' + v.v + ', participó ' + v.p); } });
    if (await hacer(b, async function () { var r = await api('ia', { tipo: 'resumen', datos: l.join('\n') }); S.resumen = { m: S.mes, t: r.texto.replace(/\b[MN]\d+\b/g, function (k) { return mm[k] || k; }) }; })) pinta();
  }
};
document.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b && ACC[b.dataset.a]) ACC[b.dataset.a](b); });
document.addEventListener('submit', function (e) {
  if (e.target.id === 'fIA') { e.preventDefault(); var f = forma(e.target), t = S.ia; f.tipo = t; hacer($('.btn', e.target), async function () { var r = await api('ia', f); S.resIA = { tipo: t, tema: f.tema, titulo: r.titulo, pasaje: r.pasaje, contenido: r.contenido || r.texto }; }).then(function (ok) { if (ok && S.vista === 'ia') { pinta(); $('#iTema') && ($('#iTema').value = f.tema); } }); }
  if (e.target.id === 'fChat') { e.preventDefault(); var x = e.target.t.value.trim(); if (!x) return; var ms = S.chat.concat([{ r: 'user', t: x }]); hacer($('.btn', e.target), async function () { var r = await api('ia', { tipo: 'chat', mensajes: ms }); S.chat = ms.concat([{ r: 'model', t: r.texto }]); }).then(function (ok) { if (ok && S.vista === 'ia') { pinta(); var u = $('#charla').lastChild; u && u.scrollIntoView({ block: 'center' }); } }); }
});
document.addEventListener('visibilitychange', function () { if (!document.hidden && S.d && !DEMO && !hoja.open && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) && Date.now() - (S.cuando || 0) > 120000) { S.cuando = Date.now(); cargar().then(function () { if (!hoja.open && S.vista !== 'ia') pinta(); }, function () {}); } });

/* ---------- arranque ---------- */
(async function () {
  $('#vid0').innerHTML = MARCA;
  if (DEMO) { S.token = window.IDS_DEMO.token('directora'); await cargar(); return pinta(); }
  if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(API)) { app.innerHTML = '<div class="carga" style="padding:24px;text-align:center"><div style="width:130px">' + MARCA + '</div><h2>Falta conectar la app</h2><p>Abre config.js y pega la dirección que te dio Google. Debe terminar en /exec.</p></div>'; return; }
  S.token = tk.leer();
  try { if (S.token) { await cargar(); S.cuando = Date.now(); return pinta(); } var e = await api('estado'); S.nueva = e.nueva; S.escuela = e.escuela; entrada(); }
  catch (x) { if (x.codigo === 'sesion') return; app.innerHTML = '<div class="carga" style="padding:24px;text-align:center"><div style="width:130px">' + MARCA + '</div><h2>No se pudo abrir</h2><p>' + h(x.message) + '</p><button class="btn" id="re">Intentar de nuevo</button></div>'; $('#re').onclick = function () { location.reload(); }; }
})();
if (!DEMO && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
})();
