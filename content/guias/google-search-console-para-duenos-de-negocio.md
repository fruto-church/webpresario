---
title: "Google Search Console para dueños de negocio: guía en español"
h1: "Google Search Console para dueños de negocio: cómo saber si Google ve tu web y qué hacer con los datos"
description: "Cómo dar de alta la web de tu negocio en Google Search Console, verificarla, enviar el sitemap, pedir la indexación y leer los informes sin ser técnico."
date: "2026-12-09"
---

Publicaste la web de tu negocio. La abres en el teléfono y funciona. Pero cuando buscas tu nombre en Google, no aparece, o aparece una página vieja, o solo sale tu perfil de Facebook. La pregunta es inevitable: **¿Google sabe que mi web existe?**

Hay una herramienta gratuita de Google que responde exactamente eso: **Google Search Console**. Te dice qué páginas de tu web conoce Google, cuáles no muestra y por qué, con qué búsquedas apareces, cuántas personas hicieron clic y si hay problemas que te impiden salir en los resultados.

Esta guía está escrita para el dueño de un negocio que creó su web con inteligencia artificial y no es técnico. Vas a aprender a dar de alta tu web, a verificar que es tuya, a enviar el mapa del sitio, a pedirle a Google que revise una página nueva y, sobre todo, a **leer los informes y decidir qué hacer** con lo que ves. Al final tienes una rutina de 15 minutos al mes y un prompt para que la IA te ayude a interpretar los datos.

Si todavía no publicaste tu web con tu propio dominio, empieza por la guía de [dominio, hosting y cómo publicar una web hecha con IA](/guias/dominio-hosting-publicar-web-hecha-con-ia). Search Console trabaja con tu dominio, así que conviene tenerlo funcionando antes.

## Qué es Search Console y qué no es

Search Console es un panel gratuito de Google para los dueños de sitios web. Sirve para tres cosas:

1. **Saber si Google encuentra y guarda tus páginas.** Google tiene que descubrir cada página, revisarla y guardarla en su índice antes de poder mostrarla. Search Console te dice en qué estado está cada una.
2. **Ver cómo te encuentran.** Qué búsquedas mostraron tu web, cuántas veces apareciste, cuántas personas hicieron clic y en qué posición saliste en promedio.
3. **Recibir avisos de problemas.** Páginas que no cargan, errores que impiden mostrarlas o problemas de seguridad.

Y conviene saber lo que **no** es:

- **No es Google Analytics.** Analytics mide lo que hace la gente **dentro** de tu web. Search Console mide lo que pasa **en Google antes** de que lleguen.
- **No es tu Perfil de Empresa en Google.** El perfil es la ficha que aparece en Google Maps y en el panel de la derecha. Se gestiona aparte, y lo explicamos en la [guía del Perfil de Empresa en Google](/guias/perfil-de-empresa-en-google-guia).
- **No te hace subir en Google por sí solo.** Search Console no cambia tu posición. Te da la información para tomar buenas decisiones.

## Antes de empezar: lo que necesitas

- Una **cuenta de Google** (un Gmail sirve). Usa una que sea del negocio y que no dependa de un empleado: si esa persona se va, no pierdes el acceso.
- Tu web **publicada con tu dominio**, por ejemplo **minegocio.com**.
- Acceso a **uno** de estos dos lugares, según el método de verificación que elijas:
  - el **panel de tu dominio** (donde lo compraste: GoDaddy, Namecheap, Squarespace, Cloudflare, etc.), o
  - el **editor de tu web** o el lugar donde está alojada, para poder subir un archivo o pegar una etiqueta.

## Paso 1: elige el tipo de propiedad

Search Console llama **propiedad** a cada web que das de alta. Al agregarla te pide elegir entre dos tipos. Según la ayuda oficial de Google:

| Tipo | Qué incluye | Cómo se verifica |
|---|---|---|
| **Dominio** | Todo el dominio: con y sin www, http y https, y los subdominios | Solo con un registro DNS |
| **Prefijo de URL** | Solo las direcciones que empiezan exactamente igual | Varios métodos |

