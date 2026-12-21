import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;

export type SpecializedPageData = {
  kicker: B;
  title: B;
  intro: B;
  image: string;
  imageAlt: B;
  bandImage?: { src: string; alt: B; position?: string };
  highlights: { value: B; label: B }[];
  includes: { title: B; text: B }[];
  process: { title: B; text: B }[];
  note?: B;
};

export function SpecializedPage({ data }: { data: SpecializedPageData }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return (
    <>
      <section className="content-hero relative overflow-hidden">
        <AmbientDecor />
        <div className="home-shell relative z-10 grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-32">
          <Reveal className="md:col-span-7">
            <p className="section-kicker">{t(data.kicker, lang)}</p>
            <DrawLine className="mt-2 max-w-[14rem]" />
            <h1 className="page-title mt-4">{t(data.title, lang)}</h1>
            <p className="mt-9 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{t(data.intro, lang)}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="editorial" size="lg">
                <Link to="/contacte" hash="sollicitud-visita">
                  {ca ? "Sol·licita una visita tècnica" : "Solicita una visita técnica"}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:pt-14">
            <div className="content-hero-media">
              <img src={data.image} alt={t(data.imageAlt, lang)} width={1600} height={1067} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {data.highlights.length > 0 && (
        <section className="border-y border-border bg-surface">
          <div className="home-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 md:py-14">
            {data.highlights.map((h, i) => (
              <Reveal key={i} delay={i * 60}>
                <p className="text-3xl font-medium text-primary md:text-4xl">{t(h.value, lang)}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(h.label, lang)}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="home-shell py-20 md:py-28">
        <div className={data.bandImage ? "grid gap-12 md:grid-cols-12 md:gap-16" : undefined}>
          {data.bandImage && (
            <Reveal className="md:col-span-5">
              <div className="specialized-side-photo">
                <img src={data.bandImage.src} alt={t(data.bandImage.alt, lang)} width={1200} height={1500} loading="lazy" style={data.bandImage.position ? { objectPosition: data.bandImage.position } : undefined} />
              </div>
            </Reveal>
          )}
          <div className={data.bandImage ? "md:col-span-7" : undefined}>
            <Reveal>
              <p className="section-kicker">{ca ? "Què inclou" : "Qué incluye"}</p>
              <h2 className="title-md mt-3 max-w-3xl">
                {ca ? "Un servei dissenyat per a les teves exigències." : "Un servicio diseñado para tus exigencias."}
              </h2>
            </Reveal>
            <div className={data.bandImage ? "mt-10 divide-y divide-border border-y border-border" : "mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2"}>
              {data.includes.map((item, i) => (
                <Reveal key={i} delay={i * 60} className={data.bandImage ? "py-6" : "border-t border-border pt-6"}>
                  <div className="flex items-start gap-4">
                    <Check className="mt-1 size-4 flex-none text-primary" />
                    <div>
                      <h3 className="title-xs">{t(item.title, lang)}</h3>
                      <p className="mt-2 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {data.process.length > 0 && <section className="border-y border-border bg-surface">
        <div className="home-shell py-20 md:py-28">
          <Reveal>
            <p className="section-kicker">{ca ? "Com treballem" : "Cómo trabajamos"}</p>
          </Reveal>
          <div className="mt-10 divide-y divide-border">
            {data.process.map((step, i) => (
              <Reveal key={i} delay={i * 60} className="grid gap-6 py-10 md:grid-cols-12 md:items-start">
                <span className="text-sm font-semibold text-primary md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="title-md md:col-span-4">{t(step.title, lang)}</h3>
                <p className="max-w-xl leading-7 text-muted-foreground md:col-span-5 md:col-start-8">{t(step.text, lang)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>}

      {data.note && (
        <section className="home-shell py-20 md:py-28">
          <Reveal>
            <div className="grid gap-8 border-t border-primary pt-8 md:grid-cols-12">
              <Check className="text-primary md:col-span-2" />
              <p className="max-w-4xl text-2xl font-medium leading-snug md:col-span-8 md:text-3xl">{t(data.note, lang)}</p>
            </div>
          </Reveal>
        </section>
      )}

      <PageCta />
    </>
  );
}
