# Rediseño de la página “L’equip”

## Objetivo
Convertir `/qui-som` en una página editorial dividida en tres capítulos claros: historia de Netgar, equipo de oficina y visión corporativa, manteniendo la navegación, el bilingüismo CA/ES y el lenguaje visual actual.

## Implementación
- Sustituir la página genérica actual por una composición específica para “L’equip”.
- Abrir con una cabecera editorial y el capítulo **La nostra història**, usando íntegramente el texto catalán facilitado y una traducción fiel al castellano.
- Presentar la historia como una cronología narrativa de 1996 a 2026, alternando texto, fechas y dos imágenes recreadas de carácter editorial. Las imágenes se identificarán como recreaciones visuales mediante sus textos alternativos, sin presentarlas como archivo histórico real.
- Marcar el cambio al capítulo **L’equip** con una transición visual clara. Crear una cuadrícula responsive de fichas editables con marco fotográfico, nombre, cargo y breve descripción de muestra, señaladas de forma discreta como contenido pendiente de sustituir.
- Crear el capítulo **Visió** con una imagen protagonista que combine instalaciones impecables, sostenibilidad y tecnología discreta.
- Integrar literalmente los cinco párrafos catalanes proporcionados y su traducción profesional al castellano.
- Destacar los cuatro pilares —millora contínua, satisfacció del client, medi ambient y persones— en una cuadrícula de cuatro tarjetas sobrias con iconos y microinteracciones; debajo, distribuir el texto detallado en dos columnas editoriales con énfasis en las palabras indicadas.
- Conservar el CTA final compartido hacia contacto y los metadatos propios de la ruta.

## Diseño y accesibilidad
- Mantener la paleta Netgar existente: blanco, superficie gris-lila, antracita y violeta corporativo; sin introducir una estética tecnológica o SaaS.
- Usar fotografías luminosas, divisores editoriales, numeración y amplios espacios para separar capítulos.
- Aplicar animaciones de entrada y hover suaves con soporte para `prefers-reduced-motion`.
- Garantizar jerarquía semántica, textos alternativos, foco visible, contraste WCAG AA y adaptación a móvil, tablet y escritorio.

## Verificación
- Comprobar compilación y typecheck del proyecto.
- Validar `/qui-som` en catalán y castellano, desktop y móvil, sin desbordamientos ni errores de consola.
- Confirmar que el resto de páginas, rutas y navegación permanecen intactos.
