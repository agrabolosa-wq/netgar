import type { ArticleData } from "@/components/article-view";
import { REF } from "./references";
const hero = "https://images.pexels.com/photos/6345058/pexels-photo-6345058.jpeg?auto=compress&cs=tinysrgb&w=1600";
const lab = "https://images.pexels.com/photos/3735741/pexels-photo-3735741.jpeg?auto=compress&cs=tinysrgb&w=1600";

export const netejarDesinfectar: ArticleData = {
  kind: "blog",
  kicker: { ca: "Blog · Higiene", es: "Blog · Higiene" },
  title: { ca: "Netejar, desinfectar o esterilitzar: no és el mateix", es: "Limpiar, desinfectar o esterilizar: no es lo mismo" },
  lead: { ca: "Sovint es fan servir com a sinònims, però són tres nivells diferents d'higiene, amb productes, temps i controls diferents. Saber quin cal en cada espai evita tant riscos com despeses innecessàries.", es: "A menudo se usan como sinónimos, pero son tres niveles distintos de higiene, con productos, tiempos y controles diferentes. Saber cuál hace falta en cada espacio evita tanto riesgos como gastos innecesarios." },
  date: "2026-11-13",
  minutes: 6,
  hero: { src: hero, alt: { ca: "Espai públic net i lluminós", es: "Espacio público limpio y luminoso" } },
  sections: [
    { id: "nivells", h: { ca: "Tres nivells d'higiene", es: "Tres niveles de higiene" },
      p: [{ ca: "Netejar elimina la brutícia visible i la matèria orgànica. Desinfectar redueix els microorganismes d'una superfície fins a un nivell segur. Esterilitzar els elimina tots, incloses les espores, i només és necessari en entorns sanitaris o de laboratori molt concrets.", es: "Limpiar elimina la suciedad visible y la materia orgánica. Desinfectar reduce los microorganismos de una superficie hasta un nivel seguro. Esterilizar los elimina todos, incluidas las esporas, y solo es necesario en entornos sanitarios o de laboratorio muy concretos." }],
      table: { head: [{ ca: "Nivell", es: "Nivel" }, { ca: "Què aconsegueix", es: "Qué consigue" }, { ca: "On s'aplica", es: "Dónde se aplica" }], rows: [
        [{ ca: "Neteja", es: "Limpieza" }, { ca: "Treu brutícia i matèria orgànica", es: "Quita suciedad y materia orgánica" }, { ca: "Tots els espais", es: "Todos los espacios" }],
        [{ ca: "Desinfecció", es: "Desinfección" }, { ca: "Redueix microorganismes", es: "Reduce microorganismos" }, { ca: "Lavabos, cuines, indústria alimentària, punts de contacte", es: "Aseos, cocinas, industria alimentaria, puntos de contacto" }],
        [{ ca: "Esterilització", es: "Esterilización" }, { ca: "Elimina tota forma de vida microbiana", es: "Elimina toda forma de vida microbiana" }, { ca: "Material sanitari i de laboratori", es: "Material sanitario y de laboratorio" }]] } },
    { id: "ordre", h: { ca: "Primer netejar, després desinfectar", es: "Primero limpiar, después desinfectar" },
      p: [{ ca: "Un desinfectant aplicat sobre una superfície bruta perd eficàcia: la matèria orgànica el neutralitza i protegeix els microorganismes. Per això el reglament europeu d'higiene alimentària parla sempre de neteja i desinfecció com a passos successius.", es: "Un desinfectante aplicado sobre una superficie sucia pierde eficacia: la materia orgánica lo neutraliza y protege a los microorganismos. Por eso el reglamento europeo de higiene alimentaria habla siempre de limpieza y desinfección como pasos sucesivos." }],
      callout: { ca: "Respectar el temps de contacte que indica l'etiqueta és tan important com el producte. Si s'eixuga abans, no desinfecta.", es: "Respetar el tiempo de contacto que indica la etiqueta es tan importante como el producto. Si se seca antes, no desinfecta." },
      refs: [3] },
    { id: "productes", h: { ca: "Desinfectants autoritzats i provats", es: "Desinfectantes autorizados y probados" },
      p: [{ ca: "Els desinfectants són biocides: a la Unió Europea només es poden comercialitzar si estan autoritzats segons el reglament 528/2012. La seva eficàcia es demostra amb assajos normalitzats; la norma UNE-EN 14885 indica quins assajos corresponen a cada ús, com la UNE-EN 13697 per a superfícies en l'àmbit alimentari i institucional.", es: "Los desinfectantes son biocidas: en la Unión Europea solo pueden comercializarse si están autorizados según el reglamento 528/2012. Su eficacia se demuestra con ensayos normalizados; la norma UNE-EN 14885 indica qué ensayos corresponden a cada uso, como la UNE-EN 13697 para superficies en el ámbito alimentario e institucional." }],
      list: [{ ca: "Comprovar el número de registre o autorització a l'etiqueta.", es: "Comprobar el número de registro o autorización en la etiqueta." }, { ca: "Revisar a la fitxa tècnica les normes EN superades.", es: "Revisar en la ficha técnica las normas EN superadas." }, { ca: "Respectar dosi, temps de contacte i equips de protecció.", es: "Respetar dosis, tiempo de contacto y equipos de protección." }],
      refs: [1, 2, 4] },
    { id: "verificar", h: { ca: "Com es verifica", es: "Cómo se verifica" },
      p: [{ ca: "La neteja es pot comprovar a simple vista; la desinfecció, no. Per això, en espais crítics fem controls amb mostres de superfície i analítiques de laboratori que confirmen que el protocol funciona.", es: "La limpieza se puede comprobar a simple vista; la desinfección, no. Por eso, en espacios críticos hacemos controles con muestras de superficie y analíticas de laboratorio que confirman que el protocolo funciona." }],
      figure: { src: lab, alt: { ca: "Tècnica de laboratori analitzant mostres", es: "Técnica de laboratorio analizando muestras" }, caption: { ca: "L'anàlisi microbiològica és l'única manera objectiva de validar una desinfecció.", es: "El análisis microbiológico es la única forma objetiva de validar una desinfección." } } },
  ],
  takeaways: [
    { ca: "Neteja, desinfecció i esterilització són nivells diferents.", es: "Limpieza, desinfección y esterilización son niveles distintos." },
    { ca: "Sense neteja prèvia, la desinfecció no és eficaç.", es: "Sin limpieza previa, la desinfección no es eficaz." },
    { ca: "Només desinfectants autoritzats i amb eficàcia provada segons normes EN.", es: "Solo desinfectantes autorizados y con eficacia probada según normas EN." },
  ],
  references: [REF.r528, REF.en14885, REF.r852, REF.en13697],
  related: [
    { to: "/actualitat/blogs/com-dimensionar-pla-de-neteja", label: { ca: "Com es dimensiona un pla de neteja", es: "Cómo se dimensiona un plan de limpieza" } },
    { to: "/actualitat/guies/neteja-industria-alimentaria", label: { ca: "Guia: indústria alimentària", es: "Guía: industria alimentaria" } },
    { to: "/consultoria", label: { ca: "Anàlisis microbiològiques", es: "Análisis microbiológicos" } },
  ],
};
