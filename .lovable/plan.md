# Página central “Mètode Netgar”

## Objetivo
Convertir `/metode-netgar` en la página más completa de la web, centrada en resolver los problemas de limpieza del cliente y transmitir un servicio riguroso, cercano, estandarizado y orientado a la mejora continua.

## Contenido y estructura
- Crear un hero editorial bilingüe que presente el método como la forma de aportar tranquilidad, continuidad y respuesta al cliente.
- Añadir un bloque inicial de propuesta de valor con los cuatro principios: calidad, satisfacción, mejora continua y cercanía.
- Desarrollar el recorrido interactivo en cinco etapas: escuchamos y analizamos, planificamos, ejecutamos, supervisamos y mejoramos; cada etapa explicará acciones, controles y resultado para el cliente.
- Incorporar un bloque visual específico de calidad con ISO 9001, dejando claro que Netgar trabaja bajo este sistema y conoce requisitos ambientales, de seguridad de la información, seguridad alimentaria y otros sistemas de gestión para adaptar la limpieza a cada organización.
- Crear una sección protagonista sobre supervisiones: planes anuales a medida, criterios objetivos inspirados en UNE-EN 13549, registros, seguimiento de desviaciones y mejora; sin presentar la norma como una certificación si no consta que Netgar esté certificada en ella.
- Añadir un bloque de continuidad operativa y gestión de incidencias: procesos estandarizados, personal formado en el método, cobertura ante cambios imprevistos, respuesta inmediata y atención a urgencias.
- Cerrar con resultados concretos para el cliente y accesos contextuales a Solucions, Consultoria, Sostenibilitat, L’equip y Contacte.

## Diseño e interacción
- Mantener la dirección editorial blanca/violeta de Netgar, con amplias bandas, líneas técnicas, fotografía realista sin protagonismo humano y composición más rica que las demás páginas.
- Generar e integrar imágenes propias que representen control de calidad, supervisión y continuidad operativa, sin apariencia tecnológica ni de banco de imágenes.
- Usar un selector interactivo accesible para explorar las cinco fases, una visualización del ciclo de mejora, bloques desplegables para supervisión/incidencias y efectos ambientales sutiles ya presentes en la web.
- Conservar animaciones ligeras, foco visible, contraste AA, navegación por teclado y `prefers-reduced-motion`.

## Implementación técnica
- Crear un componente específico bilingüe para la página, en lugar de forzar el componente genérico actual.
- Actualizar únicamente la ruta `/metode-netgar`, sus metadatos SEO y los estilos necesarios; no modificar otras páginas ni la navegación existente.
- Reutilizar los componentes `Button`, `Reveal`, `AmbientDecor` y `DrawLine`, y emplear `Link` tipado para todas las conexiones internas.

## Validación
- Comprobar CA/ES, interacción de fases y desplegables, enlaces internos y CTA.
- Verificar escritorio y móvil, ausencia de overflow/solapes, consola sin errores, typecheck y build correctos.