**Nuestra recomendación para la mayoría de los negocios:** si puedes entrar al panel donde compraste el dominio, crea una propiedad de **dominio**. Es la vista más completa: no importa si alguien escribe tu web con o sin www, todo queda junto. Google indica que las propiedades de dominio incluyen automáticamente las versiones con y sin www.

Si no tienes acceso al panel del dominio (por ejemplo, lo compró otra persona y no está disponible), usa **prefijo de URL** con la dirección exacta de tu web, incluyendo **https://** y, si la usas, la **www**.

## Paso 2: verifica que la web es tuya

Google necesita comprobar que eres el dueño antes de mostrarte los datos. La página de ayuda de Google sobre la verificación explica que hay varios métodos. Estos son los que más usan los negocios pequeños:

### Opción A: registro DNS (obligatoria para la propiedad de dominio)

1. En Search Console, elige **Dominio** y escribe tu dominio sin www ni https, por ejemplo **minegocio.com**.
2. Google te muestra un texto largo que empieza con **google-site-verification=**. Cópialo.
3. Entra al panel donde compraste el dominio y busca la sección **DNS** (a veces se llama *Administrar DNS* o *DNS records*).
4. Agrega un registro nuevo de tipo **TXT**. En el nombre o *host* deja **@** (o vacío, según el panel) y en el valor pega el texto de Google.
5. Guarda y vuelve a Search Console. Toca **Verificar**.

Si no se verifica de inmediato, no te preocupes: los cambios de DNS pueden tardar en propagarse. Vuelve a intentarlo más tarde. **No borres** ese registro TXT después de verificar: Google comprueba periódicamente que siga ahí, y si desaparece puedes perder la verificación.

### Opción B: archivo HTML (para prefijo de URL)

Google te da un archivo con un nombre como **google1234abcd.html**. Tienes que subirlo a la raíz de tu web para que se pueda abrir en **https://minegocio.com/google1234abcd.html**. La ayuda de Google insiste en dos detalles: usa el archivo **exactamente como lo descargaste**, sin cambiarle nada, y comprueba que se abre en el navegador antes de tocar *Verificar*. Este método sirve para propiedades de prefijo de URL, no para las de dominio.

Si tu web la hizo una herramienta de IA y la publicaste en un hosting, pídele a la misma IA: «¿Dónde pongo un archivo para que se sirva en la raíz del dominio?». En la mayoría de los proyectos modernos es la carpeta **public**.

### Opción C: etiqueta HTML

Google te da una línea que empieza con **&lt;meta name="google-site-verification"**. Hay que pegarla dentro de la sección **&lt;head&gt;** de la página de inicio. Muchos constructores de webs tienen un campo especial para esto en la configuración de SEO; búscalo antes de editar código.

**Consejo:** si puedes, agrega más de un método. La propia ayuda de Google lo sugiere: si un día alguien cambia la plantilla y se pierde la etiqueta, el otro método mantiene la verificación.

## Paso 3: envía el mapa del sitio (sitemap)

El **sitemap** es un archivo que lista las páginas de tu web para que Google las encuentre más fácil. Casi todas las webs modernas lo generan solas en una dirección como **https://minegocio.com/sitemap.xml**.

1. Abre esa dirección en el navegador. Si ves una lista de enlaces en formato de código, existe.
2. En Search Console, entra a **Sitemaps** en el menú de la izquierda.
3. Escribe **sitemap.xml** y toca **Enviar**.
4. Vuelve en unos días: el estado debería decir **Correcto** y mostrar cuántas páginas encontró.

Si el sitemap no existe, pídele a tu herramienta de IA que lo cree. Un prompt sencillo:

```
Mi web está en [dirección] y está hecha con [herramienta o tecnología].
Necesito un sitemap.xml que liste todas las páginas públicas con su
dirección completa con https. Explícame dónde ponerlo para que se
abra en [dirección]/sitemap.xml y cómo se actualiza cuando agregue
páginas nuevas.
```

## Paso 4: pide que Google revise una página nueva

Cuando publicas una página nueva (por ejemplo, un servicio nuevo o un artículo), Google la descubrirá tarde o temprano. Si quieres acelerar el proceso:

