# Lista de precios por caso en la página de ELAPTRA

Guía para el chat que trabaja en el front. Reemplaza las versiones anteriores de esta carpeta. No contiene costos ni márgenes internos.

## Qué hay que hacer

La rama `precios-nuevos` muestra cuatro paquetes (Básico, Intermedio, Completo y Ampliado). **Los paquetes desaparecen.** El cliente siempre paga tres cosas: un **precio base**, un **pago mensual** y un **pago por resultado**. Ninguna es opcional. La sección de precios queda así:

1. **Cómo se paga:** precio base desde $13.100.000, pago mensual de $2.250.000 después de los 2 meses incluidos, y entre 10 % y 25 % de la mejora neta comprobada.
2. **Lista de casos detectados,** cada uno con su precio base. Es un **desplegable que empieza cerrado**: muestra "6 casos con IA, desde $13.100.000" y el botón "Ver precios". Todos los casos usan IA.
3. **"¿No ves tu caso acá?",** con el botón "Agenda una llamada". Va justo debajo de la lista y siempre está visible.
4. **Promedio con un ejemplo:** "En promedio, el precio base de una automatización completa es $16.500.000", junto al caso de hacer cotizaciones paso a paso.
5. **Cómo se calcula el pago por resultado,** en cuatro pasos y con un ejemplo en pesos.

El cambio está escrito y probado en `precios-front.patch`, hecho sobre el commit `fb34d72` de la rama `precios-nuevos`. `vista-previa.png` muestra cómo queda. Desde la raíz del proyecto:

```bash
git switch precios-nuevos
git apply --3way docs/precios/precios-front.patch
npm run check
npm run build
npm run check
```

El segundo `check` mide el peso de los archivos que generó el `build`. Si el parche no entra porque el código cambió, aplica los cambios a mano: el orden de los bloques está abajo y los textos finales, en español e inglés, están en el anexo.

## Bloques de la pestaña "Empresas", en orden

| # | Componente | Qué muestra |
|---|---|---|
| 1 | `HowYouPay` | Tres columnas: precio base (`PRICES.lowest`), pago mensual (`PRICES.support`) y pago por resultado (`PRICES.result`). En celular van una debajo de otra |
| 2 | `CaseList` | `<details>` nativo, cerrado al cargar. Al abrirlo, la primera línea dice que cada precio incluye 2 meses de servidores e IA y cuánto se paga después |
| 3 | `OtherCase` | "¿No ves tu caso acá?" y el botón "Agenda una llamada", que usa `setPlan('call')` |
| 4 | `AverageAndExample` | A la izquierda el promedio (`PRICES.average`). A la derecha los cuatro pasos y tres líneas: precio base, después de 2 meses y pago por resultado |
| 5 | `PayByResult` | Los cuatro pasos del cálculo y un ejemplo en pesos |
| 6 | `Extras` | Diagnóstico, módulo de fotos o video y hora adicional |

Los montos salen siempre de `src/data/prices.js`. No se escriben números de precio en los textos.

## Lista de casos

Son precios **base**: valores estimados en COP, sin IVA, pago único. A todos se les suman el pago mensual y el pago por resultado.

| Caso | id | Qué hace la IA | Precio base | Tiempo |
|---|---|---|---|---|
| Responder correos | `emails` | Lee cada correo y deja la respuesta lista para aprobar | 13.100.000 | 5 a 6 semanas |
| Buscar en documentos | `documents` | Le preguntas y responde con la página exacta | 13.100.000 | 5 a 6 semanas |
| Hacer cotizaciones | `quotes` | Lee el pedido y deja la cotización lista en el ERP | 16.500.000 | 7 a 8 semanas |
| Registrar facturas | `invoices` | Saca los datos y los pasa al programa contable | 16.500.000 | 7 a 8 semanas |
| Pedidos por WhatsApp | `orders` | Atiende al cliente y registra el pedido en el ERP | 19.900.000 | 9 a 10 semanas |
| Preparar informes | `reports` | Junta datos de dos sistemas y escribe el resumen | 19.900.000 | 9 a 10 semanas |

El precio mínimo y el promedio **se calculan solos** a partir de esta lista en `src/data/prices.js`. Para agregar un caso hay que hacer tres cosas: sumarlo a `cases`, escribir sus textos en español e inglés, y agregar su id en `api/contact.js`.

## Ejemplo que acompaña al promedio

Un cliente pide precios por correo.

