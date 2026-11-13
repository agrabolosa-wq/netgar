import { ArrowUpRight, ChevronLeft, FileText } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;

export type ResourceItem = {
  title: B;
  text: B;
  to?: string;
  hash?: string;
  href?: string;
  download?: string;
  label?: B;
};

export type ResourcePageData = {
  kicker: B;
  title: B;
  intro: B;
  image: string;
  imageAlt: B;
  items: ResourceItem[];
  note?: B;
};

function ItemLink({ item, ca }: { item: ResourceItem; ca: boolean }) {
  const label = item.label
    ? t(item.label, ca ? "ca" : "es")
    : ca
      ? "Saber-ne més"
      : "Saber más";
  const inner = (
    <>
      {label}
      <ArrowUpRight className="size-3.5" />
    </>
  );
  const className =
    "mt-4 inline-flex items-center gap-1.5 border-b border-primary pb-1 text-sm font-medium text-primary transition-colors hover:border-transparent";

  if (item.href) {
    return (
      <a href={item.href} download={item.download} className={className}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={item.to ?? "/actualitat"} {...(item.hash ? { hash: item.hash } : {})} className={className}>
      {inner}
    </Link>
  );
}

export function ResourcePage({ data }: { data: ResourcePageData }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return (
    <>
      <section className="content-hero relative overflow-hidden">
        <AmbientDecor />
        <div className="home-shell relative z-10 grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-32">
          <Reveal className="md:col-span-7">
            <Link
              to="/actualitat"
              className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ChevronLeft className="size-3.5" />
              {ca ? "Tornar a Actualitat" : "Volver a Actualidad"}
            </Link>
            <p className="section-kicker mt-8">{t(data.kicker, lang)}</p>
            <DrawLine className="mt-2 max-w-[14rem]" />
            <h1 className="page-title mt-4">{t(data.title, lang)}</h1>
            <p className="mt-9 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{t(data.intro, lang)}</p>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:pt-14">
            <div className="content-hero-media">
              <img
                src={data.image}
                alt={t(data.imageAlt, lang)}
                width={1600}
                height={1067}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-shell py-20 md:py-28">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {data.items.map((item, i) => (
            <Reveal key={i} delay={i * 60} className="border-t border-border pt-6">
              <div className="flex items-start gap-4">
                <FileText className="mt-1 size-4 flex-none text-primary" />
                <div>
                  <h2 className="text-lg font-medium leading-snug md:text-xl">{t(item.title, lang)}</h2>
                  <p className="mt-3 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
                  <ItemLink item={item} ca={ca} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {data.note && (
          <Reveal className="mt-16 border-t border-primary pt-8">
            <p className="max-w-4xl text-xl font-medium leading-snug md:text-2xl">{t(data.note, lang)}</p>
          </Reveal>
        )}
      </section>

      <PageCta />
    </>
  );
}
