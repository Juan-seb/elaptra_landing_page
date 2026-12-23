# Precios nuevos en la página de ELAPTRA

Guía para el chat que trabaja en el front. Todo lo que hay aquí se puede publicar: no contiene costos ni márgenes internos.

## Qué hay que hacer

Cambiar la sección de precios: salen Diagnóstico, Piloto, Desarrollo y Soporte como planes, y entran cuatro paquetes. También hay que corregir los textos del resto de la página que hablaban de "precio fijo" y "6 a 8 semanas".

El cambio ya está escrito y probado en `precios-front.patch`, hecho sobre el commit `d8cc732`. Desde la raíz del proyecto:

```bash
git switch -c precios-nuevos
git apply --3way docs/precios/precios-front.patch
npm run check
npm run build
npm run check
```

El segundo `check` mide el peso de los archivos que generó el `build`. Si el parche no entra porque el código cambió, aplica los cambios a mano con las tablas de abajo.

## Los cuatro paquetes

Cada paquete cubre **un solo proceso**. Valores en COP, sin IVA, pago único.

| Paquete | id | Precio | Tiempo | Para quién |
|---|---|---|---|---|
| Básico | `basic` | 8.600.000 | 4 a 5 semanas | Una tarea repetitiva con reglas, sin IA |
| **Intermedio** (recomendado) | `intermediate` | 12.100.000 | 5 a 6 semanas | Un agente de IA que lee, clasifica o redacta, con aprobación del equipo |
| Completo | `complete` | 16.500.000 | 7 a 8 semanas | El agente de IA conectado al ERP o CRM |
| Ampliado | `extended` | Desde 23.500.000 | 11 a 13 semanas | Dos sistemas y análisis de fotos |

| Qué incluye | Básico | Intermedio | Completo | Ampliado |
|---|---|---|---|---|
| Medición del antes y el después | Sí | Sí | Sí | Sí |
| 2 meses de servidores | Sí | Sí | Sí | Sí |
| Agente de IA | No | Sí | Sí | Sí |
| Protección de datos y registro de consultas | No | Sí | Sí | Sí |
| Conexión con sistemas que tengan API | No | No | 1 | 2 |
| Sesión de capacitación | No | No | 1 | 1 |
| Módulo de fotos | No | No | No | Sí |

Pasar del Intermedio al Completo cuesta la diferencia: 4.400.000 + IVA. El código la calcula, no está escrita a mano.

## Otros precios

| Servicio | Precio, sin IVA | Detalle |
|---|---|---|
| Llamada inicial | Gratis | 1 hora |
| Diagnóstico | 5.200.000 | 2 semanas |
| Soporte mensual | 2.250.000 al mes | Servidores e IA, alertas, revisión de accesos y 3 horas de mejora |
| Módulo de fotos o video | Desde 3.600.000 | Fotos 3.600.000, video 5.400.000. El consumo se cobra aparte |
| Hora adicional | 200.000 | Trabajo fuera del alcance, aprobado por escrito |

## Pago por resultado (opcional)

Se suma al paquete, no lo reemplaza.

- Entre 10 % y 25 % de la mejora neta comprobada, según el objetivo y el impacto.
- Si no hay mejora comprobada, el cliente no paga la parte variable.
- El tope es lo que el cliente pagó por el paquete.
- Se mide cada mes, se paga cada trimestre y dura 12 meses como máximo.

No escribir en la página porcentajes de ahorro ni promesas de resultado: todavía no hay casos reales que los respalden.

## Archivos que cambian

| Archivo | Cambio |
|---|---|
| `src/data/prices.js` | Todos los precios nuevos. Es el único lugar donde se escriben números |
| `src/components/Pricing.jsx` | Cuatro paquetes, bloque "Pago por resultado" y bloque "También puedes contratar" |
| `src/components/ui/Price.jsx` | Se simplifica: ya no hay rangos ni "valor típico" |
| `src/components/Calculator.jsx` | Usa el precio del Básico y del Completo para calcular en cuánto se paga |
| `src/content/es/` y `src/content/en/` | Textos de `pricing`, `hero`, `how`, `value`, `faq`, `calc` y `shell`, en los dos idiomas |
| `index.html` | Título y descripción, sin "precio fijo" ni "6 a 8 semanas" |
| `api/contact.js` | Se agregan los cuatro id nuevos a `PLANS` |
| `src/components/Services.jsx` y `src/content/*/services.js` | Se eliminan: `App.jsx` no los usa y tenían los precios viejos |

En el README, línea 17, quitar "Services" de la lista. El parche no lo toca.

## Cuidado con esto

1. **`api/contact.js` va junto con el front.** Si se publica la página sin agregar los id nuevos, el formulario devuelve error 400 a quien elija un paquete. Los id viejos (`pilot`, `build`) se dejan para quien tenga la página anterior abierta.
2. **La pestaña "Pequeño negocio" no cambia.** Sus precios no se recalcularon con el modelo nuevo.
3. **El diagnóstico ya no se abona al proyecto.** Se quitó esa frase de los precios y de las preguntas frecuentes.
4. **En celular y tablet el Intermedio va primero.** En pantallas desde 1280 px se ve en su orden: Básico, Intermedio, Completo, Ampliado.
5. Se mantiene el estilo actual: mismos componentes, colores y tipografías. No hay dependencias nuevas.

## Cómo saber que quedó bien

- [ ] `npm run check` termina en `OK` con 367 textos en los dos idiomas.
- [ ] `npm run build` termina sin errores.
- [ ] Al pulsar "Solicitar propuesta" en cada paquete y enviar el formulario, llega el nombre del paquete correcto.
- [ ] La página no se desborda a lo ancho entre 360 y 1536 px, en español y en inglés.
- [ ] No aparece "precio fijo", "6 a 8 semanas" ni "8 horas" en ningún texto.
- [ ] El modo oscuro se ve bien en la sección de precios.
