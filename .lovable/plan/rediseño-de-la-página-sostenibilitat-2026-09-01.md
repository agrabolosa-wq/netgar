# Rediseño de la página Sostenibilitat

## Objetivo
Transformar `/sostenibilitat` en una página editorial propia, visualmente alineada con `L’equip`, manteniendo el blanco como fondo dominante y usando el violeta Netgar y un verde mineral suave únicamente como acentos.

## Qué se construirá
- Un hero amplio con el titular y subtítulo proporcionados, acompañado por una composición ligera de iconos lineales de hoja, agua, reciclaje y entorno.
- Un bloque destacado de certificación ISO 14001 con insignia gráfica propia, texto íntegro y adaptación horizontal/móvil.
- Un separador de capítulo sutil y una declaración editorial para “El nostre propòsit ambiental”.
- La sección “Com ho fem possible” con los cinco impactos ambientales, numeración, iconos consistentes y ritmo alternado blanco/gris claro.
- Animaciones de entrada discretas con el sistema `Reveal` existente y compatibilidad con `prefers-reduced-motion`.
- Versión profesional en castellano para conservar el selector CA/ES; el texto catalán suministrado se mantendrá literalmente.

## Implementación técnica
- Crear un componente específico para sostenibilidad en lugar de forzar la plantilla genérica `ContentPage`.
- Actualizar únicamente la ruta `/sostenibilitat` para usar el nuevo componente y conservar sus metadatos SEO.
- Añadir tokens ambientales semánticos y estilos responsive específicos en `src/styles.css`, sin fondos verdes dominantes ni tarjetas anidadas.
- Usar iconografía lineal de `lucide-react`; no se incorporarán fotografías de stock ni contenido de sectores o servicios.

## Verificación
- Comprobar catalán y castellano en escritorio y móvil.
- Validar contraste, foco por teclado, orden semántico, ausencia de desbordamiento y respeto a movimiento reducido.
- Confirmar compilación y ausencia de errores de consola.