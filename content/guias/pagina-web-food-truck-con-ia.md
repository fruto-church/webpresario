---
title: "Página web para food truck con IA: guía y prompt"
h1: "Página web para food truck con IA: ubicación, horario, pedidos y prompt listo"
description: "Crea con IA la web de tu food truck: paradas y horario que cambian cada semana, menú corto, pedidos, catering, QR en el camión, prompt completo y pruebas."
date: "2026-12-17"
sector: "restaurantes"
---

Jueves, seis y veinte de la tarde. Una persona que probó tus tacos en una feria busca el nombre de tu camión para cenar. Encuentra una publicación del martes que dice «¡hoy estamos en Sunrise!», un menú en foto y un horario de cuando empezaste. No sabe si hoy sales. Tampoco va a escribirte para preguntar: tiene hambre y hay una pizzería a dos calles que no se mueve.

Ese es el problema particular de un food truck. El cliente ya quiere comprarte y no sabe dónde estás. Una web bien hecha lo resuelve con un solo enlace que siempre dice la verdad: dónde está el camión hoy, hasta qué hora y qué queda en el menú.

La IA construye esa página en una tarde. El reto es otro: que un martes de lluvia puedas cambiar la parada desde el teléfono, en un minuto, sin romper nada. Si eso falla, la web envejece en dos semanas y hace más daño que no tenerla. Aquí tienes:

- Cómo guardar las **paradas como datos**, para que la web sepa sola si estás abierto, si cierras pronto o cuál es la próxima salida.
- Un menú corto que se puede marcar como **agotado**.
- Las cuentas para aceptar **pedidos por adelantado** sin ahogar la plancha.
- La página de **eventos y catering**, con los datos que hay que pedir.
- Qué revisar en **Florida**, en **Google** y en el **código QR** del camión.
- Un **prompt completo**, otro de revisión, una semana resuelta como ejercicio y una lista de pruebas.

## En qué se diferencia de la web de un restaurante

Ya tenemos una guía general para [hacer la página web de un restaurante con IA](/guias/como-hacer-pagina-web-restaurante-con-ia): cómo escribir los platos, hacer las fotos, montar el botón de WhatsApp y publicar. Todo eso también te sirve y no lo vamos a repetir. Lo que sigue es lo que un local con puerta no necesita y un camión sí.

| Pregunta del cliente | Restaurante con local | Food truck |
|---|---|---|
| ¿Dónde están? | Una dirección que casi nunca cambia | Una parada distinta según el día |
| ¿Están abiertos? | El horario de la semana | La parada de hoy, si no se canceló |
| ¿Qué hay? | La carta completa | Pocos platos, y algunos se acaban |
| ¿Me lo apartan? | Reserva o pedido | Hora de recogida, si la plancha da abasto |
| ¿Vienen a mi evento? | A veces | Una parte importante del negocio |

De la tabla sale el orden de tu portada: primero **dónde y hasta cuándo**, luego el menú, luego cómo pedir y, aparte, los eventos. La historia del camión, que tanto les gusta a las herramientas de IA para abrir la página, va al final.

### Las páginas que necesitas

Para empezar bastan tres:

1. **Inicio**, con la parada de hoy, las próximas, el menú y cómo pedir.
2. **Eventos y catering**, con su propio formulario. Quien organiza una boda no quiere saber dónde estás el jueves, y quien tiene hambre no quiere leer sobre bodas.
3. **Contacto y preguntas**, con alérgenos, formas de pago y privacidad.

No hagas una página por cada ciudad donde paras. Salen casi iguales, no ayudan a nadie y mantenerlas al día es imposible.

## La hoja del camión: llénala antes de abrir la IA

Lo que no escribas aquí, la herramienta lo rellenará con algo que suena bien y es falso. El ejemplo es de un negocio ficticio, «La Brasa Rodante».

| Dato | Tu respuesta | Ejemplo inventado |
|---|---|---|
| Nombre, igual que en el camión | [ ] | La Brasa Rodante |
| Qué cocinas, en una frase | [ ] | Pinchos y arepas a la brasa |
| Zona donde te mueves | [ ] | Broward: Sunrise, Plantation, Davie, Weston |
| Paradas que se repiten | [ ] | Martes de oficinas, jueves en la cervecería |
| Quién cambia la parada y desde dónde | [ ] | Marta, desde su teléfono |
| Cómo se pide | [ ] | En la ventanilla; por WhatsApp para recoger |
| Formas de pago reales | [ ] | Tarjeta y efectivo |
| Eventos que aceptas y los que no | [ ] | De 40 a 150 personas; nada fuera de Broward |
| Qué haces si llueve | [ ] | Se decide dos horas antes y se avisa en la web |