1. Copia la dirección completa de la página.
2. Pégala en la barra de **Inspeccionar URL** que está arriba de todo en Search Console.
3. Search Console te dice si la URL **está en Google** o **no está en Google**.
4. Si no está, toca **Solicitar indexación**.

Tres advertencias:

- **Pedir la indexación no garantiza que Google la muestre.** Solo le avisas que existe.
- **Hay un límite diario** de solicitudes. Úsalo para páginas importantes, no para cada cambio de coma.
- **No la pidas una y otra vez** para la misma página: no acelera nada.

## Paso 5: lee el informe de Rendimiento

Aquí está lo más útil para un dueño de negocio. El informe de **Rendimiento** (*Performance*) muestra, por defecto, los últimos tres meses. Según la ayuda de Google, tiene cuatro números principales:

- **Clics:** cuántas veces alguien hizo clic en tu web desde los resultados de Google.
- **Impresiones:** cuántas veces apareció tu web en los resultados.
- **CTR:** el porcentaje de impresiones que terminaron en clic (clics divididos entre impresiones).
- **Posición media:** la posición promedio del resultado más alto de tu web. La posición 1 es la primera.

Debajo del gráfico hay una tabla con pestañas. Las dos que más te sirven:

- **Consultas:** las búsquedas que hicieron que tu web apareciera. Google muestra las más frecuentes y oculta las muy raras para proteger la privacidad de las personas.
- **Páginas:** qué páginas de tu web aparecieron y recibieron clics.

### Cómo interpretar lo que ves

| Lo que ves | Lo que probablemente significa | Qué hacer |
|---|---|---|
| Muchas impresiones, pocos clics | Apareces, pero tu título o descripción no convencen | Mejora el título y la descripción de esa página |
| Posición media entre 8 y 20 | Estás cerca de la primera página | Amplía esa página con lo que el cliente busca |
| Consultas con tu ciudad o barrio | Google te asocia con tu zona | Refuerza esa zona en la página de servicio |
| Consultas que no tienen que ver | Tu texto confunde a Google | Aclara de qué trata la página |
| Cero impresiones después de semanas | Google aún no muestra tu web | Revisa el informe de Páginas |

Google recomienda, en general, prestar más atención a las impresiones y los clics que a la posición, porque la posición es un promedio y cambia según quién busca y desde dónde.

### Un ejemplo para entenderlo

Imagina una barbería de Kendall. En el informe de Rendimiento de los últimos 28 días ve la consulta «barbería cerca de mí kendall» con 120 impresiones, 3 clics y posición media 11. ¿Qué dice eso?

- **120 impresiones:** la gente busca eso y Google ya muestra la web.
- **3 clics:** muy pocos para tantas impresiones (CTR de 2.5 %).
- **Posición 11:** está al principio de la segunda página o al final de la primera, según el diseño del resultado.

Acciones concretas: reescribir el título de la página de inicio para que diga «Barbería en Kendall» con claridad, poner en la descripción algo que invite al clic (horarios, sin cita, reservas por WhatsApp) y agregar a la página una sección con la zona exacta y cómo llegar. Si tu web es de una barbería, la guía para [crear la página web de una barbería o salón con IA](/guias/pagina-web-barberia-salon-con-ia) tiene el contenido que conviene incluir.

Un mes después, el dueño vuelve a mirar la misma consulta. Si las impresiones se mantienen y los clics suben, el cambio funcionó.

## Paso 6: revisa el informe de Páginas (indexación)

En el menú, busca **Indexación** y después **Páginas**. Ese informe divide tus páginas en dos grupos: las que Google **indexó** (puede mostrarlas) y las que **no indexó**, con el motivo.

Los motivos más comunes para una web pequeña, y qué hacer:

