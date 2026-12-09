// Genera las páginas de ejemplo (public/ejemplos/*.html) de cada prompt.
// Son negocios ficticios que siguen la estructura que pide cada prompt.
// Uso: node scripts/build-ejemplos.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'ejemplos');
mkdirSync(out, { recursive: true });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const S = {
  restaurantes: {
    nombre: 'Arepera La Ceiba',
    frase: 'Arepas y cachapas hechas al momento en Doral',
    apoyo: 'Cocina venezolana casera. Para comer aquí, para llevar o por WhatsApp.',
    ciudad: 'Doral, FL',
    tel: '(305) 555-0142',
    wa: '13055550142',
    waMsg: 'Hola, quiero hacer un pedido',
    accion: 'Pedir por WhatsApp',
    secundaria: 'Ver el menú',
    color: '#B91C1C', tinta: '#2A1410', fondo: '#FFF8F1', acento: '#F59E0B',
    fuente: "Georgia, 'Times New Roman', serif",
    horario: [['Lunes', 'Cerrado'], ['Martes', '11:00 a. m. – 9:00 p. m.'], ['Miércoles', '11:00 a. m. – 9:00 p. m.'], ['Jueves', '11:00 a. m. – 9:00 p. m.'], ['Viernes', '11:00 a. m. – 10:00 p. m.'], ['Sábado', '10:00 a. m. – 10:00 p. m.'], ['Domingo', '10:00 a. m. – 6:00 p. m.']],
    foto: 'Foto: arepa reina pepiada',
    serviciosTitulo: 'Menú',
    grupos: [
      ['Arepas', [['Reina pepiada', 'Pollo, aguacate y mayonesa', '$9'], ['Pabellón', 'Carne mechada, caraotas, plátano y queso', '$10'], ['Dominó', 'Caraotas negras y queso blanco', '$8']]],
      ['Cachapas', [['Cachapa con queso de mano', 'Maíz tierno y queso de mano', '$11'], ['Cachapa con cochino frito', 'Con queso de mano', '$14']]],
      ['Bebidas', [['Papelón con limón', 'Hecho en casa', '$4'], ['Chicha', 'Arroz, leche y canela', '$5']]],
    ],
    nota: 'Precios de ejemplo de un negocio ficticio. Pregunta por los alérgenos antes de pedir.',
    extra: { titulo: 'El food truck esta semana', filas: [['Jueves', 'Parque industrial NW 25 St, 11 a. m. – 3 p. m.'], ['Sábado', 'Mercado de fin de semana, 9 a. m. – 2 p. m.']] },
    faq: [['¿Hay que reservar?', 'No hace falta. Para grupos de más de 8, escríbenos por WhatsApp.'], ['¿Hacen delivery?', 'Sí, por WhatsApp dentro de Doral.'], ['¿Tienen opciones vegetarianas?', 'Sí: dominó, cachapa con queso y arepa de queso.']],
    galeria: ['Arepa reina pepiada', 'Cachapa con queso', 'Pabellón', 'Tequeños', 'El local por dentro', 'El food truck'],
  },
  contratistas: {
    nombre: 'Servicios Oriol',
    frase: 'Techos, aire y plomería en Hialeah',
    apoyo: 'Atendemos en español. Cotización con fotos por WhatsApp.',
    ciudad: 'Hialeah, FL',
    tel: '(305) 555-0187',
    wa: '13055550187',
    waMsg: 'Hola, necesito una cotización',
    accion: 'Llamar ahora',
    secundaria: 'Pedir cotización con fotos',
    color: '#1D4ED8', tinta: '#0B1B3A', fondo: '#F5F8FC', acento: '#FACC15',
    fuente: "'Helvetica Neue', Arial, sans-serif",
    horario: [['Lunes a viernes', '7:00 a. m. – 6:00 p. m.'], ['Sábado', '8:00 a. m. – 1:00 p. m.'], ['Emergencias', '6:00 p. m. – 10:00 p. m.']],
    foto: 'Foto: techo terminado',
    serviciosTitulo: 'Servicios',
    grupos: [
      ['Techos', [['Le ayudamos si…', 'gotea cuando llueve, se levantaron tejas o hay manchas en el techo', '']]],
      ['Aire acondicionado', [['Le ayudamos si…', 'enfría poco, bota agua, hace ruido o no prende', '']]],
      ['Plomería', [['Le ayudamos si…', 'se tapó un drenaje, hay una fuga o falla el calentador', '']]],
    ],
    nota: 'Licencia n.º EJEMPLO-0000 · Negocio ficticio de demostración.',
    extra: { titulo: 'Zonas que cubrimos', filas: [['Miami-Dade', 'Hialeah, Miami Lakes, Doral, Medley'], ['Broward', 'Miramar y Pembroke Pines']] },
    faq: [['¿Cuánto tardan en venir?', '[Plazo real de la empresa]'], ['¿Dan garantía?', '[Qué cubre y por cuánto tiempo]'], ['¿Atienden en español?', 'Sí, todo el proceso.']],
    galeria: ['Antes: techo con filtración', 'Después: techo reparado', 'Antes: equipo de aire', 'Después: equipo nuevo', 'Antes: tubería', 'Después: tubería cambiada'],
  },
  inmobiliarias: {
    nombre: 'Marisol Ortega · Casa Brisa Realty',
    ficticio: 'Marisol Ortega y Casa Brisa Realty son ficticios.',
    frase: 'Te ayudo a comprar tu primera casa en Broward',
    apoyo: 'Agente inmobiliaria. Atiendo en español e inglés, de la búsqueda al cierre.',
    ciudad: 'Fort Lauderdale, FL',
    tel: '(954) 555-0163',
    wa: '19545550163',
    waMsg: 'Hola, quiero hablar de comprar una casa',
    accion: 'Agendar una llamada',
    secundaria: 'Ver propiedades',
    color: '#0F766E', tinta: '#0B2522', fondo: '#F6FAF9', acento: '#E7B75F',
    fuente: "'Palatino Linotype', Palatino, Georgia, serif",
    horario: [['Lunes a viernes', '9:00 a. m. – 7:00 p. m.'], ['Sábado', '10:00 a. m. – 4:00 p. m.'], ['Domingo', 'Con cita']],
    foto: 'Foto: retrato de la agente',
    serviciosTitulo: 'Propiedades destacadas',
    propiedades: [['En venta', '[PRECIO]', 'Casa · 3 hab · 2 baños', 'Pembroke Pines'], ['En alquiler', '[PRECIO]/mes', 'Apartamento · 2 hab · 2 baños', 'Plantation'], ['Bajo contrato', '[PRECIO]', 'Townhouse · 3 hab · 2.5 baños', 'Sunrise']],
    nota: 'Negocio ficticio de demostración. La información se considera fiable pero no está garantizada.',
    extra: { titulo: 'Zonas que conozco', filas: [['Sunrise', '[Lo que sabes de la zona]'], ['Plantation', '[Lo que sabes de la zona]'], ['Pembroke Pines', '[Lo que sabes de la zona]']] },
    faq: [['¿Cuánto dinero necesito para comprar?', 'Depende del préstamo. Lo primero es hablar con un prestamista; te presento opciones.'], ['¿Atiendes en español todo el proceso?', 'Sí.'], ['¿Cuánto cuesta trabajar contigo si soy comprador?', '[Respuesta según tu acuerdo con el cliente]']],
    galeria: ['Fachada', 'Sala', 'Cocina', 'Patio', 'Habitación principal', 'Vista de la zona'],
  },
  barberias: {
    nombre: 'Barbería El Filo',
    frase: 'Fades limpios en Kendall',
    apoyo: 'Cortes, barba y cortes para niños. Reserva por WhatsApp.',
    ciudad: 'Kendall, FL',
    tel: '(786) 555-0119',
    wa: '17865550119',
    waMsg: 'Hola, quiero reservar un corte',
    accion: 'Reservar',
    secundaria: 'Ver precios',
    color: '#B45309', tinta: '#1C130B', fondo: '#FBF7F2', acento: '#111827',
    fuente: "'Trebuchet MS', 'Segoe UI', sans-serif",
    horario: [['Lunes', 'Cerrado'], ['Martes a viernes', '10:00 a. m. – 8:00 p. m.'], ['Sábado', '9:00 a. m. – 7:00 p. m.'], ['Domingo', '10:00 a. m. – 3:00 p. m.']],
    foto: 'Foto: corte destacado',
    serviciosTitulo: 'Servicios y precios',
    grupos: [
      ['Cortes', [['Corte clásico', '30 min', '$25'], ['Fade', '40 min', '$30'], ['Corte de niño (hasta 12 años)', '30 min', '$20']]],
      ['Barba', [['Arreglo de barba', '20 min', '$15'], ['Corte + barba', '60 min', '$40']]],
    ],
    nota: 'Precios de ejemplo de un negocio ficticio. Pueden variar según el largo del cabello.',
    extra: { titulo: 'Política de citas', filas: [['Cancelaciones', 'Avísanos con 2 horas de antelación'], ['Llegadas tarde', 'Más de 10 minutos: reprogramamos']] },
    faq: [['¿Atienden sin cita?', 'Sí, si hay hueco. Con cita no esperas.'], ['¿Cortan a niños?', 'Sí, de todas las edades.'], ['¿Qué formas de pago aceptan?', '[Formas de pago reales]']],
    galeria: ['Fade bajo', 'Clásico con raya', 'Barba perfilada', 'Corte de niño', 'Fade con diseño', 'El local'],
  },
};