| Paso | Quién lo hace |
|---|---|
| Lee el correo y saca los productos y las cantidades | IA |
| Arma la cotización con los precios del ERP | IA |
| Revisa y aprueba la cotización | Tu equipo |
| Guarda la cotización en el ERP | IA |

## Los 2 meses incluidos y el pago mensual

- **Cada precio base incluye 2 meses de servidores e IA.** Debe leerse dentro de la lista de casos y junto al promedio.
- Los 2 meses cuentan desde que empieza la construcción, no desde la entrega.
- Después se pagan 2.250.000 + IVA al mes: servidores, IA, alertas, revisión de accesos y 3 horas de mejora.
- Si la entrega tarda más de 2 meses, el pago mensual empieza con la entrega. La página también lo dice, en el bloque del pago mensual.

"Soporte mensual" sale de "También puedes contratar", porque ya no es un extra.

## Pago por resultado

Se aplica en **todos los casos**. No escribir "opcional" en ningún lugar.

- Entre 10 % y 25 % de la mejora neta comprobada, según el objetivo y el impacto.
- Antes de construir se mide el proceso, con al menos 4 semanas de datos.
- La mejora neta es la mejora medida menos lo que el cliente pagó por la base y los pagos mensuales.
- Sin mejora comprobada, esta parte es $0.
- Nunca es más que el precio base.
- Se mide cada mes, se cobra cada trimestre y dura 12 meses como máximo.

## Textos que no se deben cambiar

- **"Precio base":** no decir solo "precio" junto a los valores de la lista, porque falta el pago por resultado.
- **"Estimado":** el promedio sale de los seis precios de la lista, no de proyectos entregados. No escribir "promedio de nuestros clientes".
- **Pago mensual:** no decir "2 meses gratis" ni "2 meses después de la entrega".
- **Sin promesas:** no escribir porcentajes de ahorro ni resultados garantizados. Todavía no hay casos reales que los respalden.

## Lo que no cambia

Diagnóstico, módulo de fotos o video, hora adicional y la pestaña "Pequeño negocio".

## Archivos que cambian

| Archivo | Cambio |
|---|---|
| `src/data/prices.js` | Lista de casos, con el mínimo y el promedio calculados |
| `src/components/Pricing.jsx` | Bloques `HowYouPay`, `CaseList` (desplegable), `OtherCase`, `AverageAndExample` y `PayByResult`. Salen las tarjetas de paquetes y, en la pestaña Empresas, la tarjeta de la llamada inicial, que ahora es `OtherCase` |
| `src/content/es/` y `src/content/en/` | Textos de `pricing`, `hero`, `how`, `value`, `faq`, `calc` y `shell`, en los dos idiomas |
| `index.html` | "4 a 8 semanas" pasa a "5 a 10 semanas" |
| `api/contact.js` | Entran los seis id de los casos y salen los de los paquetes |

## Cómo saber que quedó bien

- [ ] `npm run check` termina en `OK` con 388 textos en los dos idiomas.
- [ ] `npm run build` termina sin errores.
- [ ] Al pulsar "Cotizar" en cada caso y enviar el formulario, llega el nombre del caso correcto.
- [ ] La lista de casos abre y cierra con clic, con el dedo y con Enter en el teclado.
- [ ] "Agenda una llamada" lleva al formulario y llega como "Llamada gratuita".
- [ ] La página no se desborda a lo ancho entre 360 y 1536 px, en español y en inglés.
- [ ] Los 2 meses incluidos y el pago de $2.250.000 al mes se leen en cuatro lugares: los tres bloques de arriba, la lista abierta, el promedio y el ejemplo.
- [ ] No aparece "paquete" en ningún texto, ni "opcional" en la sección de precios.

`api/contact.js` debe publicarse junto con la página. Si no, el formulario devuelve error 400 a quien elija un caso.

## Anexo: textos finales

Solo hace falta si el parche no entra. Lo que va entre llaves, como `{v}`, lo llena el código.

### `pricing.js`