- **Descubierta: actualmente sin indexar.** Google sabe que existe pero todavía no la revisó. En una web nueva es normal; espera unas semanas y asegúrate de que otras páginas de tu web la enlacen.
- **Rastreada: actualmente sin indexar.** Google la revisó y decidió no mostrarla por ahora. Suele pasar con páginas muy cortas o muy parecidas a otras. Mejora su contenido para que responda algo concreto.
- **Página alternativa con etiqueta canónica adecuada.** Es una versión duplicada (por ejemplo, con y sin www) y Google muestra la principal. Normalmente está bien.
- **Excluida por la etiqueta «noindex».** La página le dice a Google que no la muestre. Si es una página que sí quieres en Google, pide a tu IA que quite el *noindex*. Este error es frecuente en webs que estuvieron en modo de prueba antes de publicarse.
- **No se ha encontrado (404).** La dirección no existe. Si era una página vieja, puedes redirigirla a la nueva.

Si tu web es nueva, no te alarmes por ver más páginas sin indexar que indexadas durante las primeras semanas. Lo importante es que las páginas clave (inicio, servicios, contacto) terminen en el grupo de indexadas.

## Otros informes que conviene conocer

- **Experiencia y Core Web Vitals:** mide si tus páginas cargan rápido y se ven bien en el teléfono. En webs pequeñas puede tardar en mostrar datos porque necesita visitas suficientes.
- **Seguridad y acciones manuales:** si aquí aparece algo, es urgente. Indica que Google detectó un problema de seguridad o una práctica contra sus normas. En una web legítima casi nunca aparece nada; si ves un aviso, pide ayuda a quien te hizo la web.
- **Enlaces:** qué otras webs enlazan a la tuya. Útil para saber si tu cámara de comercio o un directorio local te enlaza.

## Qué mirar según tu tipo de negocio

Los informes son los mismos para todos, pero cada rubro tiene sus propias señales. Estas son las que conviene vigilar en los cuatro tipos de negocio para los que tenemos prompts.

### Restaurantes

Las búsquedas de un restaurante suelen combinar comida y lugar: «comida cubana en Hialeah», «tacos cerca de mí», «restaurante para cumpleaños en Doral». En la pestaña **Consultas**, fíjate en:

- **Platos o tipos de comida** que aparecen con impresiones pero que tu web casi no menciona. Si la gente te encuentra por «mofongo» y tu menú en la web es una foto sin texto, Google tiene poco que leer.
- **La palabra «menú».** Si aparece con muchas impresiones y pocos clics, revisa que tu página del menú tenga un título claro y que el menú esté en texto, no solo en imagen.

Si tu web todavía no tiene el menú editable, el prompt de [menú de restaurante editable](/prompts/restaurantes/menu-restaurante-editable) te ayuda a crearlo.

### Contratistas (techos, plomería, aire acondicionado, remodelación)

Aquí las búsquedas mezclan servicio, urgencia y zona: «reparación de techo Miami», «plomero de emergencia 24 horas», «instalación de aire acondicionado precio». Vigila:

- **Las ciudades y barrios** que aparecen. Si recibes impresiones de zonas que no atiendes, tu web puede estar confundiendo a Google sobre tu área de servicio.
- **Las palabras de urgencia** («emergencia», «hoy», «24 horas»). Si apareces por ellas, tu página debe dejar claro si de verdad atiendes emergencias y cómo contactarte rápido.

El prompt de [servicios y zonas para contratistas](/prompts/contratistas/servicios-zonas-contratista) organiza esa información en la web.

### Inmobiliarias y agentes

Las búsquedas suelen incluir el tipo de propiedad, la zona y el idioma: «realtor que hable español en Broward», «casas en venta en Pembroke Pines», «cómo comprar casa en Florida». Fíjate en:

- **Consultas informativas** («cómo», «qué necesito», «cuánto cuesta»). Son oportunidades para crear guías que respondan esas preguntas y atraigan a compradores antes de que elijan agente.
- **Tu nombre.** Muchos clientes buscan al agente por su nombre después de conocerlo. Debes aparecer primero.

La guía para [crear la página web de un realtor en Florida con IA](/guias/pagina-web-realtor-florida-con-ia) explica qué páginas conviene tener.

### Barberías y salones

Predominan las búsquedas con «cerca de mí» y con el nombre del barrio. Vigila:

- **Servicios concretos** («fade», «diseño de cejas», «keratina») que aparecen con impresiones. Si un servicio trae impresiones pero no tiene su propia sección en la web, agrégala.
- **Las búsquedas de horario** («abierto domingo», «sin cita»). Si apareces por ellas, pon el horario visible arriba en la página.