La fila que decide el éxito es la cuarta: **quién cambia la parada y desde dónde**. Si la respuesta es «mi sobrino, cuando puede», la web estará mal la mitad de los días. Tiene que ser alguien que esté en el camión, con un teléfono y un método de un minuto.

## La ubicación que cambia: trata cada parada como un dato

El error más común es escribir la ubicación como texto suelto: «Esta semana estaremos en Sunrise y Plantation». La semana que viene esa frase es mentira, y la página no tiene manera de darse cuenta.

La solución es guardar cada parada como una fila con campos fijos. Con esas filas, la web hace sola tres cosas: calcula si estás abierto ahora, enseña la próxima salida y esconde las que ya pasaron.

```
fecha | inicio | fin | lugar | direccion | mapa | estado | nota
2027-01-14 | 17:30 | 21:00 | Cervecería (nombre) | [DIRECCIÓN] | [ENLACE] | confirmada | Entrada por el estacionamiento
2027-01-15 | 18:00 | 00:30 | Noche de música | [DIRECCIÓN] | [ENLACE] | confirmada |
2027-01-16 | 16:00 | 20:00 | Evento privado | | | privado |
2027-01-17 | 12:00 | 17:00 | Mercado | [DIRECCIÓN] | [ENLACE] | por confirmar | Avisamos el sábado
```

El campo que casi nadie pide es **estado**. Con cinco valores cubres la vida real:

- **Confirmada:** se muestra normal.
- **Por confirmar:** se muestra con esas palabras. Es preferible a callarlo o a darlo por hecho.
- **Cambiada:** el lugar o la hora son nuevos, y la nota explica qué cambió.
- **Cancelada:** sigue visible hasta que termine su horario, tachada y con el motivo. Si la borras, quien la vio ayer pensará que la página falla y se presentará igual.
- **Privado:** dice «Evento privado», sin dirección ni nombre del cliente.

### Dónde vive esa lista

Hay tres maneras, y conviene elegir la más simple que de verdad vayas a usar.

| Método | Ventaja | Cuidado |
|---|---|---|
| Panel de la herramienta con la que hiciste la web | Todo en un sitio y con contraseña | Comprueba que se maneja bien desde el teléfono |
| Hoja de cálculo conectada a la web | Se edita rápido, también entre dos personas | Nada privado en esa hoja: puede acabar siendo pública |
| Lista dentro del código, que cambias pidiéndoselo a la IA | Sin piezas extra | Cada cambio obliga a volver a publicar |

La tercera sirve para una agenda que se repite. Si cancelas a menudo por el tiempo, elige una de las dos primeras. Y haz una prueba antes de decidirte: de pie, con una mano y con datos móviles, cambia una parada. Si tardas más de un minuto, no lo harás un viernes con fila.

Con la hoja de cálculo hay un detalle que confunde. Entre que la cambias y la web se entera puede pasar un rato, porque algunas conexiones guardan una copia temporal. Mide ese retraso el primer día y anótalo.

### Las reglas que la IA olvida

Cuando pides «muestra si está abierto», la herramienta suele hacer algo que funciona de día y falla de noche. Pide esto de forma expresa:

- **Zona horaria fija del negocio.** En la mayor parte de Florida es la del este, *America/New_York*. El extremo oeste del estado usa la hora central. Si la web usa la hora del teléfono, un turista con el reloj de otra zona verá «Cerrado» con la plancha encendida.
- **Paradas que cruzan la medianoche.** Si cierras a las 00:30, a las 00:10 sigues abierto, aunque ya sea otro día.
- **Nada de paradas viejas.** Cuando pasa la hora de fin, la fila desaparece de la lista pública.
- **Un texto para cuando no hay nada.** «Todavía no hay paradas publicadas para esta semana» es digno. Un hueco en blanco parece una avería.
- **Fecha de actualización visible.** «Actualizado el jueves a las 3:10 p. m.» da más confianza que cualquier eslogan. Tiene que salir del cambio real, no de la fecha en que alguien abre la página.
- **La fecha completa.** «Viernes 15 de enero», no solo «viernes».

Pide también un enlace de mapa por parada y no un mapa incrustado: carga antes con mala señal y abre la aplicación que la persona ya usa. En eventos grandes, la dirección del recinto no basta. Añade la referencia: «junto a la entrada norte, al lado del escenario».

