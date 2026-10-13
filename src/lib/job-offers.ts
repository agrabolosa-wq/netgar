import type { Language } from "@/lib/i18n";

type Bilingual = Record<Language, string>;

export type JobOffer = {
  id: string;
  title: Bilingual;
  area: Bilingual;
  location: Bilingual;
  jornada: string;
  text: Bilingual;
  requisits: Bilingual;
  publishedAt: string;
};

export type OfertaRow = {
  slug: string;
  titol_ca: string;
  titol_es: string;
  area_ca: string;
  area_es: string;
  ubicacio: string;
  jornada: string;
  descripcio_ca: string;
  descripcio_es: string;
  requisits_ca: string;
  requisits_es: string;
  data_publicacio: string;
};

export const toJobOffer = (row: OfertaRow): JobOffer => ({
  id: row.slug,
  title: { ca: row.titol_ca, es: row.titol_es || row.titol_ca },
  area: { ca: row.area_ca, es: row.area_es || row.area_ca },
  location: { ca: row.ubicacio, es: row.ubicacio },
  jornada: row.jornada,
  text: { ca: row.descripcio_ca, es: row.descripcio_es || row.descripcio_ca },
  requisits: { ca: row.requisits_ca, es: row.requisits_es || row.requisits_ca },
  publishedAt: row.data_publicacio,
});