const PROMPTS = [
  ['restaurantes', 'web-completa-restaurante', 'pagina-completa'],
  ['restaurantes', 'portada-restaurante', 'portada'],
  ['restaurantes', 'menu-restaurante-editable', 'servicios'],
  ['restaurantes', 'contacto-whatsapp-restaurante', 'contacto'],
  ['restaurantes', 'resenas-galeria-restaurante', 'confianza'],
  ['contratistas', 'web-completa-contratista', 'pagina-completa'],
  ['contratistas', 'portada-contratista-emergencias', 'portada'],
  ['contratistas', 'servicios-zonas-contratista', 'servicios'],
  ['contratistas', 'cotizacion-fotos-contratista', 'contacto'],
  ['contratistas', 'confianza-garantia-contratista', 'confianza'],
  ['inmobiliarias', 'web-completa-realtor', 'pagina-completa'],
  ['inmobiliarias', 'portada-realtor', 'portada'],
  ['inmobiliarias', 'propiedades-destacadas-realtor', 'servicios'],
  ['inmobiliarias', 'agendar-cita-realtor', 'contacto'],
  ['inmobiliarias', 'testimonios-zonas-realtor', 'confianza'],
  ['barberias', 'web-completa-barberia', 'pagina-completa'],
  ['barberias', 'portada-barberia', 'portada'],
  ['barberias', 'servicios-precios-barberia', 'servicios'],
  ['barberias', 'reservas-whatsapp-barberia', 'contacto'],
  ['barberias', 'galeria-resenas-barberia', 'confianza'],
];