### La regla del camino: primero la web

Cuando algo cambie, sigue siempre el mismo orden:

1. Cambia la parada en la web.
2. Ábrela en el teléfono y comprueba que se ve bien.
3. Publica en tus redes el cambio, **con el enlace de la web**.
4. Corrige el perfil de Google si el cambio le afecta.

Así la web es la fuente y las redes son el altavoz. Al revés acabas con cuatro versiones distintas. Ten guardados estos mensajes:

> **Cambio de lugar:** «Hoy no estamos en [LUGAR A]. Nos movimos a [LUGAR B], de [HORA] a [HORA]. Mapa y menú: [ENLACE]».
>
> **Cancelación:** «Hoy no salimos por [MOTIVO]. La próxima parada es el [FECHA] en [LUGAR]. Perdón por la vuelta: [ENLACE]».
>
> **Nos quedamos sin comida:** «Se acabó por hoy en [LUGAR]. Cerramos a las [HORA]. Mañana: [LUGAR Y HORA]».

## Menú corto: pocos platos, bien explicados

La carta de un camión se lee de pie, con sol y con gente detrás. En la web ocurre algo parecido. Una lista corta se decide antes y, de paso, alivia la cocina.

Para cada plato guarda: nombre, una línea con lo que lleva, precio, alérgenos que conoces y un campo de disponibilidad con tres valores: **disponible, agotado hoy, no está en esta parada**. El último es propio de los camiones. Si a los eventos llevas media carta, la web no debería prometer la otra media.

Que «agotado» se vea con la palabra, no solo con el plato en gris: hay quien no distingue los tonos, y a pleno sol no los distingue nadie. Y que al día siguiente el plato no siga agotado por olvido. Puedes pedir que la marca venza sola al terminar la parada.

Si empiezas de cero, el [prompt de menú fácil de editar](/prompts/restaurantes/menu-restaurante-editable) separa los platos del diseño. Añádele el campo de disponibilidad y listo. Dos cuidados más:

- **Precios.** Publica el que cobras en la ventanilla. Si en ciertos eventos cambia, dilo: «En ferias los precios pueden ser distintos; mira la pizarra».
- **Alérgenos.** En un espacio tan pequeño es difícil evitar el contacto entre ingredientes. No escribas «apto para alérgicos». Di qué lleva cada plato, qué comparte superficie y que pregunten antes de pedir.

Sobre las fotos: tres o cuatro platos, el camión entero y la ventanilla. La del camión tiene más trabajo del que parece, porque es lo que la persona buscará en un estacionamiento lleno. La guía de [fotos con el celular](/guias/fotos-para-la-web-de-tu-negocio-con-el-celular) explica cómo hacerlas y reducirlas.

## Pedidos: hasta dónde llegar

Un botón de pedir no es una obligación. Es un compromiso con alguien que va a llegar a una hora.

| Forma | Cuándo conviene | Qué puede salir mal |
|---|---|---|
| Solo en la ventanilla | Fila corta o equipo de una persona | Nada; dilo en la web con claridad |
| WhatsApp para recoger | Pocos pedidos por adelantado | Nadie lee los mensajes durante el servicio |
| Sistema de pedidos con pago | Volumen constante y menú estable | Acepta más de lo que la plancha puede sacar |
| Aplicación de reparto | Parada fija durante horas | El repartidor va a la parada de ayer |

Si usas una aplicación o un sistema de pedidos, la dirección y las horas también viven allí. Súmalo a la regla del camino o recibirás pedidos para un estacionamiento vacío.

### Cuántos pedidos por adelantado caben: ejercicio resuelto

Los números son **inventados**; cámbialos por los tuyos. Un camión abre tres horas, de 11:00 a 14:00, y saca 40 platos por hora.

- Capacidad total: 40 × 3 = **120 platos**.
- La fila suele pedir unos **75 platos**: 38 entre las 12:00 y la 1:00, y 37 en las otras dos horas.

Una cuenta rápida diría que sobran 120 − 75 = 45 platos y que se pueden vender por adelantado. Pero mira la hora fuerte: caben 40 y la fila ya pide 38. Quedan 2. Cualquier pedido programado para las 12:30 retrasa a todos.

En las dos horas flojas la capacidad es 80. Resta los 37 de la fila y un 10 % de margen para imprevistos, que son 8: quedan **35 platos**. Repartidos en ocho franjas de 15 minutos, 35 ÷ 8 = 4,4. Redondea hacia abajo: **4 platos por franja**, 32 en total.

