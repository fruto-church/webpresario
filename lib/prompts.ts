export type PromptTipo = 'pagina-completa' | 'portada' | 'servicios' | 'contacto' | 'confianza';

export type PromptItem = {
  sector: string;
  slug: string;
  tipo: PromptTipo;
  title: string;
  description: string;
  intro: string[];
  prompt: string;
  adaptar: string[];
};

export const TIPO_LABEL: Record<PromptTipo, string> = {
  'pagina-completa': 'Web completa',
  portada: 'Portada',
  servicios: 'Servicios',
  contacto: 'Contacto',
  confianza: 'Confianza',
};

const REQUISITOS = `REQUISITOS QUE DEBES CUMPLIR
- Diseña primero para el teléfono (pantallas de 360 px de ancho) y asegúrate de que también se vea bien en computadora.
- Escribe todo en español neutro, con tildes y eñes correctas.
- No inventes datos. Donde falte información, deja el texto entre corchetes, por ejemplo [TELÉFONO], para que yo lo complete. No inventes reseñas, premios, años de experiencia, licencias ni precios.
- Botones grandes y fáciles de tocar, con contraste suficiente para leerse a pleno sol.
- Donde vayan fotos, pon un marcador claro (por ejemplo «Foto: fachada del local») y un texto alternativo descriptivo.
- Incluye un título de página y una meta descripción en español con el nombre del negocio y la ciudad.
- Que cargue rápido: sin vídeos de fondo, sin animaciones pesadas y sin librerías que no hagan falta.
- Al terminar, dame la lista de los datos que quedaron entre corchetes para completarlos.`;

const DATOS_BASE = `DATOS DEL NEGOCIO
- Nombre: [NOMBRE DEL NEGOCIO]
- Ciudad y zona: [CIUDAD / BARRIO]
- Teléfono y WhatsApp: [TELÉFONO]
- Dirección (si atiendes en local): [DIRECCIÓN]
- Horario: [HORARIO]`;

function armar(partes: string[]): string {
  return partes.map((p) => p.trim()).join('\n\n');
}

