import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;
export type PageData = { eyebrow: B; title: B; intro: B; sections: { title: B; text: B }[]; note?: B };

export function ContentPage({ data }: { data: PageData }) {
  const { lang } = useLanguage();
  return <>
    <section className="section-shell pb-20 pt-24 md:pb-28 md:pt-36"><Reveal><p className="mb-8 text-xs font-semibold uppercase tracking-[.18em] text-primary">{t(data.eyebrow,lang)}</p><h1 className="max-w-5xl text-5xl font-light leading-[1.06] tracking-normal md:text-7xl">{t(data.title,lang)}</h1><p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground">{t(data.intro,lang)}</p></Reveal></section>
    <section className="border-y border-border bg-surface py-20 md:py-28"><div className="section-shell"><div className="grid gap-px border-l border-t border-border md:grid-cols-2">{data.sections.map((s,i)=><Reveal key={i} delay={i*90} className="border-b border-r border-border bg-background p-8 md:p-12"><span className="text-sm font-medium text-primary">{String(i+1).padStart(2,"0")}</span><h2 className="mt-10 text-2xl font-normal">{t(s.title,lang)}</h2><p className="mt-4 max-w-md leading-7 text-muted-foreground">{t(s.text,lang)}</p></Reveal>)}</div></div></section>
    {data.note && <section className="section-shell py-20"><Reveal><div className="flex max-w-3xl gap-5"><Check className="mt-1 shrink-0 text-primary"/><p className="text-xl font-light leading-8">{t(data.note,lang)}</p></div></Reveal></section>}
    <section className="bg-primary py-20 text-primary-foreground"><div className="section-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="text-xs uppercase tracking-[.18em] opacity-70">Netgar · Olot</p><h2 className="mt-5 max-w-2xl text-4xl font-light md:text-5xl">{lang === "ca" ? "Posem la teva incidència sota control." : "Ponemos tu incidencia bajo control."}</h2></div><Button asChild variant="secondary" size="lg"><Link to="/contacte">{lang === "ca" ? "Parlem-ne" : "Hablemos"}<ArrowUpRight/></Link></Button></div></section>
  </>;
}