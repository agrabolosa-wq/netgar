# Sección de cifras Netgar — scrollytelling editorial

## Objetivo
Sustituir únicamente la franja actual `ISO 9001 / ISO 14001 / 24 h / Olot` y suavizar su entrada desde el hero. Las secciones posteriores permanecerán intactas.

## Experiencia
- Crear una sección desktop de unos `260vh` con un escenario sticky de `100svh`, sin bloquear ni alterar el scroll nativo.
- Convertir el progreso real de scroll en cuatro estados: `+200 Empreses`, `+110 Professionals`, `30 Anys` y certificaciones ISO.
- Usar cifras monumentales, cambios de fondo violeta/charcoal/off-white, máscaras verticales, opacidad y desplazamientos suaves.
- Añadir navegación lateral `01–04` con líneas que indiquen el estado activo.
- Hacer un count-up de `+200` y `+110` una sola vez por visita a la sección; el `30` pasará de contorno a relleno según el progreso.
- Resolver certificaciones con una composición tipográfica abierta, líneas finas animadas y dos bloques ISO, nunca cards.

## Transición y responsive
- Introducir el violeta desde la parte inferior al abandonar el hero mediante una entrada visual progresiva integrada en la propia sección.
- En móvil, reemplazar el sticky largo por cuatro escenas verticales legibles con animaciones de entrada ligeras y certificaciones apiladas.
- Con `prefers-reduced-motion`, eliminar sticky, conteos y transiciones intensas, mostrando todos los datos de forma estática y accesible.

## Implementación técnica
- Crear un componente aislado para encapsular observación de scroll, progreso, estado activo y count-up.
- Añadir tokens semánticos para charcoal y el sistema visual de la sección en `src/styles.css`.
- Reemplazar solamente la sección de cifras en `src/routes/index.tsx`; no tocar el hero ni las secciones siguientes.
- Verificar desktop y móvil con scroll real, ausencia de overflow, contenido completo y consola limpia.