## Si cambias de dominio o rediseñas la web

Muchos negocios que crean su web con IA empiezan con una dirección provisional y luego pasan a su propio dominio, o rehacen la web completa con otra herramienta. En esos momentos, Search Console es tu red de seguridad:

1. **Antes del cambio, exporta los datos de Rendimiento** de los últimos meses. Así sabrás qué páginas y qué búsquedas te traían visitas.
2. **Haz una lista de las direcciones viejas que reciben clics.** Cada una debería llevar a la página nueva equivalente con una **redirección 301**. Pídele a tu IA: «Tengo estas direcciones viejas y estas nuevas. Configura redirecciones 301 para que cada vieja lleve a su equivalente».
3. **Si cambias de dominio, crea también la propiedad del dominio nuevo** y envía su sitemap. Conserva la propiedad del viejo para seguir viendo los datos.
4. **Durante las semanas siguientes, revisa el informe de Páginas** en la propiedad nueva y mira si aparecen errores 404.
5. **Compara los clics** del mes posterior con los del mes anterior al cambio. Una bajada pequeña al principio es normal; una caída fuerte que no se recupera indica que algo quedó mal redirigido.

El error más caro en un rediseño es borrar páginas que traían clientes sin redirigirlas. Con los datos de Search Console a mano, se evita.

## La rutina de 15 minutos al mes

No hace falta entrar todos los días. Una vez al mes, con un café:

1. **Rendimiento, últimos 28 días, comparado con los 28 anteriores.** ¿Suben o bajan los clics y las impresiones? Anota los dos números en una hoja.
2. **Pestaña Consultas, ordenada por impresiones.** Mira las 10 primeras. ¿Hay alguna con posición entre 8 y 20? Es tu oportunidad del mes.
3. **Pestaña Páginas.** ¿Qué página trae más clics? ¿Tiene un botón claro para llamar o escribir por WhatsApp?
4. **Indexación, Páginas.** ¿Alguna página importante salió del grupo de indexadas?
5. **Correo de avisos.** Revisa que no haya mensajes de Search Console sin leer.

Al terminar, elige **una sola acción** para el mes: mejorar un título, ampliar una página o crear una página nueva para una consulta que no tienes cubierta. Una acción bien hecha por mes vale más que diez cambios apurados.

## Usa la IA para interpretar los datos

Search Console permite exportar los datos a una hoja de cálculo (botón **Exportar** en el informe de Rendimiento). Puedes pegar las consultas y las páginas en tu asistente de IA con este prompt:

```
Soy dueño de [tipo de negocio] en [ciudad]. Te paso los datos de Google
Search Console de los últimos 28 días: consultas con clics, impresiones,
CTR y posición media. Quiero que:
1) Me digas qué 3 consultas tienen más oportunidad (muchas impresiones,
   posición entre 8 y 20 o CTR bajo).
2) Para cada una, me propongas un título de página de menos de 60
   caracteres y una descripción de menos de 155.
3) Me digas si conviene mejorar una página existente o crear una nueva.
No inventes datos que no estén en la tabla.
[pega aquí los datos]
```

La última línea importa: pídele siempre que no invente cifras. La IA puede ayudarte a ver patrones, pero los números los pone Search Console.

## Errores comunes de los dueños de negocio

1. **Verificar con la cuenta de un empleado o de la agencia.** Si se van, pierdes el acceso. Verifica con la cuenta del negocio y, si necesitas, dales acceso como usuarios.
2. **Borrar el registro TXT o la etiqueta después de verificar.** Google lo comprueba periódicamente.
3. **Esperar resultados la primera semana.** Search Console puede tardar días en mostrar datos, y una web nueva tarda en ganar impresiones.
4. **Obsesionarse con la posición media.** Es un promedio. Mira la tendencia de clics e impresiones.
5. **Pedir la indexación de todo cada día.** Hay un límite diario y no acelera nada.
6. **Ignorar las búsquedas con el nombre del negocio.** Si la gente te busca por tu nombre y no apareces primero, revisa tu título y tu Perfil de Empresa.
7. **No revisar el *noindex* al salir del modo de prueba.** Es una de las causas más comunes de una web que «no aparece en Google».

