import type { ArticleData } from "@/components/article-view";
import { REF } from "./references";
const hero = "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=1600";
const quality = "https://images.pexels.com/photos/10922959/pexels-photo-10922959.jpeg?auto=compress&cs=tinysrgb&w=1600";

export const guiaAlimentaria: ArticleData = {
  kind: "guia",
  kicker: { ca: "Guia · Indústria alimentària", es: "Guía · Industria alimentaria" },
  title: { ca: "Guia de neteja i desinfecció a la indústria alimentària", es: "Guía de limpieza y desinfección en la industria alimentaria" },
  lead: { ca: "A la indústria alimentària, la neteja forma part de la seguretat del producte. Aquesta guia resumeix què exigeix la normativa, com s'estructura un pla de neteja i desinfecció i quins registres cal conservar.", es: "En la industria alimentaria, la limpieza forma parte de la seguridad del producto. Esta guía resume qué exige la normativa, cómo se estructura un plan de limpieza y desinfección y qué registros hay que conservar." },
  date: "2026-11-13",
  minutes: 8,
  hero: { src: hero, alt: { ca: "Operària de Netgar en una zona de producció alimentària", es: "Operaria de Netgar en una zona de producción alimentaria" } },
  sections: [
    { id: "normativa", h: { ca: "Què diu la normativa", es: "Qué dice la normativa" },
      p: [{ ca: "El reglament (CE) 852/2004 obliga els operadors alimentaris a mantenir nets els locals i els equips, i a netejar-los i desinfectar-los amb una freqüència suficient per evitar la contaminació. També obliga a aplicar procediments basats en els principis APPCC, dins dels quals el pla de neteja i desinfecció és un prerequisit.", es: "El reglamento (CE) 852/2004 obliga a los operadores alimentarios a mantener limpios los locales y equipos, y a limpiarlos y desinfectarlos con una frecuencia suficiente para evitar la contaminación. También obliga a aplicar procedimientos basados en los principios APPCC, dentro de los cuales el plan de limpieza y desinfección es un prerrequisito." }],
      refs: [1, 2] },
    { id: "pla", h: { ca: "Què ha d'incloure el pla", es: "Qué debe incluir el plan" },
      p: [{ ca: "Un pla de neteja i desinfecció ha de respondre, per a cada zona i equip, a les preguntes què, com, amb què, quan i qui.", es: "Un plan de limpieza y desinfección debe responder, para cada zona y equipo, a las preguntas qué, cómo, con qué, cuándo y quién." }],
      table: { head: [{ ca: "Element", es: "Elemento" }, { ca: "Contingut", es: "Contenido" }], rows: [
        [{ ca: "Què", es: "Qué" }, { ca: "Inventari de zones, superfícies i equips", es: "Inventario de zonas, superficies y equipos" }],
        [{ ca: "Com", es: "Cómo" }, { ca: "Procediment pas a pas: retirada de residus, neteja, esbandida, desinfecció, esbandida final si cal", es: "Procedimiento paso a paso: retirada de residuos, limpieza, aclarado, desinfección, aclarado final si procede" }],
        [{ ca: "Amb què", es: "Con qué" }, { ca: "Productes aptes per a ús alimentari, dosi i temps de contacte", es: "Productos aptos para uso alimentario, dosis y tiempo de contacto" }],
        [{ ca: "Quan", es: "Cuándo" }, { ca: "Freqüència: en acabar la producció, diària, setmanal…", es: "Frecuencia: al terminar la producción, diaria, semanal…" }],
        [{ ca: "Qui", es: "Quién" }, { ca: "Persona responsable i persona que verifica", es: "Persona responsable y persona que verifica" }]] },
      refs: [2, 5] },
    { id: "punts", h: { ca: "Punts crítics que no es poden oblidar", es: "Puntos críticos que no se pueden olvidar" },
      p: [{ ca: "A més de les superfícies de contacte amb aliments, hi ha zones on la brutícia s'acumula sense que es vegi.", es: "Además de las superficies de contacto con alimentos, hay zonas donde la suciedad se acumula sin que se vea." }],
      list: [{ ca: "Desguassos, canals i juntes de paviment.", es: "Desagües, canaletas y juntas de pavimento." }, { ca: "Parts internes de cintes, talladores i maquinària desmuntable.", es: "Partes internas de cintas, cortadoras y maquinaria desmontable." }, { ca: "Cambres frigorífiques, evaporadors i ventiladors.", es: "Cámaras frigoríficas, evaporadores y ventiladores." }, { ca: "Instal·lacions d'aigua amb risc de legionel·la.", es: "Instalaciones de agua con riesgo de legionela." }],
      callout: { ca: "Les instal·lacions d'aigua calenta, torres de refrigeració i similars tenen el seu propi programa de manteniment i neteja, regulat pel RD 487/2022.", es: "Las instalaciones de agua caliente, torres de refrigeración y similares tienen su propio programa de mantenimiento y limpieza, regulado por el RD 487/2022." },
      refs: [4] },
    { id: "verificacio", h: { ca: "Verificació i registres", es: "Verificación y registros" },
      p: [{ ca: "El pla només és vàlid si es pot demostrar que s'aplica i que funciona. Cal conservar registres de cada neteja, de les inspeccions visuals i dels controls analítics de superfícies, i revisar el pla quan canviïn processos, productes o resultats.", es: "El plan solo es válido si se puede demostrar que se aplica y que funciona. Hay que conservar registros de cada limpieza, de las inspecciones visuales y de los controles analíticos de superficies, y revisar el plan cuando cambien procesos, productos o resultados." }],
      list: [{ ca: "Fulls de registre signats per torn.", es: "Hojas de registro firmadas por turno." }, { ca: "Inspecció visual abans de reprendre la producció.", es: "Inspección visual antes de reanudar la producción." }, { ca: "Mostreig microbiològic periòdic de superfícies.", es: "Muestreo microbiológico periódico de superficies." }, { ca: "Accions correctores documentades.", es: "Acciones correctoras documentadas." }],
      figure: { src: quality, alt: { ca: "Revisió de registres de neteja", es: "Revisión de registros de limpieza" }, caption: { ca: "Els registres són la prova davant d'una auditoria o una inspecció sanitària.", es: "Los registros son la prueba ante una auditoría o una inspección sanitaria." } } },
  ],
  takeaways: [
    { ca: "El pla de neteja i desinfecció és un prerequisit de l'APPCC.", es: "El plan de limpieza y desinfección es un prerrequisito del APPCC." },
    { ca: "Ha de definir què, com, amb què, quan i qui.", es: "Debe definir qué, cómo, con qué, cuándo y quién." },
    { ca: "Sense registres i verificació, no es pot demostrar.", es: "Sin registros y verificación, no se puede demostrar." },
  ],
  references: [REF.r852, REF.aesan, REF.en13697, REF.rd487, REF.r528],
  related: [
    { to: "/sectors/industries", label: { ca: "Sector indústria", es: "Sector industria" } },
    { to: "/actualitat/blogs/netejar-desinfectar-esterilitzar", label: { ca: "Netejar, desinfectar o esterilitzar", es: "Limpiar, desinfectar o esterilizar" } },
    { to: "/consultoria", label: { ca: "Consultoria i auditories", es: "Consultoría y auditorías" } },
  ],
};