| Clave | Español | Inglés |
|---|---|---|
| `pricing.eyebrow` | Precios | Pricing |
| `pricing.lead` | Cada automatización tiene un precio base, un pago mensual y un pago por resultado. Todos los casos usan IA. Los valores son estimados, están en pesos colombianos y no incluyen IVA. | Every automation has a base price, a monthly payment and a pay-by-result part. Every case uses AI. All amounts are estimates in Colombian pesos and exclude VAT. |
| `pricing.list.h` | Casos que hemos detectado y su precio base | Cases we have identified and their base price |
| `pricing.list.p` | Cada precio incluye 2 meses de servidores e IA. Después pagas {v} + IVA al mes. La IA hace el trabajo y tu equipo lo revisa. | Every price includes 2 months of servers and AI. After that you pay {v} + VAT per month. AI does the work and your team reviews it. |
| `pricing.list.cta` | Cotizar | Quote |
| `pricing.c1.h` | Responder correos | Answer emails |
| `pricing.c1.p` | Lee cada correo y deja la respuesta lista para aprobar. | Reads each email and leaves the reply ready to approve. |
| `pricing.c2.h` | Buscar en documentos | Search documents |
| `pricing.c2.p` | Le preguntas y responde con la página exacta. | You ask and it answers with the exact page. |
| `pricing.c3.h` | Hacer cotizaciones | Prepare quotes |
| `pricing.c3.p` | Lee el pedido y deja la cotización lista en tu ERP. | Reads the request and leaves the quote ready in your ERP. |
| `pricing.c4.h` | Registrar facturas | Record invoices |
| `pricing.c4.p` | Saca los datos y los pasa a tu programa contable. | Takes out the data and enters it in your accounting software. |
| `pricing.c5.h` | Pedidos por WhatsApp | WhatsApp orders |
| `pricing.c5.p` | Atiende al cliente y registra el pedido en tu ERP. | Serves the customer and records the order in your ERP. |
| `pricing.c6.h` | Preparar informes | Prepare reports |
| `pricing.c6.p` | Junta datos de dos sistemas y escribe el resumen. | Gathers data from two systems and writes the summary. |
| `pricing.list.sub` | {n} casos con IA, desde {v} | {n} AI cases, from {v} |
| `pricing.list.open` | Ver precios | See prices |
| `pricing.list.close` | Ocultar precios | Hide prices |
| `pricing.other.h` | ¿No ves tu caso acá? | Don't see your case here? |
| `pricing.other.p` | Agenda una llamada gratis de una hora. Nos cuentas qué tarea quieres dejar de hacer a mano, te decimos si la IA puede hacerla y te damos un precio base estimado. | Book a free one-hour call. Tell us which task you want to stop doing by hand; we will tell you whether AI can do it and give you an estimated base price. |
| `pricing.other.cta` | Agenda una llamada | Book a call |
| `pricing.avg.h` | En promedio, el precio base de una automatización completa es | On average, the base price of a complete automation is |
| `pricing.avg.p` | Es el promedio estimado de los {n} casos de la lista e incluye 2 meses de servidores e IA. Después pagas {s} + IVA al mes. A eso se suma el pago por resultado. | This is the estimated average of the {n} cases on the list and it includes 2 months of servers and AI. After that you pay {s} + VAT per month. Pay by result is added to that. |
| `pricing.eg.h` | Ejemplo: hacer cotizaciones | Example: preparing quotes |
| `pricing.eg.p` | Un cliente pide precios por correo. Así queda el proceso: | A customer asks for prices by email. This is how the process works: |
| `pricing.eg.s1` | Lee el correo y saca los productos y las cantidades | Reads the email and takes out the products and quantities |
| `pricing.eg.s2` | Arma la cotización con los precios de tu ERP | Builds the quote with the prices in your ERP |
| `pricing.eg.s3` | Revisa y aprueba la cotización | Reviews and approves the quote |
| `pricing.eg.s4` | Guarda la cotización en tu ERP | Saves the quote in your ERP |
| `pricing.eg.ai` | IA | AI |
| `pricing.eg.team` | Tu equipo | Your team |
| `pricing.eg.base` | Precio base | Base price |
| `pricing.eg.mon` | Después de 2 meses | After 2 months |
| `pricing.eg.monv` | {v} al mes | {v} per month |
| `pricing.eg.res` | Pago por resultado | Pay by result |
| `pricing.eg.resv` | {min} % a {max} % de la mejora, máximo {v} | {min} % to {max} % of the improvement, {v} at most |
| `pricing.m.base.h` | 1. Precio base, desde | 1. Base price, from |
| `pricing.m.base.p` | Lo pagas una vez. Cubre el agente de IA, la protección de datos, la medición del antes y el después, la capacitación de tu equipo y 2 meses de servidores e IA. | You pay it once. It covers the AI agent, data protection, before-and-after measurement, training for your team and 2 months of servers and AI. |
| `pricing.m.mon.h` | 2. Pago mensual | 2. Monthly payment |
| `pricing.m.mon.u` | COP + IVA al mes, después de los 2 meses incluidos | COP + VAT per month, after the 2 months included |
| `pricing.m.mon.p` | Servidores, IA, alertas, revisión de accesos y 3 horas de mejora. Los 2 meses incluidos cuentan desde que empezamos a construir. Si la entrega tarda más, este pago empieza con la entrega. | Servers, AI, alerts, access review and 3 improvement hours. The 2 months included count from the day we start building. If delivery takes longer, this payment starts on delivery. |
| `pricing.m.res.h` | 3. Pago por resultado | 3. Pay by result |
| `pricing.m.res.v` | {min} % a {max} % | {min} % to {max} % |
| `pricing.m.res.u` | de la mejora neta comprobada | of the proven net improvement |
| `pricing.m.res.p` | Depende del objetivo y del impacto. Si no hay mejora comprobada, esta parte es $0. Nunca será más que el precio base. | It depends on the goal and the impact. With no proven improvement, this part is $0. It is never more than the base price. |
| `pricing.r.h` | Cómo se calcula el pago por resultado | How pay by result is calculated |
| `pricing.r.p` | Se aplica en todos los casos y las reglas quedan por escrito antes de empezar. | It applies to every case and the rules are put in writing before we start. |
| `pricing.r.b1` | Medimos tu proceso antes de construir, con al menos 4 semanas de datos | We measure your process before building, with at least 4 weeks of data |
| `pricing.r.b2` | Cada mes comparamos el gasto y las ventas con esa medición | Every month we compare costs and sales with that measurement |
| `pricing.r.b3` | Restamos lo que pagaste por la base y los pagos mensuales | We subtract what you paid for the base and the monthly payments |
| `pricing.r.b4` | Cobramos el porcentaje cada trimestre, durante {m} meses como máximo | We charge the percentage every quarter, for {m} months at most |
| `pricing.r.eg` | Ejemplo inventado: si la mejora neta comprobada del año es de {n} y el porcentaje es 20 %, pagas {v} + IVA. | Made-up example: if the proven net improvement for the year is {n} and the percentage is 20 %, you pay {v} + VAT. |
| `pricing.note` | El alcance, el precio base y el porcentaje por resultado se confirman por escrito antes de empezar. Más sistemas, cámaras 24/7 y aplicaciones completas se cotizan aparte. | The scope, the base price and the result percentage are confirmed in writing before we start. More systems, 24/7 cameras and full apps are quoted separately. |

