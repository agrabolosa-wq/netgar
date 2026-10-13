import type { Language } from "@/lib/i18n";

type Bilingual = Record<Language, string>;

export type JobOffer = {
  id: string;
  title: Bilingual;
  area: Bilingual;
  location: Bilingual;
  text: Bilingual;
};

// Quan hi hagi ofertes obertes, afegeix-les aquí: es llisten automàticament
// i cadascuna té la seva pàgina a /contacta/treballa-amb-nosaltres/<id>.
export const jobOffers: JobOffer[] = [];

export const findJobOffer = (id: string) => jobOffers.find((offer) => offer.id === id);