function css(d) {
  return `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:${d.fuente};color:${d.tinta};background:${d.fondo};line-height:1.55;font-size:17px}
a{color:inherit}
.demo{background:${d.tinta};color:#fff;font:600 13px/1.4 system-ui,sans-serif;text-align:center;padding:8px 12px}
.wrap{max-width:1040px;margin:0 auto;padding:0 20px}
header.top{display:flex;justify-content:space-between;align-items:center;padding:16px 0;gap:12px}
.brand{font-weight:800;font-size:19px;letter-spacing:-.01em}
.tel{font:600 15px system-ui,sans-serif;text-decoration:none;white-space:nowrap}
.hero{display:grid;gap:28px;padding:28px 0 48px;align-items:center}
.hero h1{font-size:clamp(34px,7vw,58px);line-height:1.05;margin:0 0 14px;letter-spacing:-.02em}
.hero p{font-size:19px;margin:0 0 22px;max-width:34em}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-block;padding:15px 22px;border-radius:10px;font:700 16px system-ui,sans-serif;text-decoration:none;text-align:center}
.btn.p{background:${d.color};color:#fff}
.btn.s{border:2px solid ${d.tinta};color:${d.tinta}}
.small{font:14px system-ui,sans-serif;opacity:.8;margin-top:16px}
.ph{border-radius:14px;min-height:240px;display:flex;align-items:flex-end;padding:14px;font:600 14px system-ui,sans-serif;color:#fff;
background:linear-gradient(135deg,${d.color},${d.tinta});position:relative;overflow:hidden}
.ph::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.06) 0 12px,transparent 12px 24px)}
.ph span{position:relative;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:6px}
section{padding:44px 0;border-top:1px solid rgba(0,0,0,.08)}
h2{font-size:clamp(26px,4.5vw,36px);margin:0 0 20px;letter-spacing:-.01em}
h3{margin:22px 0 8px;font-size:20px}
.list{list-style:none;padding:0;margin:0}
.list li{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px dashed rgba(0,0,0,.15)}
.list li .d{display:block;font:15px system-ui,sans-serif;opacity:.75}
.price{font-weight:800;white-space:nowrap}
.hours li.today{font-weight:800;color:${d.color}}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.grid .ph{min-height:140px}
.cards{display:grid;gap:16px}
.card{background:#fff;border:1px solid rgba(0,0,0,.08);border-radius:14px;padding:18px}
.card .ph{min-height:170px;margin:-18px -18px 14px;border-radius:14px 14px 0 0}
.tag{display:inline-block;font:700 12px system-ui,sans-serif;background:${d.acento};color:${d.tinta};padding:3px 8px;border-radius:999px}
.review{background:#fff;border:2px dashed rgba(0,0,0,.18);border-radius:14px;padding:18px;font-style:italic;opacity:.85}
details{background:#fff;border-radius:12px;padding:14px 16px;margin-bottom:10px;border:1px solid rgba(0,0,0,.08)}
summary{font-weight:700;cursor:pointer}
form{display:grid;gap:14px;background:#fff;padding:20px;border-radius:14px;border:1px solid rgba(0,0,0,.08)}
label{font:600 15px system-ui,sans-serif;display:grid;gap:6px}
input,select,textarea{font:16px system-ui,sans-serif;padding:12px;border:1.5px solid rgba(0,0,0,.25);border-radius:8px;width:100%;background:#fff}
.choices{display:flex;flex-wrap:wrap;gap:8px}
.choices span{border:2px solid ${d.color};color:${d.color};padding:10px 14px;border-radius:10px;font:700 15px system-ui,sans-serif}
.choices span.on{background:${d.color};color:#fff}
.note{font:14px system-ui,sans-serif;opacity:.75;margin-top:14px}
.emerg{background:${d.acento};color:${d.tinta};padding:14px 0;font:700 16px system-ui,sans-serif}
.sticky{position:fixed;left:12px;right:12px;bottom:12px;display:block}
footer{padding:36px 0 96px;font:14px system-ui,sans-serif;opacity:.85;border-top:1px solid rgba(0,0,0,.08)}
@media(min-width:800px){.hero{grid-template-columns:1.1fr .9fr}.ph{min-height:360px}.grid{grid-template-columns:repeat(3,1fr)}.cards{grid-template-columns:repeat(3,1fr)}.sticky{display:none}.two{display:grid;grid-template-columns:1fr 1fr;gap:28px}footer{padding-bottom:36px}}
`;
}