## Cómo encaja con el resto de tu presencia en Google

Search Console es una pieza. Para que un negocio local aparezca bien en Google necesitas también:

- Una web con el contenido que tu cliente busca: lo explicamos en [qué debe tener la web de un negocio local](/guias/que-debe-tener-la-web-de-un-negocio-local).
- Un buen trabajo de SEO local: la guía de [SEO local para la página web de tu negocio](/guias/seo-local-pagina-web-negocio) tiene un plan de 90 días.
- Un Perfil de Empresa completo y con reseñas.
- Evitar los errores técnicos más frecuentes de las webs hechas con IA, que repasamos en [errores al crear una web con IA](/guias/errores-al-crear-una-web-con-ia).

## Glosario rápido

Search Console usa palabras en inglés o traducciones técnicas. Estas son las que más vas a ver:

- **Propiedad:** cada web que das de alta en Search Console.
- **Rastrear (*crawl*):** cuando el robot de Google visita una página para leerla.
- **Indexar (*index*):** cuando Google guarda la página en su índice y puede mostrarla en los resultados.
- **Sitemap:** el archivo con la lista de páginas de tu web.
- **Canónica:** la versión principal de una página cuando hay varias parecidas.
- **Noindex:** una instrucción que le pide a Google que no muestre una página.
- **Consulta (*query*):** lo que la persona escribió en Google.
- **Impresión:** cada vez que tu web apareció en los resultados.
- **CTR:** el porcentaje de impresiones que terminaron en clic.

## Preguntas frecuentes

### ¿Search Console cuesta dinero?

No. Es una herramienta gratuita de Google para los dueños de sitios web.

### ¿Cuánto tarda en mostrar datos?

Depende. La verificación puede ser inmediata o tardar si usas DNS. Los datos de rendimiento empiezan a aparecer después, y una web nueva puede tardar semanas en acumular impresiones. Ten paciencia las primeras semanas.

### ¿Qué hago si dice que mi página «no está en Google»?

Primero revisa que la página se abra bien y que no tenga una etiqueta *noindex*. Después usa **Solicitar indexación** una vez y asegúrate de que otras páginas de tu web la enlacen. Si después de unas semanas sigue sin indexar, mejora su contenido.

### ¿Tengo que crear una propiedad de dominio o de prefijo de URL?

Si puedes entrar al panel de tu dominio, la de dominio es la más completa. Si no, usa prefijo de URL con la dirección exacta que usa tu web.

### ¿Puedo dar acceso a mi diseñador o a mi agencia?

Sí. En la configuración de la propiedad puedes agregar usuarios con permisos. Así mantienes tú la propiedad y ellos pueden trabajar.

### ¿Cuánto tiempo guarda los datos?

Según la ayuda de Google Analytics sobre la integración con Search Console, Search Console conserva los datos de los últimos 16 meses. Si quieres un historial más largo, exporta un resumen cada mes a tu hoja.

## Resumen

- Search Console te dice si Google ve tu web, cómo te encuentran y si hay problemas.
- Crea una propiedad de **dominio** si puedes; verifica con **DNS** y no borres el registro.
- Envía el **sitemap** y pide la indexación solo de las páginas importantes.
- Lee **Rendimiento** una vez al mes: busca consultas con muchas impresiones y posición entre 8 y 20.
- Revisa **Indexación** para que tus páginas clave estén en Google.
- Elige **una acción por mes** y mide el resultado al mes siguiente.

## Fuentes

- Ayuda de Google Search Console. [Agregar una propiedad de sitio web](https://support.google.com/webmasters/answer/34592?hl=es).
- Ayuda de Google Search Console. [Verificar la propiedad del sitio](https://support.google.com/webmasters/answer/9008080?hl=es).
- Ayuda de Google Search Console. [Informe de rendimiento (resultados de búsqueda)](https://support.google.com/webmasters/answer/7576553?hl=es).
- Ayuda de Google Analytics. [Informe de consultas de Search Console](https://support.google.com/analytics/answer/13682862?hl=es).