La regla para la web queda así: pedidos por adelantado de 11:00 a 12:00 y de 1:00 a 2:00, con un máximo de 4 platos por franja. Fíjate en que se cuentan **platos**, no pedidos. Un solo pedido de una oficina puede llenar dos franjas.

Un formulario que abre WhatsApp no puede comprobar ese cupo por sí solo, porque no sabe qué pidieron los demás. En ese caso el texto del botón debe ser «Solicitar hora de recogida», y el pedido vale cuando tú contestas. Si quieres que la web lo bloquee sola, necesitas un sistema de pedidos que guarde las franjas.

### El mensaje que llega completo

```
Hola, quiero recoger un pedido.
Parada: [LUGAR Y FECHA]
Hora que prefiero: [HORA]
Pedido: [CANTIDAD Y PLATO]
Alergias: [SÍ/NO, CUÁL]
Nombre: [NOMBRE]
Entiendo que está confirmado cuando me respondan.
```

La línea de la parada evita el clásico cliente que pide para Plantation cuando estás en Davie. Haz que la web la rellene con la parada activa. El [prompt de contacto con WhatsApp](/prompts/restaurantes/contacto-whatsapp-restaurante) trae la base del botón, y en la guía del [botón de WhatsApp](/guias/boton-whatsapp-pagina-web) está el formato del enlace.