function head(d, titulo) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,follow"><title>${esc(titulo)} | Ejemplo de Webpresario</title><style>${css(d)}</style></head><body>
<div class="demo">Ejemplo de Webpresario. ${esc(d.ficticio || d.nombre + ' es un negocio ficticio.')}</div>`;
}

const wa = (d) => `https://wa.me/${d.wa}?text=${encodeURIComponent(d.waMsg)}`;
const accionHref = (d) => (d.accion === 'Llamar ahora' ? `tel:+${d.wa}` : wa(d));

function topbar(d) {
  return `<div class="wrap"><header class="top"><div class="brand">${esc(d.nombre)}</div><a class="tel" href="tel:+${d.wa}">${esc(d.tel)}</a></header></div>`;
}

function hero(d) {
  return `<div class="wrap"><div class="hero"><div><h1>${esc(d.frase)}</h1><p>${esc(d.apoyo)}</p>
<div class="btns"><a class="btn p" href="${accionHref(d)}">${esc(d.accion)}</a><a class="btn s" href="#servicios">${esc(d.secundaria)}</a></div>
<div class="small">${esc(d.horario[1][0])}: ${esc(d.horario[1][1])} · ${esc(d.ciudad)}</div></div>
<div class="ph" role="img" aria-label="${esc(d.foto)}"><span>${esc(d.foto)}</span></div></div></div>`;
}

