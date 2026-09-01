# Web corporativa Netgar

## Objetivo
Crear una web B2B bilingüe, minimalista y editorial para Netgar, centrada en los problemas operativos que resuelve y en su metodología certificada.

## Implementación
- Definir el sistema visual “Muji corporativo”: blanco dominante, tinta oscura, morado Netgar `#6853A2`, lila suave, tipografía geométrica, numeración editorial y movimiento reducido.
- Construir una cabecera responsive con logo, selector CA/ES, menú diferenciado, desplegable de Solucions y CTA de contacto.
- Crear la home con hero, cifras, semillas enlazables, bloque secuencial del Mètode Netgar, fotografías luminosas con revelado al hover y CTA final.
- Crear páginas independientes para Qui som, Solucions, Sostenibilitat, Mètode Netgar, Actualitat y Contacte, además de Privacitat y Avís legal, con metadatos propios.
- Añadir traducción completa catalán/castellano, cursor personalizado en escritorio, scroll suave, apariciones progresivas y navegación móvil accesible.
- Integrar el logo aportado, generar el favicon de marca y usar las imágenes corporativas creadas para sectores, método y sostenibilidad.
- Verificar compilación, navegación, desplegables, selector de idioma y adaptación móvil/escritorio.

## Decisiones de contenido
- Catalán por defecto; castellano seleccionable y persistente durante la sesión.
- El teléfono quedará identificado como pendiente, evitando inventar un dato corporativo.
- El CTA coherente será “Parlem de la teva incidència” / “Hablemos de tu incidencia”.

## Detalles técnicos
- TanStack Start con rutas independientes y metadatos SEO por página.
- Tokens semánticos en Tailwind CSS v4; sin colores ad hoc en componentes.
- Animaciones con IntersectionObserver y respeto por `prefers-reduced-motion`.
