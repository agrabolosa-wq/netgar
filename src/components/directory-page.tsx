import { ArrowUpRight } from "lucide-react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;

export type DirectoryEntry = { to: NonNullable<LinkProps["to"]>; title: B; text: B; image: string };

export function DirectoryPage({ kicker, title, intro, entries }: { kicker: B; title: B; intro: B; entries: DirectoryEntry[] }) {
  const { lang } = useLanguage();

  return (
    <>
      <section className="content-hero relative overflow-hidden">
        <AmbientDecor />
        <div className="home-shell relative z-10 py-20 md:py-28">
          <Reveal className="max-w-3xl">
            <p className="section-kicker">{t(kicker, lang)}</p>
            <DrawLine className="mt-2 max-w-[14rem]" />
            <h1 className="page-title mt-4">{t(title, lang)}</h1>
            <p className="mt-8 text-lg leading-8 text-muted-foreground md:text-xl">{t(intro, lang)}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="home-shell grid gap-10 py-16 md:grid-cols-2 md:py-20">
          {entries.map((entry, i) => (
            <Reveal key={entry.to} delay={i * 70}>
              <Link
                to={entry.to}
                className="group flex h-full flex-col border border-border bg-background transition-colors duration-300 hover:border-primary"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={entry.image}
                    alt={t(entry.title, lang)}
                    className="h-full w-full object-cover opacity-[0.86] transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h2 className="flex items-start justify-between gap-4 text-xl font-medium leading-snug transition-colors group-hover:text-primary md:text-2xl">
                    {t(entry.title, lang)}
                    <ArrowUpRight className="mt-1 size-4 flex-none text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h2>
                  <p className="mt-4 leading-7 text-muted-foreground">{t(entry.text, lang)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <PageCta />
    </>
  );
}