Claves que se eliminan: `pricing.unit.month`, `pricing.rec`, `pricing.p1.h`, `pricing.p1.p`, `pricing.p1.b1`, `pricing.p1.b2`, `pricing.p1.b3`, `pricing.p2.h`, `pricing.p2.p`, `pricing.p2.b1`, `pricing.p2.b2`, `pricing.p2.b3`, `pricing.p3.h`, `pricing.p3.p`, `pricing.p3.b1`, `pricing.p3.b2`, `pricing.p3.b3`, `pricing.p4.h`, `pricing.p4.p`, `pricing.p4.b1`, `pricing.p4.b2`, `pricing.p4.b3`, `pricing.up`, `pricing.r.eyebrow`, `pricing.x2.h`, `pricing.x2.p`.

### Otros archivos de textos

| Clave | Español | Inglés |
|---|---|---|
| `hero.lead` | Diseñamos e implementamos IA a la medida de tu operación, con tus datos protegidos y cada consulta registrada. Un proceso real funcionando desde 5 semanas, con el precio base en pesos antes de empezar. | We design and build AI around how your business really runs, with your data protected and every query logged. One real process live in as little as 5 weeks, with the base price in pesos before you start. |
| `hero.chip1` | Un proceso funcionando en 5 a 10 semanas | One process live in 5 to 10 weeks |
| `how.st3.d` | 5 a 10 semanas | 5 to 10 weeks |
| `how.st3.out` | Un proceso funcionando y medido, con tu equipo capacitado. | A working, measured process and a trained team. |
| `value.p3.p` | Un proceso real funcionando en 5 a 10 semanas, con una métrica de éxito acordada de antemano. | One real process live in 5 to 10 weeks, with a success metric agreed in advance. |
| `value.p4.p` | Alcance, precio base y regla del pago por resultado por escrito antes de empezar, en pesos colombianos. | Scope, base price and the pay-by-result rule in writing before we start, in Colombian pesos. |
| `faq.a3` | Entre 5 y 10 semanas desde que aprobamos el alcance, según la tarea. | Between 5 and 10 weeks from the day we approve the scope, depending on the task. |
| `faq.a4` | El precio base cubre el alcance definido por escrito, la medición del antes y el después, una capacitación y 2 meses de servidores e IA. Después hay un pago mensual por servidores, IA y soporte. No incluye IVA ni el pago por resultado. Los cambios de alcance se cotizan aparte, por horas. | The base price covers the scope defined in writing, the before-and-after measurement, one training session and 2 months of servers and AI. After that there is a monthly payment for servers, AI and support. It does not include VAT or pay by result. Scope changes are quoted separately, by the hour. |
| `faq.a5` | Acordamos una métrica de éxito antes de empezar. Si no se cumple, lo revisamos contigo y tú decides si ajustamos o paramos. Sin mejora comprobada no hay pago por resultado: solo pagas la base y los pagos mensuales. | We agree a success metric before starting. If it is not met, we review it with you and you decide whether to adjust or stop. With no proven improvement there is no pay by result: you only pay the base and the monthly payments. |
| `calc.lead` | Pon los números de una tarea repetitiva y compáralos con nuestros precios. | Enter the numbers for one repetitive task and compare them with our prices. |
| `calc.payback` | La automatización se pagaría en | The automation would pay for itself in |
| `calc.low` | Con estos números, la automatización tardaría más de dos años en pagarse. Tal vez no te convenga, y te lo diremos en la llamada. | With these numbers, the automation would take more than two years to pay for itself. It may not suit you, and we will tell you so on the call. |
| `calc.note` | Los valores iniciales son un ejemplo. Usamos 4,33 semanas por mes y el precio base más bajo y el más alto de nuestra lista, sin IVA, pagos mensuales ni pago por resultado. Es una estimación, no una cotización. | The starting values are an example. We use 4.33 weeks per month and the lowest and highest base prices on our list, without VAT, monthly payments or pay by result. This is an estimate, not a quote. |
| `meta.desc` | Consultoría de IA para empresas en Colombia: un proceso funcionando en 5 a 10 semanas y soporte mensual, con protección de datos y precios claros en pesos. | AI consulting for companies in Colombia: one process live in 5 to 10 weeks and monthly support, with data protection and clear prices in pesos. |