export const PROMPTS: PromptItem[] = [
  // ───────────────────────── RESTAURANTES ─────────────────────────
  {
    sector: 'restaurantes',
    slug: 'web-completa-restaurante',
    tipo: 'pagina-completa',
    title: 'Prompt para crear la web completa de un restaurante',
    description:
      'Prompt en español para crear con IA la página web de un restaurante o food truck: menú legible en el móvil, horario, ubicación, WhatsApp para pedir y reseñas.',
    intro: [
      'La mayoría de la gente que busca un restaurante en el teléfono quiere saber tres cosas: qué hay de comer, si está abierto ahora y cómo llegar o pedir. Este prompt le pide a la IA una página de una sola pantalla larga que responde eso en ese orden, sin carruseles ni vídeos que tarden en cargar.',
      'Sirve igual para un restaurante con local que para un food truck. Si tienes las dos cosas, el prompt incluye una sección para decir dónde está el camión cada día.',
    ],
    prompt: armar([
      'Actúa como diseñador web especializado en restaurantes hispanos. Crea una página web de una sola página para mi restaurante.',
      DATOS_BASE,
      `- Tipo de cocina: [TIPO DE COCINA, por ejemplo venezolana o mexicana]
- ¿Tienes food truck? [SÍ / NO]. Si es sí, ubicaciones habituales por día: [DÍA: LUGAR]
- Formas de pedir: [EN EL LOCAL / PARA LLEVAR / DELIVERY / POR WHATSAPP]`,
      `SECCIONES, EN ESTE ORDEN
1. Portada: nombre del restaurante, una frase que diga qué cocina servimos y en qué zona, y dos botones: «Ver el menú» y «Pedir por WhatsApp». El botón de WhatsApp debe abrir https://wa.me/ seguido de mi número con un mensaje ya escrito: «Hola, quiero hacer un pedido».
2. Abierto hoy: el horario de la semana en una lista fácil de leer, con el día de hoy resaltado.
3. Menú: platos agrupados por categoría (entradas, platos fuertes, bebidas, postres). Cada plato con nombre, una línea de descripción y precio entre corchetes para que yo lo complete. El menú debe ser texto, no una imagen, para que se lea bien en el móvil y Google lo pueda leer.
4. Dónde estamos: dirección, un enlace «Cómo llegar» a Google Maps y, si hay food truck, una tabla sencilla de días y lugares.
5. Lo que dicen los clientes: espacio para tres reseñas reales que yo pegaré, con el nombre de quien la escribió. No inventes reseñas.
6. Pie: teléfono, redes sociales [ENLACES], horario resumido y aviso de alérgenos: «Pregunta por los alérgenos antes de pedir».`,
      `ESTILO
Colores cálidos que recuerden a la comida que servimos, fondo claro, tipografía grande y fácil de leer. Botón de WhatsApp fijo en la parte inferior de la pantalla en el móvil.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si no haces delivery, quita la palabra de la portada y deja solo «Pedir para llevar por WhatsApp».',
      'Si cambias el menú a menudo, pídele a la IA que lo ponga en una lista separada del resto del código para editarlo sin tocar el diseño.',
      'Para el food truck, añade «Publicamos la ubicación del día en [RED SOCIAL]» si la cambias a última hora.',
      'Pega solo reseñas que puedas mostrar con permiso o que sean públicas en tu perfil de Google.',
    ],
  },
  {
    sector: 'restaurantes',
    slug: 'portada-restaurante',
    tipo: 'portada',
    title: 'Prompt para la portada de un restaurante que da hambre',
    description:
      'Prompt para crear con IA la sección principal (hero) de la web de un restaurante: frase clara, foto del plato estrella y botones para pedir o reservar.',
    intro: [
      'La portada es lo único que mucha gente ve antes de decidir si sigue bajando o se va. En un restaurante tiene que decir en pocos segundos qué comida sirves, en qué zona estás y qué puede hacer la persona ahora mismo.',
      'Este prompt se centra solo en esa primera pantalla. Úsalo si ya tienes una web y quieres mejorar el principio, o como primer paso antes de construir el resto.',
    ],
    prompt: armar([
      'Actúa como diseñador web y redactor publicitario para restaurantes. Crea solo la sección principal (la primera pantalla) de la web de mi restaurante.',
      `DATOS
- Nombre: [NOMBRE DEL RESTAURANTE]
- Comida que servimos: [TIPO DE COCINA]
- Zona: [CIUDAD / BARRIO]
- Plato estrella: [NOMBRE DEL PLATO]
- Acción principal que quiero: [PEDIR POR WHATSAPP / RESERVAR MESA / LLAMAR]
- Número de WhatsApp: [TELÉFONO]`,
      `QUÉ DEBE TENER
- Un titular corto (máximo 8 palabras) que diga qué comida servimos y dónde. Nada de frases genéricas como «la mejor experiencia gastronómica».
- Una línea debajo con algo concreto: el plato estrella, si es casero o si hay delivery.
- Una foto grande del plato estrella (deja el marcador «Foto: plato estrella» y su texto alternativo).
- Un botón principal con la acción que elegí y un botón secundario «Ver el menú» que baje a la sección #menu.
- Debajo de los botones, en letra pequeña: el horario de hoy y la dirección corta.
- Escríbeme tres versiones del titular para que yo elija.`,
      `DISEÑO
En el móvil, el titular y el botón principal deben verse sin desplazar la pantalla. Texto sobre la foto solo si se lee bien; si no, pon el texto encima y la foto debajo.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si recibes muchas reservas por teléfono, cambia la acción principal a «Llamar» con un enlace tel:.',
      'Usa una foto tuya, hecha con luz natural, en lugar de fotos de bancos de imágenes: el cliente quiere ver tu plato.',
      'Prueba las tres versiones del titular con clientes de confianza antes de elegir.',
    ],
  },
  {
    sector: 'restaurantes',
    slug: 'menu-restaurante-editable',
    tipo: 'servicios',
    title: 'Prompt para un menú de restaurante fácil de editar',
    description:
      'Prompt para crear con IA un menú web de restaurante en texto, por categorías, con precios que puedes cambiar sin tocar el diseño.',
    intro: [
      'El error más común en las webs de restaurantes es subir el menú como una foto o un PDF. En el teléfono hay que hacer zoom, Google no lo puede leer y cada cambio de precio obliga a diseñar de nuevo.',
      'Este prompt pide un menú en texto, agrupado por categorías, con los datos separados del diseño para que cambiar un precio sea editar una línea.',
    ],
    prompt: armar([
      'Actúa como desarrollador web. Crea la sección de menú de la web de mi restaurante.',
      `CÓMO DEBE ESTAR HECHO
- Guarda los platos en una lista de datos aparte (por ejemplo un archivo JSON o una lista al principio del código) con estos campos: categoría, nombre, descripción, precio, etiquetas.
- El diseño lee esa lista y pinta el menú. Así yo solo tengo que cambiar la lista para actualizar platos o precios.
- Etiquetas posibles: «picante», «vegetariano», «sin gluten», «nuevo». Muéstralas como texto pequeño, no solo con iconos.`,
      `CATEGORÍAS
[ENTRADAS / PLATOS FUERTES / ACOMPAÑANTES / BEBIDAS / POSTRES] (cámbialas por las mías)`,
      `PLATOS
Pega aquí tu lista, uno por línea: Categoría | Nombre | Descripción corta | Precio
[PEGA TU MENÚ]`,
      `DISEÑO
- Un índice de categorías arriba que se quede fijo al desplazar en el móvil y lleve a cada categoría.
- Nombre del plato a la izquierda y precio a la derecha, alineados.
- Descripción de una línea en gris oscuro, legible.
- Al final, el aviso: «Los precios pueden cambiar. Pregunta por los alérgenos antes de pedir.»
- Un botón «Pedir por WhatsApp» al final del menú.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si no tienes los precios a mano, deja la columna con [PRECIO]: la IA no debe inventarlos.',
      'Para el food truck, pide una categoría «Solo hoy» que puedas activar o quitar.',
      'Si atiendes a clientes que hablan inglés, pide que añada la descripción en inglés debajo de cada plato, en letra más pequeña.',
    ],
  },
  {
    sector: 'restaurantes',
    slug: 'contacto-whatsapp-restaurante',
    tipo: 'contacto',
    title: 'Prompt para la sección de contacto de un restaurante con WhatsApp',
    description:
      'Prompt para crear con IA la sección de contacto de un restaurante o food truck: WhatsApp con mensaje listo, horario, mapa y ubicaciones del camión.',
    intro: [
      'En un restaurante, «contacto» significa sobre todo pedir, reservar o llegar. Un formulario de correo casi nunca es la mejor opción: la gente prefiere escribir por WhatsApp o llamar.',
      'Este prompt construye una sección con los caminos que de verdad se usan y deja fuera lo que estorba.',
    ],
    prompt: armar([
      'Actúa como diseñador web para restaurantes. Crea la sección de contacto y ubicación de mi restaurante.',
      DATOS_BASE,
      `- Food truck: [SÍ / NO]. Ubicaciones por día: [DÍA: LUGAR Y HORA]`,
      `QUÉ DEBE TENER
1. Tres botones grandes, uno debajo de otro en el móvil:
   - «Pedir por WhatsApp»: enlace https://wa.me/[NÚMERO SIN ESPACIOS NI SIGNOS]?text= con el mensaje «Hola, quiero hacer un pedido para [recoger / delivery]».
   - «Llamar»: enlace tel: con el número.
   - «Cómo llegar»: enlace a Google Maps con la dirección.
2. El horario de toda la semana en una lista, con el día de hoy resaltado y el texto «Abierto ahora» o «Cerrado ahora» calculado con la hora local del navegador.
3. Si hay food truck: una lista de días con el lugar y la hora, y la frase «Confirmamos la ubicación del día en [RED SOCIAL]».
4. Un mapa solo si no hace lenta la página: mejor un enlace a Google Maps que un mapa incrustado pesado.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Escribe el número de WhatsApp con el código de país y sin el signo +, espacios ni guiones; si no, el enlace wa.me no abre bien.',
      'Si tienes horarios distintos en días festivos, añade una línea «Horario especial» que puedas editar.',
      'Revisa que el horario de la web coincida con el de tu Perfil de Empresa en Google.',
    ],
  },
  {
    sector: 'restaurantes',
    slug: 'resenas-galeria-restaurante',
    tipo: 'confianza',
    title: 'Prompt para reseñas, fotos y preguntas frecuentes de un restaurante',
    description:
      'Prompt para crear con IA la sección de confianza de un restaurante: reseñas reales, galería de platos y preguntas frecuentes sobre reservas, delivery y alérgenos.',
    intro: [
      'Antes de pedir por primera vez, la gente quiere ver fotos de la comida de verdad y saber qué opinan otros clientes. También tiene dudas prácticas: si hay que reservar, si hay estacionamiento o si cocinan sin gluten.',
      'Este prompt reúne esas tres cosas en una sección. Importante: las reseñas tienen que ser reales; el prompt le prohíbe a la IA inventarlas.',
    ],
    prompt: armar([
      'Actúa como diseñador web para restaurantes. Crea una sección de confianza para la web de mi restaurante con tres partes.',
      `1. RESEÑAS
- Muestra entre 3 y 6 reseñas que yo pegaré abajo, con el nombre o inicial de quien la escribió y de dónde viene (por ejemplo «Reseña en Google»).
- No inventes reseñas ni estrellas. Si no pego ninguna, deja el espacio vacío con el texto [PEGA AQUÍ RESEÑAS REALES].
- Añade un botón «Ver más reseñas en Google» con el enlace [ENLACE A MI PERFIL DE GOOGLE].
Reseñas: [PEGA TUS RESEÑAS]`,
      `2. GALERÍA
- Una cuadrícula de 6 a 9 fotos de platos y del local. En el móvil, dos columnas.
- Cada foto con un marcador («Foto: plato 1») y un texto alternativo que describa el plato.
- Las fotos se deben cargar solo cuando la persona llega a esa parte (carga diferida).`,
      `3. PREGUNTAS FRECUENTES
Escribe respuestas cortas para estas preguntas, dejando entre corchetes lo que no sepas:
- ¿Hay que reservar? [RESPUESTA]
- ¿Hacen delivery? ¿Por qué apps o por WhatsApp? [RESPUESTA]
- ¿Hay estacionamiento? [RESPUESTA]
- ¿Tienen opciones vegetarianas o sin gluten? [RESPUESTA]
- ¿Hacen pedidos para eventos o catering? [RESPUESTA]
Usa un desplegable (pregunta que se abre al tocarla) y marca las preguntas con datos estructurados FAQPage.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Cuando un cliente te escriba un elogio por WhatsApp, pídele permiso para publicarlo con su nombre.',
      'Sobre alérgenos, no prometas «sin gluten» si en la cocina hay riesgo de contaminación cruzada: escribe «opciones sin gluten, pregunta por la preparación».',
      'Cambia las fotos cada temporada para que la galería muestre lo que sirves ahora.',
    ],
  },

  // ───────────────────────── CONTRATISTAS ─────────────────────────
  {
    sector: 'contratistas',
    slug: 'web-completa-contratista',
    tipo: 'pagina-completa',
    title: 'Prompt para la web completa de un contratista (techos, AC, plomería)',
    description:
      'Prompt en español para crear con IA la web de una empresa de techos, aire acondicionado o plomería: servicios, zonas, licencia, emergencias y cotización con fotos.',
    intro: [
      'Quien busca un techista, un técnico de aire o un plomero suele tener prisa y algo de miedo a que lo engañen. La web tiene que responder rápido: qué arreglas, en qué zonas trabajas, cómo te contacto ya y por qué puedo confiar en ti.',
      'Este prompt construye una página completa con ese orden y con un formulario de cotización que pide fotos, porque una foto ahorra una visita.',
    ],
    prompt: armar([
      'Actúa como diseñador web especializado en empresas de servicios para el hogar. Crea una web de una sola página para mi empresa.',
      DATOS_BASE,
      `- Servicios que ofrezco: [TECHOS / AIRE ACONDICIONADO / PLOMERÍA / OTROS]
- Zonas o ciudades que cubro: [LISTA DE ZONAS]
- ¿Atiendo emergencias? [SÍ / NO] y en qué horario: [HORARIO DE EMERGENCIAS]
- Número de licencia (si aplica en mi estado): [NÚMERO DE LICENCIA]
- ¿Tengo seguro? [SÍ / NO]
- Idiomas en los que atiendo: [ESPAÑOL / INGLÉS]`,
      `SECCIONES, EN ESTE ORDEN
1. Portada: qué hago y dónde, en una frase (por ejemplo «Reparación de techos en [ZONA]»), botón «Llamar ahora» (enlace tel:) y botón «Pedir cotización con fotos».
2. Franja de emergencias (solo si atiendo emergencias): horario y botón de llamada.
3. Servicios: una tarjeta por servicio con tres o cuatro trabajos concretos (por ejemplo «filtraciones», «cambio de tejas»). Nada de textos genéricos.
4. Zonas que cubrimos: lista de ciudades o barrios.
5. Por qué confiar: licencia y seguro (con los datos entre corchetes), garantía si la ofrezco [GARANTÍA], idiomas.
6. Cómo trabajamos: los pasos desde que el cliente escribe hasta que termina el trabajo.
7. Formulario de cotización: nombre, teléfono, dirección o código postal, tipo de servicio, descripción del problema y subida de hasta 3 fotos. Al enviar, el mensaje debe llegar a [CORREO] (deja indicado dónde conectar el servicio de formularios).
8. Pie con teléfono, horario, zonas y número de licencia.`,
      `ESTILO
Sobrio y confiable: azul o verde oscuro, blanco, mucho espacio. Botón «Llamar ahora» fijo abajo en el móvil.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Comprueba con la autoridad de licencias de tu estado cómo debes mostrar tu número de licencia; no pongas uno que no tengas.',
      'Si no atiendes emergencias, borra la sección 2: prometerlas y no contestar genera malas reseñas.',
      'Pide a la IA que el formulario tenga un campo «¿Cuándo le viene bien que lo llamemos?».',
      'Fotos de trabajos tuyos (antes y después) generan más confianza que cualquier frase.',
    ],
  },
  {
    sector: 'contratistas',
    slug: 'portada-contratista-emergencias',
    tipo: 'portada',
    title: 'Prompt para la portada de un contratista con botón de emergencias',
    description:
      'Prompt para crear con IA la primera pantalla de la web de un contratista: servicio y zona en una frase, llamada directa y aviso de emergencias.',
    intro: [
      'Cuando hay una gotera o el aire se apaga en pleno verano, el cliente no lee: busca un número y llama. La portada de un contratista debe tener el teléfono visible desde el primer segundo.',
      'Este prompt diseña esa primera pantalla con un titular que dice servicio y zona, el botón de llamada y, si atiendes emergencias, cuándo.',
    ],
    prompt: armar([
      'Actúa como diseñador web y redactor para empresas de servicios. Crea solo la primera pantalla (sección principal) de la web de mi empresa.',
      `DATOS
- Nombre: [NOMBRE DE LA EMPRESA]
- Servicio principal: [SERVICIO]
- Zona: [CIUDAD / CONDADO]
- Teléfono: [TELÉFONO]
- Emergencias: [SÍ, HORARIO / NO]
- Licencia: [NÚMERO DE LICENCIA O «no aplica»]`,
      `QUÉ DEBE TENER
- Titular con el servicio y la zona, máximo 8 palabras. Dame tres versiones.
- Una línea con dos datos concretos que el cliente valora (por ejemplo «Atendemos en español» y «Cotización con fotos»). Usa solo datos que yo te haya dado.
- Botón grande «Llamar ahora» con enlace tel: y botón secundario «Pedir cotización».
- Si hay emergencias: una franja de color de aviso con el horario («Emergencias: [HORARIO]»).
- Debajo, en letra pequeña: «Licencia [NÚMERO] · Asegurados» solo si te di esos datos.
- Foto de un trabajo real con marcador «Foto: trabajo terminado» y texto alternativo.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si contestas tú mismo y no siempre puedes, considera un mensaje automático para llamadas perdidas (ForgeFlow lo hace).',
      'No uses «24/7» si no contestas a las 3 de la mañana: pon el horario real de emergencias.',
      'Un titular con la ciudad («en Hialeah», «en Kendall») suele conectar mejor que uno con el condado entero.',
    ],
  },
  {
    sector: 'contratistas',
    slug: 'servicios-zonas-contratista',
    tipo: 'servicios',
    title: 'Prompt para la página de servicios y zonas de un contratista',
    description:
      'Prompt para crear con IA la sección de servicios y zonas que cubre una empresa de techos, aire acondicionado o plomería, con preguntas para cada servicio.',
    intro: [
      'Una lista de servicios que dice «reparación, instalación y mantenimiento» no ayuda a nadie. El cliente busca su problema concreto: «el aire bota agua», «se tapó el drenaje», «se levantaron las tejas».',
      'Este prompt organiza tus servicios por problemas que el cliente reconoce y añade las zonas que cubres, para que quien está fuera de tu área no pierda su tiempo ni el tuyo.',
    ],
    prompt: armar([
      'Actúa como redactor y diseñador web para contratistas. Crea la sección de servicios y zonas de mi web.',
      `MIS SERVICIOS
[LISTA DE SERVICIOS, uno por línea]`,
      `CÓMO PRESENTARLOS
- Una tarjeta por servicio. Título con el nombre del servicio y debajo «Le ayudamos si…» con 3 o 4 problemas escritos como los diría el cliente (por ejemplo «el aire enfría poco», «gotea el techo cuando llueve»).
- En cada tarjeta, un botón «Pedir cotización de este servicio» que lleve al formulario con el servicio ya seleccionado.
- No pongas precios salvo que yo te los dé. Si no hay precio, escribe «Cotización sin compromiso» solo si es verdad: [¿COTIZACIÓN GRATIS? SÍ / NO].`,
      `ZONAS
- Lista de ciudades o barrios: [LISTA DE ZONAS].
- Una frase para quien está fuera de la zona: «¿Está fuera de estas zonas? Escríbanos igual y le decimos si podemos ir».`,
      `PREGUNTAS FRECUENTES (con datos estructurados FAQPage)
- ¿Cuánto tardan en venir? [RESPUESTA]
- ¿Dan garantía? [RESPUESTA]
- ¿Tienen licencia y seguro? [RESPUESTA]
- ¿Atienden en español? [RESPUESTA]`,
      REQUISITOS,
    ]),
    adaptar: [
      'Escribe los problemas con las palabras que usan tus clientes por teléfono: esas son las que buscan en Google.',
      'Si trabajas con varias marcas de equipos de aire, añádelas solo si de verdad las instalas o reparas.',
      'Más adelante, cada servicio puede convertirse en su propia página con más detalle.',
    ],
  },
  {
    sector: 'contratistas',
    slug: 'cotizacion-fotos-contratista',
    tipo: 'contacto',
    title: 'Prompt para un formulario de cotización con fotos para contratistas',
    description:
      'Prompt para crear con IA un formulario de cotización para contratistas que pide fotos, código postal y urgencia, y lleva a WhatsApp o llamada.',
    intro: [
      'Ir a ver un trabajo que luego no se cierra cuesta gasolina y una mañana. Un buen formulario te da la información para filtrar antes: dónde es, qué pasa y cuán urgente es, con fotos.',
      'Este prompt crea ese formulario y, además, ofrece WhatsApp y llamada para quien no quiere escribir.',
    ],
    prompt: armar([
      'Actúa como desarrollador web. Crea una sección de contacto y cotización para mi empresa de [SERVICIO].',
      `CAMPOS DEL FORMULARIO
1. Nombre (obligatorio)
2. Teléfono (obligatorio)
3. Código postal (obligatorio) — si no está en mi lista de zonas [LISTA DE CÓDIGOS POSTALES O CIUDADES], muestra un aviso amable sin bloquear el envío.
4. Servicio (lista: [MIS SERVICIOS])
5. ¿Qué está pasando? (texto libre, con un ejemplo dentro del campo)
6. Urgencia: «Es una emergencia» / «Esta semana» / «Solo quiero cotizar»
7. Fotos: hasta 3, con el texto «Una foto nos ayuda a darle un precio más exacto»
8. ¿Cuándo prefiere que lo llamemos? (mañana / tarde / noche)`,
      `COMPORTAMIENTO
- Validación clara en español debajo de cada campo con error («Escriba un teléfono de 10 dígitos»).
- Al enviar, mostrar: «Recibimos su solicitud. Lo llamaremos [PLAZO REAL]». No prometas plazos que yo no te haya dado.
- Deja indicado dónde conectar el envío (correo [CORREO] o un servicio de formularios).
- Junto al formulario: botón «Escribir por WhatsApp» (wa.me con el mensaje «Hola, necesito una cotización para…») y botón «Llamar».
- Una línea de privacidad: «Usamos sus datos solo para responder a esta solicitud».`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si recibes muchas solicitudes fuera de tu zona, cambia el aviso del código postal por uno que sí bloquee el envío.',
      'Contesta en el plazo que prometes: un formulario que nadie responde es peor que no tenerlo.',
      'Si alguien elige «Es una emergencia», lo mejor es que lo llamen en minutos. Un sistema de respuesta automática ayuda cuando estás en un trabajo.',
    ],
  },
  {
    sector: 'contratistas',
    slug: 'confianza-garantia-contratista',
    tipo: 'confianza',
    title: 'Prompt para mostrar licencia, garantía y trabajos de un contratista',
    description:
      'Prompt para crear con IA la sección de confianza de un contratista: licencia, seguro, garantía, fotos de antes y después y reseñas reales.',
    intro: [
      'En los servicios del hogar la confianza decide la venta. El cliente va a dejarte entrar en su casa y quiere pruebas: que tienes licencia, que otros quedaron contentos y que respondes si algo sale mal.',
      'Este prompt arma esa sección con datos que tú das. La IA no puede inventar licencias, garantías ni reseñas, y el prompt se lo prohíbe expresamente.',
    ],
    prompt: armar([
      'Actúa como diseñador web para empresas de servicios. Crea una sección de confianza para mi web con cuatro partes.',
      `1. CREDENCIALES (muestra solo las que te doy)
- Licencia: [NÚMERO Y TIPO DE LICENCIA o «no aplica»]
- Seguro: [SÍ / NO]
- Garantía: [QUÉ CUBRE Y POR CUÁNTO TIEMPO o «no ofrecemos garantía escrita»]
- Idiomas: [IDIOMAS]
Preséntalas como una lista con iconos sencillos y texto, no solo iconos.`,
      `2. ANTES Y DESPUÉS
Tres pares de fotos (marcadores «Foto: antes 1», «Foto: después 1»…) con una línea que explique el trabajo y la zona. En el móvil, una foto debajo de otra.`,
      `3. RESEÑAS REALES
Entre 3 y 6 reseñas que yo pegaré con nombre o inicial y fuente. Si no hay, deja [PEGA AQUÍ RESEÑAS REALES]. Botón «Ver reseñas en Google» con [ENLACE].
Reseñas: [PEGA TUS RESEÑAS]`,
      `4. CÓMO TRABAJAMOS
Cuatro pasos numerados: contacto, visita o cotización con fotos, trabajo, revisión final. Usa mis propias palabras: [CÓMO TRABAJAS, en dos o tres frases].`,
      REQUISITOS,
    ]),
    adaptar: [
      'Pide permiso al cliente antes de publicar fotos de su casa, y no muestres la dirección ni el número de la casa.',
      'Si tu garantía tiene condiciones, escríbelas completas: una garantía ambigua trae discusiones.',
      'Actualiza las fotos de antes y después cada pocos meses con trabajos recientes.',
    ],
  },

  // ───────────────────────── INMOBILIARIAS ─────────────────────────
  {
    sector: 'inmobiliarias',
    slug: 'web-completa-realtor',
    tipo: 'pagina-completa',
    title: 'Prompt para la web personal de un realtor',
    description:
      'Prompt en español para crear con IA la web personal de un realtor: presentación, zonas, propiedades destacadas, compradores, vendedores y agenda de citas.',
    intro: [
      'Un perfil en un portal inmobiliario te muestra al lado de cientos de agentes. Una web propia te presenta a ti: quién eres, qué zonas conoces y cómo ayudas a comprar o vender, en tu idioma.',
      'Este prompt construye una web de una página con esas secciones. Recuerda que la publicidad inmobiliaria tiene reglas: el prompt deja espacio para el nombre de tu corredora y los avisos que te pida.',
    ],
    prompt: armar([
      'Actúa como diseñador web especializado en agentes inmobiliarios hispanos. Crea una web de una sola página para mí.',
      `MIS DATOS
- Nombre: [TU NOMBRE]
- Corredora (brokerage) con la que trabajo: [NOMBRE DE LA CORREDORA]
- Número de licencia: [NÚMERO DE LICENCIA]
- Zonas que conozco: [CIUDADES / BARRIOS]
- Idiomas: [IDIOMAS]
- Teléfono y WhatsApp: [TELÉFONO]
- Correo: [CORREO]
- Enlace para agendar cita (si tengo): [ENLACE DE CALENDARIO]`,
      `SECCIONES, EN ESTE ORDEN
1. Portada: mi foto (marcador), mi nombre, una frase que diga a quién ayudo y en qué zona, botón «Agendar una llamada» y botón «Escribir por WhatsApp».
2. Sobre mí: un párrafo corto en primera persona con lo que yo te cuente aquí: [TU HISTORIA EN 3 FRASES]. No inventes años de experiencia ni cifras de ventas.
3. Compro / Vendo: dos columnas (una en el móvil). Para compradores: cómo los acompaño, paso a paso. Para vendedores: cómo preparo y presento la casa.
4. Propiedades destacadas: tres tarjetas con foto, precio [PRECIO], dirección aproximada, habitaciones y baños, y enlace al anuncio [ENLACE]. Deja todo entre corchetes.
5. Zonas: una tarjeta por zona con dos o tres frases sobre lo que la gente busca allí. Escribe solo lo que yo te diga: [LO QUE SABES DE CADA ZONA].
6. Contacto: formulario corto (nombre, teléfono, «¿Quiere comprar, vender o alquilar?», mensaje) y botones de WhatsApp y llamada.
7. Pie: mi nombre, número de licencia, nombre de la corredora, el logo de Igualdad de Oportunidades en la Vivienda (marcador) y [AVISOS LEGALES QUE PIDA MI CORREDORA].
IMPORTANTE: en cada lugar donde aparezcan mis datos de contacto (portada, contacto, pie), pon el nombre de la corredora justo al lado, encima o debajo.`,
      `ESTILO
Profesional y cálido: fondo claro, un color de acento, mucho espacio en blanco, fotos grandes.`,
      REQUISITOS,
    ]),
    adaptar: [
      'En Florida, la norma 61J2-10.025 exige el nombre de la corredora en todo anuncio y, en internet, junto a tus datos de contacto. En otros estados, pregunta a tu corredora qué debe aparecer.',
      'Si ofreces búsqueda de propiedades con datos de un MLS, eso requiere una conexión autorizada (IDX); la IA no puede inventarla.',
      'Cambia las propiedades destacadas cuando se vendan: un anuncio vendido en la portada da mala impresión.',
    ],
  },
  {
    sector: 'inmobiliarias',
    slug: 'portada-realtor',
    tipo: 'portada',
    title: 'Prompt para la portada de la web de un realtor',
    description:
      'Prompt para crear con IA la primera pantalla de la web de un realtor: foto profesional, a quién ayudas, en qué zona y cómo agendar una cita.',
    intro: [
      'En bienes raíces el cliente elige a una persona antes que a una empresa. La portada debe mostrar tu cara, decir a quién ayudas y ofrecer un siguiente paso sencillo: una llamada, no un formulario largo.',
      'Este prompt diseña esa primera pantalla con tres versiones del mensaje para que elijas la que suena más a ti.',
    ],
    prompt: armar([
      'Actúa como diseñador web y redactor para agentes inmobiliarios. Crea solo la primera pantalla de mi web.',
      `DATOS
- Nombre: [TU NOMBRE]
- A quién ayudo: [COMPRADORES PRIMERIZOS / VENDEDORES / INVERSIONISTAS / FAMILIAS QUE SE MUDAN]
- Zona: [CIUDAD / CONDADO]
- Idiomas: [IDIOMAS]
- Corredora: [NOMBRE DE LA CORREDORA]
- Acción principal: [AGENDAR LLAMADA / WHATSAPP]`,
      `QUÉ DEBE TENER
- Mi foto profesional a un lado (marcador «Foto: retrato de [TU NOMBRE]»), en el móvil encima del texto.
- Titular de máximo 10 palabras que diga a quién ayudo y dónde. Tres versiones para elegir. Sin promesas como «vendemos tu casa en 7 días».
- Una línea con mis idiomas y la zona.
- Botón principal con la acción elegida y botón secundario «Ver propiedades».
- En letra pequeña debajo: «[TU NOMBRE], agente inmobiliario con licencia · [CORREDORA]».`,
      REQUISITOS,
    ]),
    adaptar: [
      'Una foto con buena luz y fondo neutro funciona mejor que una foto delante de una casa de lujo que no es tuya.',
      'No uses frases de garantía de resultados: además de poco creíbles, pueden chocar con las reglas de publicidad.',
      'Si atiendes en español e inglés, decirlo en la portada te diferencia.',
    ],
  },
  {
    sector: 'inmobiliarias',
    slug: 'propiedades-destacadas-realtor',
    tipo: 'servicios',
    title: 'Prompt para una sección de propiedades destacadas',
    description:
      'Prompt para crear con IA una sección de propiedades destacadas para la web de un realtor, con datos fáciles de editar y enlaces al anuncio.',
    intro: [
      'Muchos realtors quieren mostrar sus anuncios en la web sin pagar un sistema de búsqueda completo. Una sección de propiedades destacadas, que actualizas a mano, resuelve el caso mientras tienes pocos anuncios.',
      'Este prompt separa los datos de las propiedades del diseño, para que añadir o quitar una casa sea editar una lista.',
    ],
    prompt: armar([
      'Actúa como desarrollador web. Crea una sección de propiedades destacadas para la web de un agente inmobiliario.',
      `CÓMO DEBE ESTAR HECHO
- Guarda las propiedades en una lista de datos aparte con estos campos: estado (en venta / en alquiler / bajo contrato / vendida), precio, dirección aproximada (calle sin número o barrio), ciudad, habitaciones, baños, superficie, foto principal, enlace al anuncio completo.
- El diseño lee esa lista y crea una tarjeta por propiedad.
- Filtros sencillos arriba: «En venta» / «En alquiler» / «Todas».`,
      `TARJETAS
- Foto con proporción fija y marcador («Foto: fachada»), texto alternativo con tipo de vivienda y zona.
- Precio grande, luego «3 hab · 2 baños · [m² o pies²]», luego la zona.
- Etiqueta de estado («Bajo contrato», «Vendida») bien visible.
- Botón «Ver detalles» al enlace del anuncio y botón «Preguntar por esta casa» que abra WhatsApp con el mensaje «Hola, me interesa la propiedad de [ZONA] de [PRECIO]».`,
      `DATOS DE MIS PROPIEDADES
[PEGA AQUÍ TUS PROPIEDADES, una por línea]`,
      `LEGAL
Debajo de la sección, un texto pequeño: «La información se considera fiable pero no está garantizada. [AVISO DE MI CORREDORA]».`,
      REQUISITOS,
    ]),
    adaptar: [
      'No publiques el número exacto de la casa si el vendedor no quiere: usa la calle o el barrio.',
      'Confirma con tu corredora el texto legal y si puedes mostrar propiedades vendidas.',
      'Para mostrar todos los anuncios del MLS en tiempo real necesitas un servicio IDX autorizado.',
    ],
  },
  {
    sector: 'inmobiliarias',
    slug: 'agendar-cita-realtor',
    tipo: 'contacto',
    title: 'Prompt para que un realtor reciba citas desde su web',
    description:
      'Prompt para crear con IA la sección de contacto de un realtor: preguntas para calificar al comprador o vendedor, WhatsApp y enlace de agenda.',
    intro: [
      'Un comprador que aún no sabe si califica para un préstamo y un vendedor que quiere listar el mes que viene necesitan conversaciones distintas. Un formulario con dos o tres preguntas te permite llegar a la llamada preparado.',
      'Este prompt crea una sección de contacto que pregunta lo justo, sin espantar a nadie con un cuestionario largo.',
    ],
    prompt: armar([
      'Actúa como diseñador web para agentes inmobiliarios. Crea la sección de contacto de mi web.',
      `PRIMERA PREGUNTA (botones grandes)
«¿En qué le puedo ayudar?»: Comprar / Vender / Alquilar / Solo tengo preguntas`,
      `SEGÚN LA RESPUESTA, MUESTRA
- Comprar: zona que le interesa, rango de precio (opcional), «¿Ya habló con un prestamista?» (Sí / No / No sé qué es).
- Vender: zona o código postal de la propiedad, «¿Cuándo le gustaría vender?» (Ya / En 3 meses / Más adelante).
- Alquilar: zona, número de habitaciones, fecha de mudanza.
- Siempre: nombre, teléfono, «¿Prefiere que lo llame o le escriba por WhatsApp?».`,
      `ADEMÁS
- Botón «Agendar una llamada de 15 minutos» con [ENLACE DE CALENDARIO] (si no tengo, quítalo).
- Botón de WhatsApp con mensaje listo.
- Mensaje al enviar: «Gracias. Le contacto [PLAZO REAL]». No prometas plazos que yo no haya dado.
- Línea de privacidad: «Sus datos se usan solo para responderle; no los vendemos».
- Pie de la sección: mi nombre, licencia y corredora.`,
      REQUISITOS,
    ]),
    adaptar: [
      'La pregunta del prestamista te ayuda a priorizar, pero no la hagas obligatoria: muchos compradores primerizos no saben todavía.',
      'Si recibes mensajes fuera de horario, responder pronto marca la diferencia; ahí es donde una respuesta automática ayuda.',
      'Revisa que el texto de privacidad coincida con tu política real.',
    ],
  },
  {
    sector: 'inmobiliarias',
    slug: 'testimonios-zonas-realtor',
    tipo: 'confianza',
    title: 'Prompt para testimonios y guías de zona de un realtor',
    description:
      'Prompt para crear con IA la sección de confianza de un realtor: testimonios reales de clientes, guías breves de zonas y preguntas frecuentes.',
    intro: [
      'Lo que más convence a un cliente nuevo es ver que otras familias como la suya compraron o vendieron contigo, y que conoces de verdad las zonas que trabajas.',
      'Este prompt arma testimonios (reales, nunca inventados), fichas de zona escritas con tu conocimiento y preguntas frecuentes de compradores hispanos.',
    ],
    prompt: armar([
      'Actúa como redactor y diseñador web para agentes inmobiliarios. Crea una sección de confianza con tres partes.',
      `1. TESTIMONIOS
- Entre 3 y 5 testimonios que yo pegaré, con nombre (o iniciales) y si compró o vendió. No inventes testimonios.
- Si no pego ninguno, deja [PEGA TESTIMONIOS REALES CON PERMISO DEL CLIENTE].
Testimonios: [PEGA AQUÍ]`,
      `2. FICHAS DE ZONA
Una ficha por zona con: nombre, tres o cuatro puntos que yo te diga sobre la zona [LO QUE SABES DE CADA ZONA] y un botón «Hablar de esta zona». No añadas datos de escuelas, delitos ni precios medios que yo no te haya dado.`,
      `3. PREGUNTAS FRECUENTES (con datos estructurados FAQPage)
Respuestas cortas, dejando entre corchetes lo que deba completar:
- ¿Cuánto dinero necesito para comprar? (explica que depende del préstamo y que lo mejor es hablar con un prestamista; no des cifras)
- ¿Cuánto cuesta trabajar con usted si soy comprador? [RESPUESTA]
- ¿Atiende en español todo el proceso? [RESPUESTA]
- ¿Cuánto tarda en venderse una casa en mi zona? (explica que depende del precio y del mercado; no des cifras)`,
      REQUISITOS,
    ]),
    adaptar: [
      'La respuesta sobre la comisión del comprador debe coincidir con lo que firmas con tus clientes; consúltalo con tu corredora.',
      'Evita describir zonas por quiénes viven en ellas (origen, religión, familias): choca con las normas de vivienda justa (Fair Housing). Habla de servicios, transporte o tipos de vivienda.',
      'Un testimonio en vídeo corto, con permiso, puede valer más que tres de texto.',
    ],
  },

  // ───────────────────────── BARBERÍAS ─────────────────────────
  {
    sector: 'barberias',
    slug: 'web-completa-barberia',
    tipo: 'pagina-completa',
    title: 'Prompt para la web completa de una barbería o salón',
    description:
      'Prompt en español para crear con IA la web de una barbería o salón de belleza: servicios con precio y duración, fotos de cortes, reseñas y botón de reserva.',
    intro: [
      'Antes de sentarse en tu silla, el cliente nuevo quiere ver tus cortes, saber cuánto cuesta y cuánto tarda, y reservar sin llamar. Una web sencilla con eso hace más que un perfil que nadie actualiza.',
      'Este prompt construye la página completa y deja el botón de reserva conectado a la herramienta que ya uses, o a WhatsApp si no usas ninguna.',
    ],
    prompt: armar([
      'Actúa como diseñador web especializado en barberías y salones de belleza. Crea una web de una sola página para mi negocio.',
      DATOS_BASE,
      `- Tipo de negocio: [BARBERÍA / SALÓN / AMBOS]
- Cómo reservan hoy mis clientes: [APP DE RESERVAS CON ENLACE / WHATSAPP / SIN CITA]
- Barberos o estilistas: [NOMBRES, opcional]
- Redes sociales: [ENLACES]`,
      `SECCIONES, EN ESTE ORDEN
1. Portada: nombre, una frase que diga el estilo del lugar y la zona, botón «Reservar» y botón «Ver servicios».
2. Servicios: lista con nombre, duración y precio [PRECIO] de cada servicio. Texto, no imagen.
3. Trabajos: galería de 6 a 9 fotos de cortes reales (marcadores) en cuadrícula de dos columnas en el móvil.
4. El equipo (opcional): foto y nombre de cada barbero o estilista y su especialidad.
5. Reseñas: 3 a 6 reseñas reales que yo pegaré. No inventes reseñas.
6. Cómo llegar: dirección, enlace a Google Maps, estacionamiento [INFO] y horario de la semana con el día de hoy resaltado.
7. Pie: teléfono, redes y la política de citas [POLÍTICA DE CANCELACIÓN].`,
      `RESERVA
Si tengo app de reservas, el botón «Reservar» abre [ENLACE]. Si no, abre WhatsApp con el mensaje «Hola, quiero reservar un [servicio] para el [día]».`,
      `ESTILO
[DESCRIBE EL AMBIENTE: clásico, urbano, elegante, familiar]. Fotos grandes, texto mínimo, botón «Reservar» fijo abajo en el móvil.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Las fotos de tus cortes son el contenido más importante: hazlas con buena luz y fondo limpio.',
      'Si atiendes sin cita, cambia «Reservar» por «Ver horario» y explica cuándo hay menos espera.',
      'Escribe la política de cancelación de forma clara y amable para evitar discusiones.',
    ],
  },
  {
    sector: 'barberias',
    slug: 'portada-barberia',
    tipo: 'portada',
    title: 'Prompt para la portada de una barbería con botón de reserva',
    description:
      'Prompt para crear con IA la primera pantalla de la web de una barbería o salón: estilo del lugar, foto de un corte real y botón de reservar.',
    intro: [
      'La portada de una barbería tiene que transmitir el estilo del lugar en un vistazo y llevar a reservar. Pocas palabras, una foto potente y un botón.',
      'Este prompt diseña esa primera pantalla y te da tres versiones del titular.',
    ],
    prompt: armar([
      'Actúa como diseñador web y redactor para barberías y salones. Crea solo la primera pantalla de mi web.',
      `DATOS
- Nombre: [NOMBRE]
- Estilo: [CLÁSICO / URBANO / ELEGANTE / FAMILIAR]
- Zona: [CIUDAD / BARRIO]
- Servicio más pedido: [SERVICIO]
- Cómo se reserva: [ENLACE DE RESERVAS / WHATSAPP]`,
      `QUÉ DEBE TENER
- Foto de un corte o del local a pantalla completa (marcador «Foto: corte destacado»), con una capa oscura para que el texto se lea.
- Titular de máximo 6 palabras con el estilo y la zona. Tres versiones.
- Una línea con el servicio más pedido y la zona.
- Botón «Reservar» grande y botón secundario «Ver precios».
- Horario de hoy en letra pequeña («Hoy: 9:00 a. m.–7:00 p. m.»), calculado con el horario que te doy: [HORARIO].`,
      REQUISITOS,
    ]),
    adaptar: [
      'Usa una foto de un trabajo tuyo, no de internet: el cliente quiere saber cómo cortas tú.',
      'Si tu público es familiar, menciona cortes para niños en la línea de apoyo.',
      'Comprueba que el texto se lea bien sobre la foto en un teléfono con el brillo bajo.',
    ],
  },
  {
    sector: 'barberias',
    slug: 'servicios-precios-barberia',
    tipo: 'servicios',
    title: 'Prompt para la lista de servicios y precios de una barbería',
    description:
      'Prompt para crear con IA la lista de servicios de una barbería o salón con precio, duración y botón de reserva por servicio, fácil de editar.',
    intro: [
      'Muchos clientes no reservan porque no saben cuánto cuesta ni cuánto tarda. Una lista clara de servicios con precio y duración resuelve esas dudas y evita sorpresas en caja.',
      'Este prompt guarda los servicios en una lista de datos aparte, para que subir un precio no requiera rehacer el diseño.',
    ],
    prompt: armar([
      'Actúa como desarrollador web. Crea la sección de servicios y precios de mi barbería o salón.',
      `CÓMO DEBE ESTAR HECHO
- Guarda los servicios en una lista de datos aparte con estos campos: categoría, nombre, descripción corta, duración en minutos, precio, «desde» (sí/no).
- El diseño lee la lista y crea los grupos por categoría: [CORTES / BARBA / COLOR / TRATAMIENTOS / NIÑOS].
- Si «desde» es sí, muestra «desde [PRECIO]».`,
      `SERVICIOS
Pega aquí tu lista: Categoría | Nombre | Descripción | Minutos | Precio
[PEGA TUS SERVICIOS]`,
      `DISEÑO
- Nombre y duración a la izquierda, precio a la derecha.
- Un botón «Reservar» pequeño en cada servicio que lleve a [ENLACE DE RESERVAS] o abra WhatsApp con el nombre del servicio en el mensaje.
- Al final: «Los precios pueden variar según el largo del cabello. Pregúntanos.» y la política de cancelación [POLÍTICA].`,
      REQUISITOS,
    ]),
    adaptar: [
      'Si cobras distinto según el barbero, añade el campo «barbero» y muestra el rango.',
      'No dejes precios viejos: si los subes, cambia la lista el mismo día.',
      'Los paquetes (corte + barba) ayudan a subir el ticket medio; agrégalos como una categoría aparte.',
    ],
  },
  {
    sector: 'barberias',
    slug: 'reservas-whatsapp-barberia',
    tipo: 'contacto',
    title: 'Prompt para reservas por WhatsApp en una barbería',
    description:
      'Prompt para crear con IA una sección de reservas para barberías y salones que arma el mensaje de WhatsApp con el servicio, el día y la hora.',
    intro: [
      'Si no usas una app de reservas, WhatsApp es donde llegan tus citas. El problema es que los mensajes llegan incompletos: «¿Tienes hueco?». Este prompt crea un pequeño formulario que arma el mensaje completo antes de abrir WhatsApp.',
      'El cliente elige servicio, día y hora aproximada, y el mensaje te llega listo para contestar sí o no.',
    ],
    prompt: armar([
      'Actúa como desarrollador web. Crea una sección de reservas para mi barbería o salón que funcione con WhatsApp.',
      `FORMULARIO (sin enviar nada a ningún servidor)
1. Servicio (lista: [MIS SERVICIOS])
2. Barbero o estilista (lista: [NOMBRES] + «Cualquiera»)
3. Día (selector de fecha que no permita días cerrados: [DÍAS CERRADOS])
4. Franja: Mañana / Mediodía / Tarde
5. Nombre`,
      `AL TOCAR «RESERVAR POR WHATSAPP»
Abrir https://wa.me/[NÚMERO] con este texto, codificado para URL:
«Hola, soy [nombre]. Quiero reservar [servicio] con [barbero] el [día] por la [franja]. ¿Hay hueco?»`,
      `ADEMÁS
- Mostrar el horario de la semana y la dirección con enlace a Google Maps.
- Un aviso claro: «La cita queda confirmada cuando te respondamos por WhatsApp».
- Política de cancelación: [POLÍTICA].
- Botón «Llamar» como alternativa.`,
      REQUISITOS,
    ]),
    adaptar: [
      'Escribe el número con código de país, sin + ni espacios, para que el enlace wa.me funcione.',
      'Contesta rápido: el cliente que no recibe respuesta en poco tiempo suele reservar en otro lado.',
      'Si las reservas crecen, pasa a una app de reservas y cambia solo el botón.',
    ],
  },
  {
    sector: 'barberias',
    slug: 'galeria-resenas-barberia',
    tipo: 'confianza',
    title: 'Prompt para la galería de cortes y reseñas de una barbería',
    description:
      'Prompt para crear con IA la galería de trabajos, las reseñas reales y las preguntas frecuentes de una barbería o salón de belleza.',
    intro: [
      'En una barbería, el portafolio es la mejor publicidad. Este prompt crea una galería que carga rápido en el teléfono, junto a reseñas reales y respuestas a las dudas de siempre.',
      'Como en todos nuestros prompts, la IA no puede inventar reseñas: solo muestra las que pegues.',
    ],
    prompt: armar([
      'Actúa como diseñador web para barberías y salones. Crea una sección de confianza con tres partes.',
      `1. GALERÍA DE TRABAJOS
- Entre 9 y 12 fotos de cortes y peinados (marcadores «Foto: corte 1»…), con filtros sencillos por tipo: [FADE / CLÁSICO / BARBA / COLOR / NIÑOS].
- Cuadrícula de dos columnas en el móvil, cuatro en computadora. Carga diferida.
- Al tocar una foto se ve en grande, con el nombre del servicio y un botón «Reservar este estilo».
- Texto alternativo que describa el corte.`,
      `2. RESEÑAS REALES
3 a 6 reseñas que yo pegaré, con nombre o inicial y fuente. Si no hay, deja [PEGA RESEÑAS REALES]. Botón «Ver todas en Google» con [ENLACE].
Reseñas: [PEGA AQUÍ]`,
      `3. PREGUNTAS FRECUENTES (con datos estructurados FAQPage)
- ¿Atienden sin cita? [RESPUESTA]
- ¿Cuánto dura un corte? [RESPUESTA]
- ¿Cortan a niños? [RESPUESTA]
- ¿Qué formas de pago aceptan? [RESPUESTA]
- ¿Qué pasa si llego tarde? [RESPUESTA]`,
      REQUISITOS,
    ]),
    adaptar: [
      'Pide permiso a tus clientes antes de publicar su foto, sobre todo si se les ve la cara; con menores, pide permiso a los padres o no muestres la cara.',
      'Sube fotos nuevas cada semana a tus redes y cada mes a la web.',
      'Responde a las reseñas en Google, también a las malas, con calma: otros clientes lo leen.',
    ],
  },
];

export function promptsBySector(sector: string): PromptItem[] {
  return PROMPTS.filter((p) => p.sector === sector);
}

export function getPrompt(sector: string, slug: string): PromptItem | undefined {
  return PROMPTS.find((p) => p.sector === sector && p.slug === slug);
}

export function ejemploPath(p: PromptItem): string {
  return `/ejemplos/${p.slug}.html`;
}

/** JPG original: se usa en Open Graph y JSON-LD (mejor compatibilidad con redes sociales). */
export function previewPath(p: PromptItem): string {
  return `/previews/${p.slug}.jpg`;
}

/** Versión WebP de la misma vista previa, para mostrarla en la página. */
export function previewWebpPath(p: PromptItem): string {
  return `/previews/${p.slug}.webp`;
}
