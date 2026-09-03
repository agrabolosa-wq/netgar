# Unificación tipográfica y proporcional de Netgar

## Objetivo
Unificar toda la web con una tipografía profesional, fina y coherente, aumentando la sensación de limpieza, calma y espacio sin alterar contenidos, imágenes ni los contrastes visuales propios de cada sección.

## Cambios
- Consolidar **Manrope** para todos los títulos y **Instrument Sans** para textos, navegación, etiquetas y pies de foto.
- Eliminar usos tipográficos aislados y normalizar pesos, interlineados y espaciado entre letras.
- Definir una escala proporcional común para títulos de página, títulos de sección, subtítulos, cuerpo, etiquetas y pies de foto.
- Suavizar ligeramente el contraste del texto secundario manteniendo WCAG AA.
- Regularizar el ritmo vertical global entre encabezados, párrafos, imágenes y secciones para aportar más aire.
- Mantener sin cambios las imágenes, colores de contraste, estructura, contenidos, enlaces y funcionalidades.

## Verificación
- Revisar Home y páginas interiores representativas en escritorio y móvil.
- Comprobar jerarquía tipográfica, legibilidad, ausencia de desbordamientos y consistencia visual.
- Validar typecheck, build, consola y `prefers-reduced-motion`.

## Detalles técnicos
Los ajustes se centralizarán principalmente en los tokens y reglas globales de `src/styles.css`, evitando retoques aislados en componentes salvo que exista una excepción que impida la coherencia general.
