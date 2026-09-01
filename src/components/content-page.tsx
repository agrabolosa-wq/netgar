import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { useLanguage, t, type Language } from "@/lib/i18n";
import { useState } from "react";
import lab from "@/assets/netgar-lab.jpg.asset.json";
import food from "@/assets/netgar-food.jpg.asset.json";
import green from "@/assets/netgar-sustainability.jpg.asset.json";

type B = Record<Language, string>;
export type PageData = { eyebrow: B; title: B; intro: B; sections: { title: B; text: B }[]; note?: B };

export function ContentPage({ data, expandable = false }: { data: PageData; expandable?: boolean }) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => {
    setOpen(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };
  const eyebrow = t(data.eyebrow, lang);
  const pageImage = eyebrow.includes("14001") ? green.url : eyebrow.includes("Veterin") ? food.url : lab.url;
  return <>
    <section className="content-hero"><div className="home-shell grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-36"><Reveal className="md:col-span-7"><p className="section-kicker">{eyebrow}</p><h1 className="page-title mt-8">{t(data.title,lang)}</h1><p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{t(data.intro,lang)}</p></Reveal><Reveal delay={120} className="md:col-span-5 md:pt-14"><div className="content-hero-media"><img src={pageImage} alt="" width={1600} height={1067} className="h-full w-full object-cover"/></div></Reveal></div></section>
    <section className="border-y border-border bg-surface"><div className={expandable ? "home-shell" : "home-shell divide-y divide-border"}>
      {data.sections.map((s,i) => {
        const title = t(s.title, lang);
        const text = t(s.text, lang);
        const isOpen = open.has(i);
        if (!expandable) {
          return <Reveal key={i} delay={i*70} className="content-row grid gap-8 py-14 md:grid-cols-12 md:items-start md:py-20"><span className="text-sm font-semibold text-primary md:col-span-2">{String(i+1).padStart(2,"0")}</span><h2 className="text-3xl font-medium leading-tight md:col-span-4 md:text-4xl">{title}</h2><p className="max-w-xl leading-7 text-muted-foreground md:col-span-5 md:col-start-8">{text}</p></Reveal>;
        }
        return <Reveal key={i} delay={i*70} className="accordion-item border-b border-border last:border-b-0">
          <button
            type="button"
            onClick={() => toggle(i)}
            aria-expanded={isOpen}
            className="group flex w-full items-start gap-6 py-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 md:items-center md:gap-10 md:py-10"
          >
            <span className="w-10 pt-1 text-sm font-semibold text-primary md:w-12 md:pt-0">{String(i+1).padStart(2,"0")}</span>
            <span role="heading" aria-level={2} className="flex-1 text-2xl font-medium leading-tight transition-colors duration-300 group-hover:text-primary md:text-4xl">{title}</span>
            <span className="flex-none pt-1 text-primary transition-transform duration-300 group-hover:scale-110 md:pt-0" aria-hidden="true">{isOpen ? <Minus size={22} strokeWidth={1.5}/> : <Plus size={22} strokeWidth={1.5}/>}</span>
          </button>
          <div className="accordion-panel" data-open={isOpen}><div><p className="pb-8 pl-16 pr-12 text-base leading-7 text-muted-foreground md:pl-[5.5rem] md:text-lg md:leading-8">{text}</p></div></div>
        </Reveal>;
      })}
    </div></section>
    {data.note && <section className="home-shell py-24 md:py-32"><Reveal><div className="grid gap-8 border-t border-primary pt-8 md:grid-cols-12"><Check className="text-primary md:col-span-2"/><p className="max-w-4xl text-2xl font-medium leading-snug md:col-span-8 md:text-4xl">{t(data.note,lang)}</p></div></Reveal></section>}
    <section className="bg-primary py-24 text-primary-foreground md:py-28"><div className="home-shell flex flex-col items-start justify-between gap-10 md:flex-row md:items-end"><div><p className="text-xs uppercase opacity-70">Netgar · Olot</p><h2 className="mt-6 max-w-3xl text-4xl font-medium leading-tight md:text-6xl">{lang === "ca" ? "Posem la teva incidència sota control." : "Ponemos tu incidencia bajo control."}</h2></div><Button asChild variant="secondary" size="lg"><Link to="/contacte">{lang === "ca" ? "Sol·licita una visita" : "Solicita una visita"}<ArrowUpRight/></Link></Button></div></section>
  </>;
}