function servicios(d) {
  let body = '';
  if (d.propiedades) {
    body = `<div class="cards">${d.propiedades
      .map(([estado, precio, tipo, zona]) => `<div class="card"><div class="ph" role="img" aria-label="Foto: fachada en ${esc(zona)}"><span>Foto: fachada</span></div>
<span class="tag">${esc(estado)}</span><h3>${esc(precio)}</h3><div>${esc(tipo)}</div><div class="note" style="margin-top:4px">${esc(zona)}</div>
<div class="btns" style="margin-top:14px"><a class="btn s" href="#">Ver detalles</a></div></div>`)
      .join('')}</div>`;
  } else {
    body = d.grupos
      .map(([g, items]) => `<h3>${esc(g)}</h3><ul class="list">${items
        .map(([n, desc, p]) => `<li><div>${esc(n)}<span class="d">${esc(desc)}</span></div>${p ? `<span class="price">${esc(p)}</span>` : ''}</li>`)
        .join('')}</ul>`)
      .join('');
  }
  return `<section id="servicios"><div class="wrap"><h2>${esc(d.serviciosTitulo)}</h2>${body}<p class="note">${esc(d.nota)}</p></div></section>`;
}

function horario(d) {
  return `<ul class="list hours">${d.horario
    .map(([dia, h], i) => `<li class="${i === 1 ? 'today' : ''}"><span>${esc(dia)}${i === 1 ? ' (hoy)' : ''}</span><span>${esc(h)}</span></li>`)
    .join('')}</ul>`;
}

function contacto(d, conForm) {
  let form = '';
  if (conForm === 'cotizacion') {
    form = `<form onsubmit="return false"><label>Nombre<input autocomplete="name"></label><label>Teléfono<input type="tel" autocomplete="tel"></label>
<label>Código postal<input inputmode="numeric"></label><label>Servicio<select><option>Techos</option><option>Aire acondicionado</option><option>Plomería</option></select></label>
<label>¿Qué está pasando?<textarea rows="3" placeholder="Ej.: el aire enfría poco desde ayer"></textarea></label>
<label>Urgencia<select><option>Es una emergencia</option><option>Esta semana</option><option>Solo quiero cotizar</option></select></label>
<label>Fotos (hasta 3)<input type="file" multiple accept="image/*"></label><a class="btn p" href="#">Enviar solicitud</a>
<div class="note">Usamos sus datos solo para responder a esta solicitud.</div></form>`;
  } else if (conForm === 'cita') {
    form = `<form onsubmit="return false"><div><strong>¿En qué te puedo ayudar?</strong></div><div class="choices"><span class="on">Comprar</span><span>Vender</span><span>Alquilar</span><span>Solo preguntas</span></div>
<label>Zona que te interesa<input></label><label>¿Ya hablaste con un prestamista?<select><option>Sí</option><option>No</option><option>No sé qué es</option></select></label>
<label>Nombre<input autocomplete="name"></label><label>Teléfono<input type="tel" autocomplete="tel"></label><a class="btn p" href="#">Enviar</a>
<div class="note">Tus datos se usan solo para responderte; no los vendemos.</div></form>`;
  } else if (conForm === 'reserva') {
    form = `<form onsubmit="return false"><label>Servicio<select><option>Fade</option><option>Corte clásico</option><option>Corte + barba</option></select></label>
<label>Barbero<select><option>Cualquiera</option><option>Luis</option><option>Andrés</option></select></label><label>Día<input type="date"></label>
<label>Franja<select><option>Mañana</option><option>Mediodía</option><option>Tarde</option></select></label><label>Nombre<input autocomplete="name"></label>
<a class="btn p" href="${wa(d)}">Reservar por WhatsApp</a><div class="note">La cita queda confirmada cuando te respondamos por WhatsApp.</div></form>`;
  }
  return `<section id="contacto"><div class="wrap"><h2>Contacto y horario</h2><div class="two"><div>
<div class="btns" style="flex-direction:column"><a class="btn p" href="${wa(d)}">Escribir por WhatsApp</a><a class="btn s" href="tel:+${d.wa}">Llamar al ${esc(d.tel)}</a><a class="btn s" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.ciudad)}">Cómo llegar</a></div>
<h3>Horario</h3>${horario(d)}</div><div>${form || extra(d, true)}</div></div></div></section>`;
}

