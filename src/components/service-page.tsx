import { ComplementaryNote } from "@/components/complementary-note";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;
type Photo = { src: string; alt: B; width: number; height: number; position?: string };
type Item = { title: B; text: B };
type Feature = { kicker: B; title: B; text: B; items: Item[]; photo?: Photo };

/**
 * Plantilla comuna de les pàgines de servei i de sector.
 * Segueix l'estructura de la pàgina de Treballs en altura: capçalera amb foto,
 * franja de punts clau, dos blocs foto + llista, dues targetes, què inclou i galeria.
 */
export type ServicePageData = {
  kicker: B;
  title: B;
  intro: B;
  hero: Photo;
  /** "split": text a l'esquerra i foto a la dreta. "integrated": foto a tot l'ample darrere del títol (per a fotos molt clares). */
  heroVariant?: "split" | "integrated";
  highlights: { value: B; label: B }[];
  featureA: Feature;
  featureB?: Feature;
  cards?: Item[];
  scope: { kicker: B; title: B; items: Item[]; photo?: Photo };
  gallery?: { kicker: B; title: B; photos: Photo[] };
};

function CheckList({ items, lang }: { items: Item[]; lang: Language }) {
  return (
    <ul className="mt-10 space-y-7">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-4">
          <Check className="mt-1 size-4 flex-none text-primary" aria-hidden="true" />
          <div>
            <h3 className="title-xs">{t(item.title, lang)}</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Img({ photo, lang, eager }: { photo: Photo; lang: Language; eager?: boolean }) {
  return (
    <img
      src={photo.src}
      alt={t(photo.alt, lang)}
      width={photo.width}
      height={photo.height}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  );
}

function Buttons({ ca }: { ca: boolean }) {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      <Link to="/contacte" hash="sollicitud-visita" className="page-cta-primary">
        {ca ? "Sol·licita una visita tècnica" : "Solicita una visita técnica"}
        <ArrowUpRight aria-hidden="true" />
      </Link>
      <a href="tel:+34972266129" className="page-cta-secondary">
        <Phone aria-hidden="true" />
        972 26 61 29
      </a>
    </div>
  );
}

function FeatureBlock({ feature, lang, photoSide }: { feature: Feature; lang: Language; photoSide: "left" | "right" }) {
  const copy = (
    <>
      <p className="section-kicker">{t(feature.kicker, lang)}</p>
      <h2 className="title-md mt-3">{t(feature.title, lang)}</h2>
      <p className="mt-5 leading-7 text-muted-foreground">{t(feature.text, lang)}</p>
      <CheckList items={feature.items} lang={lang} />
    </>
  );
  if (!feature.photo) {
    return (
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="section-kicker">{t(feature.kicker, lang)}</p>
          <h2 className="title-md mt-3">{t(feature.title, lang)}</h2>
          <p className="mt-5 leading-7 text-muted-foreground">{t(feature.text, lang)}</p>
        </Reveal>
        <Reveal delay={100} className="md:col-span-7">
          <CheckList items={feature.items} lang={lang} />
        </Reveal>
      </div>
    );
  }
  const photo = (
    <div className="altura-photo altura-photo-portrait">
      <Img photo={feature.photo} lang={lang} />
    </div>
  );
  return photoSide === "left" ? (
    <div className="grid gap-12 md:grid-cols-12 md:items-center">
      <Reveal className="md:col-span-5">{photo}</Reveal>
      <Reveal delay={100} className="md:col-span-6 md:col-start-7">{copy}</Reveal>
    </div>
  ) : (
    <div className="grid gap-12 md:grid-cols-12 md:items-center">
      <Reveal className="md:col-span-6">{copy}</Reveal>
      <Reveal delay={100} className="md:col-span-5 md:col-start-8">{photo}</Reveal>
    </div>
  );
}

export function ServicePage({ data }: { data: ServicePageData }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  const integrated = data.heroVariant === "integrated";

  return (
    <>
      {integrated ? (
        <section className="service-hero-integrated">
          <div className="service-hero-integrated-media" style={{ aspectRatio: `${data.hero.width} / ${data.hero.height}` }}>
            <Img photo={data.hero} lang={lang} eager />
          </div>
          <div className="home-shell service-hero-integrated-inner">
            <Reveal className="max-w-xl">
              <p className="section-kicker">{t(data.kicker, lang)}</p>
              <h1 className="page-title mt-5">{t(data.title, lang)}</h1>
              <p className="mt-8 text-lg leading-8 text-muted-foreground">{t(data.intro, lang)}</p>
              <Buttons ca={ca} />
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="home-shell grid gap-12 pt-16 pb-14 md:grid-cols-12 md:items-center md:gap-16 md:pt-24 md:pb-20">
          <Reveal className="md:col-span-6">
            <p className="section-kicker">{t(data.kicker, lang)}</p>
            <h1 className="page-title mt-5">{t(data.title, lang)}</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">{t(data.intro, lang)}</p>
            <Buttons ca={ca} />
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:col-start-8">
            <div className="altura-hero-frame">
              <Img photo={data.hero} lang={lang} eager />
            </div>
          </Reveal>
        </section>
      )}

      <ComplementaryNote />
      <section className="home-shell">
        <div className="altura-highlights">
          {data.highlights.map((h, i) => (
            <Reveal key={i} delay={i * 60} className="altura-highlight">
              <p className="font-display text-xl font-semibold text-primary">{t(h.value, lang)}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(h.label, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-shell py-20 md:py-28">
        <FeatureBlock feature={data.featureA} lang={lang} photoSide="left" />
      </section>

      {data.featureB && (
        <section className="border-y border-border bg-surface">
          <div className="home-shell py-20 md:py-28">
            <FeatureBlock feature={data.featureB} lang={lang} photoSide="right" />
          </div>
        </section>
      )}

      {data.cards && data.cards.length > 0 && (
        <section className="home-shell grid gap-12 py-20 md:grid-cols-2 md:py-28">
          {data.cards.map((card, i) => (
            <Reveal key={i} delay={i * 100} className="altura-card">
              <h2 className="title-sm">{t(card.title, lang)}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{t(card.text, lang)}</p>
            </Reveal>
          ))}
        </section>
      )}

      <section className="border-t border-border bg-surface service-scope-band">
        <div className="home-shell py-20 md:py-28">
          <Reveal>
            <p className="section-kicker">{t(data.scope.kicker, lang)}</p>
            <h2 className="title-md mt-3 max-w-3xl">{t(data.scope.title, lang)}</h2>
          </Reveal>
          {data.scope.photo && (
            <Reveal className="altura-photo altura-photo-band mt-12">
              <Img photo={data.scope.photo} lang={lang} />
            </Reveal>
          )}
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {data.scope.items.map((item, i) => (
              <Reveal key={i} delay={i * 60} className="border-t border-border pt-6">
                <h3 className="title-xs">{t(item.title, lang)}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {data.gallery && data.gallery.photos.length > 0 && (
        <section className="home-shell pb-20 md:pb-28">
          <Reveal>
            <p className="section-kicker">{t(data.gallery.kicker, lang)}</p>
            <h2 className="title-md mt-3 max-w-3xl">{t(data.gallery.title, lang)}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {data.gallery.photos.map((photo, i) => (
              <Reveal key={photo.src} delay={i * 80} className="altura-photo altura-photo-tall">
                <Img photo={photo} lang={lang} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <PageCta />
    </>
  );
}
