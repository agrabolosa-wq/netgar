import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, FileText, Info } from "lucide-react";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";

export type B = Record<Language, string>;
export type ArticleSection = {
  id: string;
  h: B;
  p: B[];
  list?: B[];
  figure?: { src: string; alt: B; caption: B };
  callout?: B;
  table?: { head: B[]; rows: B[][] };
  refs?: number[];
};
export type ArticleReference = { label: string; detail: B; href: string };
export type ArticleData = {
  kind: "blog" | "guia";
  kicker: B;
  title: B;
  lead: B;
  date: string;
  minutes: number;
  hero: { src: string; alt: B };
  sections: ArticleSection[];
  takeaways: B[];
  references: ArticleReference[];
  related: { to: string; label: B }[];
};

export function ArticleView({ data }: { data: ArticleData }) {
  const { lang } = useLanguage();
  const c = (v: B) => v[lang];
  const ca = lang === "ca";
  const backTo = data.kind === "blog" ? "/actualitat/blogs" : "/actualitat/guies";
  const date = new Date(data.date).toLocaleDateString(ca ? "ca-ES" : "es-ES", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <article>
        <header className="home-shell pt-16 md:pt-24">
          <Reveal className="max-w-4xl">
            <Link to={backTo} className="flex w-fit items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary">
              <ChevronLeft className="size-3.5" />
              {data.kind === "blog" ? (ca ? "Tornar als blogs" : "Volver a los blogs") : (ca ? "Tornar a les guies" : "Volver a las guías")}
            </Link>
            <p className="section-kicker mt-8 flex w-fit">{c(data.kicker)}</p>
            <h1 className="page-title mt-5">{c(data.title)}</h1>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
              <span>Netgar</span><span>{date}</span><span>{ca ? `Lectura de ${data.minutes} minuts` : `Lectura de ${data.minutes} minutos`}</span><span>{data.references.length} {ca ? "fonts citades" : "fuentes citadas"}</span>
            </p>
          </Reveal>
        </header>
        <figure className="home-shell mt-12 md:mt-16">
          <div className="aspect-[21/9] overflow-hidden bg-surface">
            <img src={data.hero.src} alt={c(data.hero.alt)} className="size-full object-cover" />
          </div>
        </figure>

        <div className="home-shell grid gap-12 py-16 md:py-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-kicker">{ca ? "Continguts" : "Contenidos"}</p>
            <ol className="mt-5 space-y-3 border-l border-border pl-4 text-sm">
              {data.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-primary">{c(s.h)}</a></li>)}
              <li><a href="#fonts" className="text-muted-foreground transition-colors hover:text-primary">{ca ? "Normativa i fonts" : "Normativa y fuentes"}</a></li>
            </ol>
          </aside>

          <div className="max-w-3xl">
            <p className="text-xl leading-9 text-foreground md:text-2xl md:leading-10">{c(data.lead)}</p>

            {data.sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-16 scroll-mt-28 border-t border-border pt-10">
                <h2 className="title-md">{c(s.h)}</h2>
                {s.p.map((p, i) => <p key={i} className="mt-5 leading-8 text-muted-foreground">{c(p)}</p>)}
                {s.list && <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted-foreground marker:text-primary">{s.list.map((li, i) => <li key={i}>{c(li)}</li>)}</ul>}
                {s.table && (
                  <div className="mt-8 overflow-x-auto border border-border">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-surface"><tr>{s.table.head.map((h, i) => <th key={i} className="px-4 py-3 font-medium">{c(h)}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((r, i) => <tr key={i} className="border-t border-border">{r.map((cell, j) => <td key={j} className="px-4 py-3 text-muted-foreground">{c(cell)}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {s.callout && <p className="mt-8 flex gap-3 border-l-2 border-primary bg-surface p-5 text-sm leading-7"><Info className="mt-1 size-4 shrink-0 text-primary" />{c(s.callout)}</p>}
                {s.figure && (
                  <figure className="mt-10">
                    <div className="aspect-[3/2] overflow-hidden bg-surface"><img src={s.figure.src} alt={c(s.figure.alt)} loading="lazy" className="size-full object-cover" /></div>
                    <figcaption className="mt-3 text-xs text-muted-foreground">{c(s.figure.caption)}</figcaption>
                  </figure>
                )}
                {s.refs && <p className="mt-5 text-xs text-muted-foreground">{ca ? "Referència: " : "Referencia: "}{s.refs.map((n) => <a key={n} href={`#ref-${n}`} className="mr-2 text-primary hover:underline">[{n}] {data.references[n - 1]?.label}</a>)}</p>}
              </section>
            ))}

            <section className="mt-16 bg-surface p-8 md:p-10">
              <p className="section-kicker">{ca ? "En resum" : "En resumen"}</p>
              <ul className="mt-5 space-y-3 leading-7">{data.takeaways.map((t, i) => <li key={i} className="flex gap-3"><span className="text-primary">—</span>{c(t)}</li>)}</ul>
            </section>

            <section id="fonts" className="mt-16 scroll-mt-28 border-t border-border pt-10">
              <h2 className="title-md">{ca ? "Normativa i fonts de referència" : "Normativa y fuentes de referencia"}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{ca ? "Documents oficials i normes tècniques en què es basa aquest contingut. Les normes UNE i ISO són de pagament i es consulten als seus organismes." : "Documentos oficiales y normas técnicas en los que se basa este contenido. Las normas UNE e ISO son de pago y se consultan en sus organismos."}</p>
              <ol className="mt-8 divide-y divide-border border-y border-border">
                {data.references.map((r, i) => (
                  <li key={r.label} id={`ref-${i + 1}`} className="scroll-mt-28">
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-5">
                      <span className="w-8 shrink-0 text-sm text-primary">[{i + 1}]</span>
                      <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span className="flex-1"><span className="font-medium group-hover:text-primary">{r.label}</span><span className="mt-1 block text-sm text-muted-foreground">{c(r.detail)}</span></span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-16">
              <p className="section-kicker">{ca ? "Continua llegint" : "Sigue leyendo"}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {data.related.map((r) => <Link key={r.to} to={r.to} className="border border-border px-4 py-2 text-sm transition-colors hover:border-primary hover:text-primary">{c(r.label)}</Link>)}
              </div>
            </section>
          </div>
        </div>
      </article>
      <PageCta />
    </>
  );
}

export function articleHead(data: ArticleData, url: string, image?: string) {
  const title = `${data.title.ca} | Netgar`;
  const desc = data.lead.ca.slice(0, 158);
  return {
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:url", content: url }, { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": data.kind === "blog" ? "BlogPosting" : "Article",
      headline: data.title.ca, description: desc, inLanguage: "ca", datePublished: data.date, image,
      author: { "@type": "Organization", name: "Netgar" }, publisher: { "@type": "Organization", name: "Netgar" },
      mainEntityOfPage: url, citation: data.references.map((r) => ({ "@type": "CreativeWork", name: r.label, url: r.href })),
    }) }],
  };
}