function extra(d, inner = false) {
  const html = `<h3>${esc(d.extra.titulo)}</h3><ul class="list">${d.extra.filas
    .map(([a, b]) => `<li><strong>${esc(a)}</strong><span style="text-align:right">${esc(b)}</span></li>`)
    .join('')}</ul>`;
  return inner ? html : `<section><div class="wrap">${html}</div></section>`;
}

function confianza(d) {
  return `<section id="confianza"><div class="wrap"><h2>Trabajos y opiniones</h2><div class="grid">${d.galeria
    .map((g) => `<div class="ph" role="img" aria-label="Foto: ${esc(g)}"><span>${esc(g)}</span></div>`)
    .join('')}</div>
<h3>Lo que dicen los clientes</h3><div class="cards">${[1, 2, 3]
    .map(() => `<div class="review">[Aquí va una reseña real de un cliente, con su nombre o inicial y la fuente.]</div>`)
    .join('')}</div>
<h3>Preguntas frecuentes</h3>${d.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>`;
}

function footer(d) {
  return `<footer><div class="wrap"><strong>${esc(d.nombre)}</strong><br>${esc(d.ciudad)} · ${esc(d.tel)}<br>${esc(d.nota)}</div></footer>
<a class="btn p sticky" href="${accionHref(d)}">${esc(d.accion)}</a></body></html>`;
}

const formPorSector = { restaurantes: null, contratistas: 'cotizacion', inmobiliarias: 'cita', barberias: 'reserva' };

for (const [sector, slug, tipo] of PROMPTS) {
  const d = S[sector];
  let html = head(d, d.nombre) + topbar(d);
  if (tipo === 'pagina-completa') {
    html += hero(d) + (sector === 'contratistas' ? `<div class="emerg"><div class="wrap">Emergencias: ${esc(d.horario[2][1])}. Llame al ${esc(d.tel)}</div></div>` : '') +
      servicios(d) + extra(d) + confianza(d) + contacto(d, formPorSector[sector]);
  } else if (tipo === 'portada') {
    html += hero(d) + (sector === 'contratistas' ? `<div class="emerg"><div class="wrap">Emergencias: ${esc(d.horario[2][1])}. Llame al ${esc(d.tel)}</div></div>` : '');
  } else if (tipo === 'servicios') {
    html += servicios(d) + (sector === 'contratistas' || sector === 'inmobiliarias' ? extra(d) : '');
  } else if (tipo === 'contacto') {
    html += contacto(d, formPorSector[sector]);
  } else if (tipo === 'confianza') {
    html += confianza(d);
  }
  html += footer(d);
  writeFileSync(join(out, `${slug}.html`), html);
}
console.log(`Generados ${PROMPTS.length} ejemplos en public/ejemplos/`);
