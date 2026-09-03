# Rediseño de la página principal de Netgar

## Objetivo
Crear una Home luminosa, profesional y humana, coherente con las páginas L’equip y Sostenibilitat. El resultado priorizará blancos, fotografía de espacios limpios y detalles naturales, con violeta Netgar como acento y sin apariencia tecnológica o SaaS.

## Qué se construirá
- Un hero B2B con una frase gancho clara, tipografía profesional y una fotografía protagonista de un espacio corporativo limpio, luminoso y sereno.
- Una franja fotográfica estrecha, de menos de un tercio de la altura visible, con imágenes que cambian mediante fundidos suaves y controles accesibles.
- Bandas editoriales diferenciadas para:
  - L’equip.
  - Solucions, incluyendo Sectores, Servicios técnicos y Consultoria.
  - Sostenibilitat.
  - Mètode Netgar.
  - Actualitat.
  - Contacte.
- Enlaces directos y visibles desde cada bloque a su página correspondiente.
- Separación visual mediante alternancia de blanco, gris claro, violeta suave, texturas lineales discretas y composiciones fotográficas.
- Animaciones de entrada, hover y cambio de imagen sutiles, con soporte para `prefers-reduced-motion`.

## Dirección visual
- Paleta: blanco, gris arquitectónico, antracita y violeta Netgar.
- Tipografía: Sora para titulares y Manrope para texto.
- Composición: bandas editoriales de ancho completo, mucho aire y fotografía integrada sin tarjetas SaaS.
- Interacción: fundidos lentos, desplazamientos mínimos y enlaces editoriales claros.

## Alcance técnico
- Mantener rutas, navegación, header, footer, bilingüismo CA/ES y funcionalidades existentes.
- Reutilizar el sistema visual y componentes ya presentes en L’equip y Sostenibilitat.
- Generar únicamente las fotografías adicionales necesarias y almacenarlas como assets del proyecto.
- Añadir metadatos propios de la Home y conservar accesibilidad WCAG AA.

## Verificación
- Comprobar catalán y castellano.
- Revisar escritorio y móvil, incluyendo overflow, legibilidad, imágenes y controles del carrusel.
- Validar enlaces, consola, typecheck, build y reduced motion.