Queda la pregunta incómoda: ¿quién contesta con la plancha llena? Decide una persona y un momento, por ejemplo antes de abrir y cada media hora. Si no es posible, apaga el botón durante el servicio y dilo. En ForgeFlow hay un artículo sobre [WhatsApp en restaurantes](https://www.forgeflowagency.com/blog/whatsapp-restaurantes-doral.html) que separa las preguntas que se pueden responder solas de las que necesitan a una persona; está pensado para locales con mesas, pero la división te sirve.

## Eventos y catering: una página aparte

Aquí llega un cliente distinto. No tiene hambre ahora. Tiene una fecha, un grupo, un presupuesto y miedo a que el camión no aparezca. Además, «evento» significa dos cosas, y tu web debe separarlas:

- **Evento público:** una feria donde cada persona paga lo suyo. Va en la lista de paradas.
- **Evento privado:** una empresa o una familia contrata el camión. Va en la página de catering, con formulario.

La página de eventos responde en este orden: qué tipo de evento atiendes, zona, mínimo y máximo de personas, qué incluye el servicio, qué necesitas en el sitio, cómo se reserva y qué pasa si se cancela.

**Lo que necesitas en el sitio** ahorra más problemas que ninguna otra sección: un espacio plano para el camión, altura libre de ramas y cables, acceso para entrar y salir, si hay corriente o usas generador, quién recoge la basura y quién consigue el permiso del lugar. Pon tus medidas reales. Si las dejas a la IA, se las inventa.

### El formulario de eventos

Pide solo lo que te permite dar un precio orientativo:

1. Fecha y horas de servicio.
2. Ciudad y tipo de lugar: casa, oficina, parque, recinto.
3. Número aproximado de personas.
4. Quién paga: el anfitrión o cada invitado.
5. Platos que le interesan y alergias conocidas.
6. Nombre, teléfono y correo.

El botón debería decir «Pedir cotización», nunca «Reservar». Una fecha se ocupa cuando hay un acuerdo por escrito y, si lo pides, un depósito. Para los textos de envío y de error, usa la guía del [formulario de cotización](/guias/formulario-de-contacto-cotizacion-web-con-ia).

La primera respuesta puede salir de esta plantilla:

> «Hola, [NOMBRE]. Gracias por pensar en nosotros para el [FECHA]. Para [NÚMERO] personas en [CIUDAD] podemos ofrecer [OPCIÓN]. El total estimado es [PRECIO] e incluye [LISTA]; no incluye [LISTA]. La fecha queda apartada cuando firmemos el acuerdo y recibamos el depósito de [CANTIDAD]. ¿El lugar tiene entrada para un camión de [LARGO] por [ALTO]?»

Una cotización que se queda sin respuesta no siempre es un no. Los organizadores comparan, consultan con otra persona y se olvidan. Apunta la fecha de un segundo mensaje; la guía de [cotización y seguimiento](/guias/cotizacion-con-ia-y-seguimiento-de-clientes) propone un calendario.

## Florida: qué dice el DBPR y qué no debe prometer tu web

En Florida, la División de Hoteles y Restaurantes del DBPR, el departamento que regula negocios y profesiones, publica una guía para los vehículos que venden comida. Los llama *mobile food dispensing vehicles* o MFDV. Esto es lo que explica y tiene relación con tu web y tu operación:

- La licencia de MFDV permite circular **por todo el estado**, y el menú se limita a lo que el equipo del vehículo puede preparar.
- Con esa licencia también se puede ofrecer catering y trabajar en eventos temporales de uno a tres días sin pagar las tarifas adicionales de evento temporal.
- El agua limpia se carga y la residual se descarga en un lugar **comercial, no residencial**, que puede ser una cocina de apoyo (*commissary*) u otro sitio comercial adecuado. La guía prevé excepciones.
- La revisión de planos se exige, entre otros casos, a un vehículo que la división nunca ha licenciado, que lleva más de 18 meses cerrado o que se ha remodelado.
- Hay una inspección antes de abrir, y la comida no se guarda ni se prepara en una casa particular.

Ese último punto toca tu texto. Frases que la IA escribe con cariño, como «preparado en la cocina de nuestra casa», pueden describir algo que no está permitido. Si lo que quieres decir es que la receta es familiar, di eso.

La guía no entra en las reglas de cada ciudad, condado o propietario. Antes de publicar una parada, pregunta allí si se puede vender y qué papeles piden. Y lee la guía actual completa, enlazada al final, porque los requisitos y las tarifas cambian. Esto no es asesoría legal.

¿Conviene mostrar la licencia en la web? Si un organizador de eventos te la pide siempre, escribe el número tal como aparece en tu documento. No dejes que la IA componga sellos de «aprobado» ni logotipos oficiales.

## Google: aparecer sin una dirección fija

Muchas personas buscarán el nombre de tu camión y mirarán el recuadro de Google antes que tu web. Las directrices de Google para representar un negocio dicen que la dirección o la zona de servicio deben ser **precisas**, que no valen los apartados postales y que una empresa que atiende en la zona del cliente debe ocultar su dirección comercial y tener **un solo perfil** para su ubicación central, con una zona designada.

En la página que consultamos no hay una regla propia para food trucks. Por eso, en lugar de copiar lo que hace otro camión, revisa con calma cómo encaja el tuyo. Tres cosas sí puedes evitar desde hoy:

- **Crear un perfil por cada parada.** Que aparques allí los jueves no la convierte en una sucursal.
- **Poner la dirección de un cliente o de un estacionamiento** como si fuera tu local.
- **Dejar un horario fijo que no cumples.** Google indica que algunos negocios con horarios variables no deberían publicar uno. Si es tu caso, que la descripción y la web digan dónde ver la parada de hoy.

En el campo del sitio web pon la página con las paradas. Para el resto, usa la guía del [perfil de empresa en Google](/guias/perfil-de-empresa-en-google-guia).

En la propia web, ayuda a Google con texto corriente: nombre del camión, tipo de comida y zona en el título; las ciudades donde de verdad paras en un párrafo; los platos escritos. «Arepas y pinchos a la brasa en Broward: dónde estamos hoy» dice más que «Sabor sobre ruedas».

## El QR en el camión: un código que no caduca

El QR enlaza el camión con la web. Lo escanea quien espera en la fila, quien pasa cuando ya cerraste y quien quiere contratarte para una fiesta. Cuatro decisiones:

1. **A dónde lleva.** A una dirección corta de tu dominio, como tucamion.com/hoy. No a una red social ni a un acortador ajeno: si ese servicio cambia o cierra, te quedas con una pegatina inútil.
2. **Qué dice al lado.** «Menú y próxima parada». Un código sin texto no se escanea. Escribe también la dirección debajo, para quien no logra leerlo.
3. **De qué tamaño.** Una regla práctica es que mida al menos la décima parte de la distancia: para leerse a 2 metros, unos 20 centímetros de lado. Pruébalo con varios teléfonos antes de imprimir el definitivo.
4. **Dónde va.** Uno en la ventanilla, a la altura de los ojos, y otro en un lateral o en la parte trasera que quede visible con la ventanilla cerrada. Nada de superficies curvas ni con rejilla.

Puedes tener un segundo código para «Contrátanos para tu evento». Dale otra dirección, como tucamion.com/eventos, y colócalo lejos del primero para que no se confundan.

Si quieres saber cuánta gente llega desde el camión, añade etiquetas al enlace del código, por ejemplo ?utm_source=qr&utm_medium=camion. La guía de [Google Analytics 4](/guias/google-analytics-4-medir-clientes-web-negocio) explica dónde verlas.

## Prompt listo para la web del food truck

Copia el texto, cambia lo que está entre corchetes y pega tu hoja del camión, el menú y las paradas. Si falta un dato, déjalo con el corchete.

```
Actúa como diseñador web para negocios de comida móviles. Crea la web de mi food truck en español, pensada primero para un teléfono con sol y mala señal.

OBJETIVO
Que cualquiera sepa en cinco segundos dónde está el camión hoy, hasta qué hora y qué puede comer.

DATOS (usa solo estos)
- Nombre: [NOMBRE]
- Comida: [FRASE]
- Zona: [CIUDADES]
- Teléfono y WhatsApp: [TELÉFONO]
- Pago: [FORMAS]
- Redes: [ENLACES]
- Si llueve: [NORMA]

PÁGINAS
1. Inicio
2. Eventos y catering (/eventos)
3. Contacto y preguntas
La dirección corta /hoy debe llevar a la parada de hoy en Inicio.

PARADAS: GUÁRDALAS COMO DATOS, SEPARADAS DEL DISEÑO
Campos: fecha, inicio, fin, lugar, dirección, enlace de mapa, estado, nota.
Estados: confirmada, por confirmar, cambiada, cancelada, privado.
[PEGA TUS PARADAS]
Reglas:
- Usa siempre la zona horaria [America/New_York], no la del visitante.
- Si la hora de fin es menor que la de inicio, la parada termina al día siguiente.
- Arriba, un bloque con uno de estos textos: «Abierto ahora en [LUGAR] hasta las [HORA]», «Hoy abrimos a las [HORA] en [LUGAR]», «Hoy no salimos. Próxima parada: [FECHA, LUGAR, HORA]», «Hoy, evento privado. Próxima parada: [FECHA, LUGAR, HORA]», «Cancelada hoy por [NOTA]. Próxima parada: [FECHA, LUGAR, HORA]» o «Todavía no hay paradas publicadas».
- Una parada cancelada no cuenta como abierta. Muéstrala tachada, con su nota, hasta que pase su hora de fin.
- Una por confirmar lleva siempre esas palabras y nunca aparece como abierta.
- Una privada dice «Evento privado», sin dirección.
- Las paradas terminadas no se muestran.
- Cada parada pública tiene un botón «Cómo llegar» con su enlace.
- Muestra la fecha y la hora de la última actualización real de los datos.

MENÚ: TAMBIÉN COMO DATOS
Campos: nombre, descripción, precio, alérgenos, disponibilidad (disponible / agotado hoy / no está en esta parada).
[PEGA TU MENÚ]
«Agotado» se escribe con la palabra, no solo con color.

PEDIDOS
- Opción que uso: [SOLO VENTANILLA / WHATSAPP PARA RECOGER / ENLACE A MI SISTEMA]
- Si es WhatsApp: formulario con hora, platos, alergias y nombre, que abra el mensaje ya escrito con la parada activa.
- Horas en que acepto pedidos: [HORAS]
- El botón dice «Solicitar hora de recogida» y debajo: «Queda confirmado cuando te respondamos».
- No muestres el botón si no hay una parada confirmada.

EVENTOS Y CATERING
- Tipos de evento, zona, mínimo y máximo: [DATOS]
- Qué incluye y qué no: [LISTAS]
- Qué necesito en el lugar: [MEDIDAS, CORRIENTE, ACCESO]
- Formulario: fecha y horas, ciudad y tipo de lugar, personas, quién paga, platos y alergias, nombre, teléfono y correo.
- Botón: «Pedir cotización». No digas que la fecha está reservada.
- Si el envío falla o no está conectado, dilo. No muestres un éxito falso.

PROHIBIDO
Inventar paradas, precios, medidas, licencias, sellos, reseñas, años de experiencia o premios. Nada de video de fondo, mapas incrustados ni ventanas emergentes.

TÉCNICA
Letra de 16 px o más, contraste alto, botones grandes, etiquetas visibles en los campos, título y descripción propios por página.

AL TERMINAR
1. Lista de datos que faltan.
2. Pasos exactos para cambiar una parada desde el teléfono.
3. Cuánto tarda el cambio en verse.
```

No pidas después «mejórala». Pide una cosa por mensaje: «Cambia solo la parada del viernes a cancelada y dime cómo lo hiciste». Esa frase sirve además para comprobar si el sistema es tan fácil como te prometió. Si prefieres una página única y más sencilla, parte del [prompt de web completa para restaurantes](/prompts/restaurantes/web-completa-restaurante), que ya contempla el camión, y agrégale el bloque de paradas.

## Ejercicio resuelto: una semana de La Brasa Rodante

El negocio y los datos son ficticios. Estas son las paradas de la semana del lunes 11 de enero de 2027:

| Día y horas | Lugar | Estado |
|---|---|---|
| Martes 12, 11:00 a 14:00 | Oficinas, Sunrise | Confirmada |
| Jueves 14, 17:30 a 21:00 | Cervecería, Plantation | Confirmada |
| Viernes 15, 18:00 a 00:30 | Noche de música, Davie | Confirmada |
| Sábado 16, 16:00 a 20:00 | Evento privado | Privado |
| Domingo 17, 12:00 a 17:00 | Mercado, Weston | Por confirmar |

Antes de mirar la solución, tapa la columna derecha y contesta: ¿qué debería decir la portada en cada momento?

| Momento | Qué suele fallar | Respuesta correcta |
|---|---|---|
| Miércoles, 10:00 | Muestra el martes, que ya pasó | Hoy no salimos. Próxima: jueves a las 17:30, Plantation |
| Jueves, 19:00 | Todo bien, es el caso fácil | Abierto ahora en Plantation hasta las 21:00 |
| Jueves, 21:05 | Sigue «abierto» | Próxima: viernes a las 18:00, Davie |
| Sábado, 00:10 | «Cerrado», porque cambió el día | Abierto ahora en Davie hasta las 00:30 |
| Sábado, 13:00 | Publica la dirección privada | Hoy, evento privado. Próxima: domingo, por confirmar |
| Domingo, 17:30 | Repite paradas viejas | Todavía no hay paradas publicadas |

Ahora la complicación. El viernes a las 15:30 empieza a llover y Marta cancela. Cambia el estado a «cancelada» y escribe en la nota «por lluvia». A las 19:00 la portada tiene que decir que la parada de Davie se canceló por lluvia y que la siguiente pública es la del domingo, por confirmar. Si dice «Abierto ahora», la herramienta solo mira las horas y se olvida del estado. Es el fallo más caro de todos, porque manda a la gente a un estacionamiento mojado.

Haz este ejercicio con tu web antes de publicarla. No hace falta esperar a cada hora: pide a la IA una prueba interna que simule esas fechas y te enseñe el texto resultante, y elimina la herramienta de prueba después.

## Prompt de revisión

Úsalo en una conversación nueva. Quien escribió la página tiende a defenderla.

```
Revisa la web de mi food truck como un cliente con hambre, en un teléfono y con mala señal. No la reescribas. Dame una tabla con problema, dónde está y corrección exacta.

Textos de la página:
[PEGA EL TEXTO DE CADA PÁGINA]

Mis datos verdaderos:
[PEGA LA HOJA DEL CAMIÓN, LAS PARADAS Y EL MENÚ]

Comprueba:
1. ¿Se sabe en cinco segundos dónde está el camión hoy y hasta qué hora?
2. ¿Hay alguna parada, precio, plato, medida, licencia o reseña que no esté en mis datos?
3. ¿Qué texto se ve si hoy está cancelada, si es privada, si está por confirmar y si no hay ninguna?
4. ¿Una parada que termina después de medianoche se calcula bien?
5. ¿El botón de pedir aparece cuando no estamos abiertos? ¿Promete algo sin confirmar?
6. ¿La página de eventos da a entender que la fecha queda reservada al enviar?
7. ¿Alguna frase sugiere que cocinamos en una casa o que un plato es seguro para alérgicos?
8. ¿Hay fechas sin el día del mes?

Si no puedes comprobar algo con lo que te di, dilo. No lo des por bueno.
```

Los puntos 3 y 4 también hay que probarlos en la web de verdad, porque la IA puede leer el código y equivocarse sobre lo que ocurre.

## Lista de pruebas antes de pegar el QR

- [ ] Cambio una parada desde el teléfono, con datos móviles, en menos de un minuto.
- [ ] Sé cuánto tarda en verse y lo comprobé en **otro** teléfono.
- [ ] Una parada cancelada no aparece como abierta.
- [ ] Una parada que pasa de medianoche sigue abierta a las 00:10.
- [ ] Una parada privada no revela dirección ni cliente.
- [ ] Sin paradas cargadas, la página muestra un mensaje y no un hueco.
- [ ] Cambié la zona horaria de un teléfono y la web siguió mostrando la hora del camión.
- [ ] Cada «Cómo llegar» abre el lugar correcto.
- [ ] Un plato agotado lo dice con palabras.
- [ ] El pedido por WhatsApp llega con la parada, la hora y el plato.
- [ ] El formulario de eventos llegó a mi correo y contesté desde allí.
- [ ] Leo la portada al sol, con el brillo normal.
- [ ] El QR abre la página desde la distancia real, con un teléfono de Apple y otro con Android.
- [ ] El enlace escrito debajo del QR funciona al teclearlo.

## La rutina de los domingos

Quince minutos a la semana mantienen viva la página:

1. Carga las paradas de los próximos siete días, con estado y enlace de mapa.
2. Pasa a «confirmada» solo lo que confirmaste.
3. Revisa precios y platos agotados.
4. Mira si el perfil de Google contradice algo.
5. Contesta las solicitudes de eventos que quedaron pendientes.
6. Publica la semana en redes con el enlace.

Y cada día de salida, dos minutos antes de arrancar: abre la web y lee la parada de hoy en voz alta. Para copias de seguridad, contraseñas y la revisión mensual, sigue la guía de [mantenimiento de una web hecha con IA](/guias/mantenimiento-web-negocio-hecha-con-ia).

## Errores frecuentes

- **Abrir la página con la historia del camión.** Es bonita y va abajo.
- **Subir la agenda como imagen.** No se puede tocar, Google la entiende peor y los lectores de pantalla no la leen.
- **Borrar lo cancelado.** El silencio manda gente al lugar equivocado.
- **Poner «abierto todos los días».** Un camión se avería, se moja y descansa.
- **Aceptar pedidos en la hora punta.** Los de la fila también son clientes.
- **Tratar un evento privado como una parada.** Llegan desconocidos a una boda.
- **Imprimir el QR antes de probarlo.** Corregir la web es gratis; rehacer la rotulación, no.

## Preguntas frecuentes

### ¿No basta con Instagram?

Para anunciar, funciona. Para consultar, peor: la publicación de hoy queda entre otras diez y alguien sin cuenta quizá no la vea. Usa las redes para avisar y la web para contener el dato.

### ¿Puedo mostrar la ubicación en vivo por GPS?

Se puede, pero rara vez hace falta. El cliente necesita saber dónde vas a estar a las siete, no en qué semáforo vas. Además, revelaría el lugar donde guardas el camión por la noche. Las paradas escritas bastan.

### ¿Cuántas semanas publico por adelantado?

Las que puedas cumplir. Una semana confirmada vale más que un mes lleno de «por confirmar». Los eventos públicos con fecha fija sí conviene anunciarlos antes.

### ¿Hago la web en español o en los dos idiomas?

Depende de tus paradas. Si media fila pide en inglés, ofrece las dos versiones completas, con las mismas paradas y los mismos precios. La guía de [web bilingüe](/guias/pagina-web-bilingue-espanol-ingles-negocio) explica cómo hacerlo sin duplicar el trabajo.

### ¿Pongo el precio del catering?

Si tienes un mínimo, publícalo: evita conversaciones que no llegarán a nada. Si depende de las personas, la distancia y el menú, explica esos tres factores y cuándo enviarás la cotización.

### ¿Y si tengo dos camiones?

Agrega a cada parada el campo «camión» y deja que la persona vea los dos. No hagas dos webs, salvo que sean marcas distintas.

### ¿Y en la temporada en que no salgo?

Dilo arriba, con la fecha de regreso si la sabes, y deja activa la página de eventos si los sigues aceptando. Una portada que habla de marzo en agosto parece un negocio cerrado.

## Resumen

- Lo primero es **dónde, hoy y hasta qué hora**. Todo lo demás va después.
- Las paradas son **datos con estado**, no frases. Así la web sabe qué mostrar y qué esconder.
- Una persona responsable, un teléfono y un minuto. Si no, la página envejece.
- Cuenta platos, no pedidos, y protege la hora fuerte.
- Catering en su propia página, con «Pedir cotización» y sin reservas automáticas.
- En Florida, parte de la guía del DBPR y pregunta además en cada ciudad.
- Prueba la cancelación, la medianoche y el QR antes de imprimir nada.

## Fuentes

- Florida DBPR, División de Hoteles y Restaurantes. [Guía para vehículos que venden comida (Mobile Food Dispensing Vehicles)](https://www2.myfloridalicense.com/hotels-restaurants/licensing/mfdv-guide/) (en inglés).
- Google. [Lineamientos para la representación de tu empresa en Google](https://support.google.com/business/answer/3038177?hl=es-419).
