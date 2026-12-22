import { ArrowUpRight, ChevronLeft, FileText } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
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
  /** Small label above the title (e.g. "Guia", "Cas d'èxit") when a page mixes kinds. */
  tag?: B;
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
      <section className="resource-hero">
        <img src={data.image} alt={t(data.imageAlt, lang)} width={1600} height={1067} className="resource-hero-bg" fetchPriority="high" />
        <div className="resource-hero-shade" aria-hidden="true" />
        <div className="home-shell resource-hero-content">
          <Reveal>
            <Link to="/actualitat" className="resource-hero-back">
              <ChevronLeft className="size-3.5" />
              {ca ? "Tornar a Actualitat" : "Volver a Actualidad"}
            </Link>
            <p className="section-kicker mt-10">{t(data.kicker, lang)}</p>
            <h1 className="page-title mt-4">{t(data.title, lang)}</h1>
            <p className="resource-hero-intro">{t(data.intro, lang)}</p>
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
                  {item.tag && <p className="mb-2 text-[.7rem] font-semibold uppercase tracking-[.08em] text-primary">{t(item.tag, lang)}</p>}
                  <h2 className="title-xs">{t(item.title, lang)}</h2>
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
