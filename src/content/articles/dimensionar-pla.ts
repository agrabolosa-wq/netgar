import type { ArticleData } from "@/components/article-view";
import { REF } from "./references";
const hero = "https://images.pexels.com/photos/7141029/pexels-photo-7141029.jpeg?auto=compress&cs=tinysrgb&w=1600";
const quality = "/media/netgar-reunio-calidad.jpg";
const lab = "https://images.pexels.com/photos/3735741/pexels-photo-3735741.jpeg?auto=compress&cs=tinysrgb&w=1600";

export const dimensionarPla: ArticleData = {
  kind: "blog",
  kicker: { ca: "Blog · Planificació", es: "Blog · Planificación" },
  title: { ca: "Com es dimensiona un pla de neteja professional", es: "Cómo se dimensiona un plan de limpieza profesional" },
  lead: { ca: "Un bon servei de neteja no comença amb el carro i la baieta, sinó amb dades: superfícies, usos, persones, horaris i nivell d'exigència. Així calculem hores, freqüències i recursos, i així ho fem mesurable.", es: "Un buen servicio de limpieza no empieza con el carro y la bayeta, sino con datos: superficies, usos, personas, horarios y nivel de exigencia. Así calculamos horas, frecuencias y recursos, y así lo hacemos medible." },
  date: "2026-11-13",
  minutes: 7,
  hero: { src: hero, alt: { ca: "Oficina diàfana neta i ordenada", es: "Oficina diáfana limpia y ordenada" } },
  sections: [
    { id: "obligacio", h: { ca: "Per què cal un pla escrit", es: "Por qué hace falta un plan escrito" },
      p: [{ ca: "La neteja dels llocs de treball no és opcional. El Reial decret 486/1997 obliga a mantenir locals, instal·lacions i serveis higiènics en condicions adequades i a netejar-los periòdicament, eliminant ràpidament els residus i les taques que puguin suposar un risc.", es: "La limpieza de los lugares de trabajo no es opcional. El Real Decreto 486/1997 obliga a mantener locales, instalaciones y servicios higiénicos en condiciones adecuadas y a limpiarlos periódicamente, eliminando con rapidez los residuos y manchas que puedan suponer un riesgo." },
          { ca: "Un pla escrit tradueix aquesta obligació en tasques concretes, assignades i comprovables.", es: "Un plan escrito traduce esa obligación en tareas concretas, asignadas y comprobables." }],
      refs: [1] },
    { id: "zones", h: { ca: "1. Superfície i tipus d'espai", es: "1. Superficie y tipo de espacio" },
      p: [{ ca: "No és el mateix netejar 500 m² d'oficines diàfanes que 500 m² de vestidors, lavabos i zones de producció. Classifiquem cada zona pel seu ús i pel seu nivell de risc higiènic.", es: "No es lo mismo limpiar 500 m² de oficinas diáfanas que 500 m² de vestuarios, aseos y zonas de producción. Clasificamos cada zona por su uso y su nivel de riesgo higiénico." }],
      table: { head: [{ ca: "Zona", es: "Zona" }, { ca: "Exemples", es: "Ejemplos" }, { ca: "Exigència", es: "Exigencia" }], rows: [
        [{ ca: "Nobles", es: "Nobles" }, { ca: "Recepció, despatxos, sales", es: "Recepción, despachos, salas" }, { ca: "Imatge", es: "Imagen" }],
        [{ ca: "Humides", es: "Húmedas" }, { ca: "Lavabos, vestidors, office", es: "Aseos, vestuarios, office" }, { ca: "Higiene alta", es: "Higiene alta" }],
        [{ ca: "Tècniques", es: "Técnicas" }, { ca: "Producció, laboratoris, sales blanques", es: "Producción, laboratorios, salas blancas" }, { ca: "Protocol específic", es: "Protocolo específico" }],
        [{ ca: "De pas", es: "De paso" }, { ca: "Passadissos, escales, ascensors", es: "Pasillos, escaleras, ascensores" }, { ca: "Trànsit", es: "Tránsito" }]] } },
    { id: "persones", h: { ca: "2. Persones i intensitat d'ús", es: "2. Personas e intensidad de uso" },
      p: [{ ca: "El nombre de persones que hi ha cada dia —treballadors, clients, alumnes o pacients— marca la brutícia real. Un lavabo amb 20 usos diaris no necessita la mateixa freqüència que un amb 200.", es: "El número de personas que hay cada día —trabajadores, clientes, alumnos o pacientes— marca la suciedad real. Un aseo con 20 usos diarios no necesita la misma frecuencia que uno con 200." }],
      callout: { ca: "Els rendiments (m² per hora) són orientatius: el mateix metre quadrat pot demanar el doble de temps segons el mobiliari, el paviment i l'ús.", es: "Los rendimientos (m² por hora) son orientativos: el mismo metro cuadrado puede pedir el doble de tiempo según mobiliario, pavimento y uso." } },
    { id: "horaris", h: { ca: "3. Horaris i franges disponibles", es: "3. Horarios y franjas disponibles" },
      p: [{ ca: "Definim quan es pot netejar sense interferir en l'activitat: abans d'obrir, en franges centrals o en acabar la jornada. Això condiciona el nombre de persones de l'equip i la durada de cada servei, i també l'avaluació de riscos laborals del personal.", es: "Definimos cuándo se puede limpiar sin interferir en la actividad: antes de abrir, en franjas centrales o al acabar la jornada. Esto condiciona el número de personas del equipo y la duración de cada servicio, y también la evaluación de riesgos laborales del personal." }],
      refs: [2] },
    { id: "frequencies", h: { ca: "4. Freqüències per tasca", es: "4. Frecuencias por tarea" },
      p: [{ ca: "Cada tasca té la seva periodicitat. Els punts de contacte (manetes, interruptors, botons d'ascensor) solen requerir un repàs diari; els vidres o les neteges a fons, una programació periòdica.", es: "Cada tarea tiene su periodicidad. Los puntos de contacto (manillas, interruptores, botones de ascensor) suelen requerir un repaso diario; los cristales o las limpiezas a fondo, una programación periódica." }],
      list: [{ ca: "Diària: papereres, lavabos, punts de contacte, terres de pas.", es: "Diaria: papeleras, aseos, puntos de contacto, suelos de paso." }, { ca: "Setmanal: mobiliari complet, portes, vidres interiors baixos.", es: "Semanal: mobiliario completo, puertas, cristales interiores bajos." }, { ca: "Mensual o trimestral: vidres exteriors, llums, tractament de paviments.", es: "Mensual o trimestral: cristales exteriores, luminarias, tratamiento de pavimentos." }],
      figure: { src: quality, alt: { ca: "Supervisora revisant una llista de verificació", es: "Supervisora revisando una lista de verificación" }, caption: { ca: "Cada tasca queda escrita amb la seva freqüència i la persona responsable.", es: "Cada tarea queda escrita con su frecuencia y la persona responsable." } } },
    { id: "control", h: { ca: "5. Productes, maquinària i control de qualitat", es: "5. Productos, maquinaria y control de calidad" },
      p: [{ ca: "Escollim productes adequats a cada superfície, amb fitxes de seguretat i etiquetatge segons el reglament CLP. Després fixem com es mesurarà el resultat: la norma UNE-EN 13549 descriu com establir criteris, inspeccions per mostreig i nivells de qualitat acceptables per als serveis de neteja.", es: "Escogemos productos adecuados a cada superficie, con fichas de seguridad y etiquetado según el reglamento CLP. Después fijamos cómo se medirá el resultado: la norma UNE-EN 13549 describe cómo establecer criterios, inspecciones por muestreo y niveles de calidad aceptables para los servicios de limpieza." },
          { ca: "Quan l'activitat ho demana, afegim anàlisis microbiològiques de superfícies, aigua o aire, i integrem tot el seguiment en el nostre sistema de gestió certificat ISO 9001 i ISO 14001.", es: "Cuando la actividad lo pide, añadimos análisis microbiológicos de superficies, agua o aire, e integramos todo el seguimiento en nuestro sistema de gestión certificado ISO 9001 e ISO 14001." }],
      figure: { src: lab, alt: { ca: "Presa de mostres per a anàlisi microbiològica", es: "Toma de muestras para análisis microbiológico" }, caption: { ca: "Les anàlisis microbiològiques verifiquen el resultat amb dades objectives.", es: "Los análisis microbiológicos verifican el resultado con datos objetivos." } },
      refs: [3, 4, 5, 6] },
  ],
  takeaways: [
    { ca: "El pla parteix de dades: zones, usos, persones i horaris.", es: "El plan parte de datos: zonas, usos, personas y horarios." },
    { ca: "Cada tasca té freqüència, responsable i criteri d'acceptació.", es: "Cada tarea tiene frecuencia, responsable y criterio de aceptación." },
    { ca: "La qualitat es mesura amb inspeccions i, si cal, anàlisis.", es: "La calidad se mide con inspecciones y, si hace falta, análisis." },
  ],
  references: [REF.rd486, REF.lprl, REF.une13549, REF.clp, REF.iso9001, REF.iso14001],
  related: [
    { to: "/metode-netgar", label: { ca: "Mètode Netgar", es: "Método Netgar" } },
    { to: "/consultoria", label: { ca: "Consultoria i anàlisis", es: "Consultoría y análisis" } },
    { to: "/actualitat/blogs/netejar-desinfectar-esterilitzar", label: { ca: "Netejar, desinfectar o esterilitzar", es: "Limpiar, desinfectar o esterilizar" } },
  ],
};