### `api/contact.js`

En `PLANS`, quitar `basic`, `intermediate`, `complete` y `extended`, y agregar:

```js
  emails: 'Caso: responder correos',
  documents: 'Caso: buscar en documentos',
  quotes: 'Caso: hacer cotizaciones',
  invoices: 'Caso: registrar facturas',
  orders: 'Caso: pedidos por WhatsApp',
  reports: 'Caso: preparar informes',
```

### `src/data/prices.js`

```js
// All prices in COP, VAT (IVA) not included. Change a number here and every place that shows it updates.
// These are BASE prices: every case also has a monthly payment (`support`) and pay by result (`result`).
// Every case is one task done with AI. systems = client programs we connect: each one adds SYSTEM to BASE.
// The lowest price and the average on the page are computed from this list.
const BASE = 13100000
const SYSTEM = 3400000
const WEEKS = [[5, 6], [7, 8], [9, 10]] // delivery time, by number of systems

// id: sent with the contact form (it must exist in PLANS of api/contact.js). k: copy keys pricing.<k>.*
const cases = [
  { id: 'emails', k: 'c1', systems: 0 },
  { id: 'documents', k: 'c2', systems: 0 },
  { id: 'quotes', k: 'c3', systems: 1 },
  { id: 'invoices', k: 'c4', systems: 1 },
  { id: 'orders', k: 'c5', systems: 2 },
  { id: 'reports', k: 'c6', systems: 2 },
].map((c) => ({ ...c, price: BASE + c.systems * SYSTEM, weeks: WEEKS[c.systems] }))

const prices = cases.map((c) => c.price)
const lowest = Math.min(...prices)
const average = Math.round(prices.reduce((sum, p) => sum + p, 0) / prices.length / 100000) * 100000

export const PRICES = {
  cases,
  lowest,
  average,
  calculator: { min: lowest, max: Math.max(...prices) }, // range for the payback estimate
  assessment: 5200000,
  support: 2250000, // monthly payment (servers, AI and support), after the 2 months included in every base price
  extraHour: 200000,
  mediaModule: 3600000, // photo module; the video module costs more
  result: { min: 10, max: 25, months: 12 }, // pay by result, in every case: % of the proven net improvement, never more than the base price
  smallBiz: { setup: 2500000, monthly: 390000, minMonths: 4 },
}
```
