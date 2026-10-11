import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/lib/i18n";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; updatedAt: string; version: 1 };
const STORAGE_KEY = "netgar-cookie-consent";

function saveConsent(analytics: boolean, marketing: boolean) {
  const value: Consent = { necessary: true, analytics, marketing, updatedAt: new Date().toISOString(), version: 1 };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("netgar:consent", { detail: value }));
}

export function CookieConsent() {
  const { lang } = useLanguage(); const ca = lang === "ca";
  const [visible, setVisible] = useState(false); const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false); const [marketing, setMarketing] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
    else try { const parsed = JSON.parse(stored) as Consent; setAnalytics(Boolean(parsed.analytics)); setMarketing(Boolean(parsed.marketing)); } catch { setVisible(true); }
    const reopen = () => { setVisible(true); setSettings(true); };
    window.addEventListener("netgar:open-cookie-settings", reopen);
    return () => window.removeEventListener("netgar:open-cookie-settings", reopen);
  }, []);
  const finish = (a: boolean, m: boolean) => { saveConsent(a,m); setVisible(false); setSettings(false); };
  return <>
    {visible && !settings && <section role="region" aria-labelledby="cookie-title" className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-sm rounded-[2px] border border-border bg-background p-5 sm:bottom-6 sm:left-6 sm:right-auto">
      <h2 id="cookie-title" className="text-sm font-medium">{ca?"Cookies":"Cookies"}</h2>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{ca?"Només fem servir cookies necessàries. L’analítica i el màrqueting requereixen el teu permís.":"Solo usamos cookies necesarias. La analítica y el marketing requieren tu permiso."} <Link to="/politica-cookies" className="text-primary underline underline-offset-4">{ca?"Més informació":"Más información"}</Link></p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"><button onClick={()=>finish(true,true)} className="text-primary underline underline-offset-4">{ca?"Acceptar totes":"Aceptar todas"}</button><button onClick={()=>finish(false,false)} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">{ca?"Rebutjar":"Rechazar"}</button><button onClick={()=>setSettings(true)} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">{ca?"Configurar":"Configurar"}</button></div>
    </section>}
    <Dialog open={visible && settings} onOpenChange={(open)=>{ if(!open){setSettings(false);setVisible(true);} }}><DialogContent closeLabel={ca ? "Tancar" : "Cerrar"} className="max-h-[90vh] overflow-y-auto sm:max-w-xl"><DialogHeader><DialogTitle>{ca?"Preferències de privacitat":"Preferencias de privacidad"}</DialogTitle><DialogDescription>{ca?"Tria quines categories autoritzes. Les necessàries sempre estan actives.":"Elige qué categorías autorizas. Las necesarias siempre están activas."}</DialogDescription></DialogHeader><div className="divide-y divide-border border-y border-border">
      <ConsentRow title={ca?"Necessàries":"Necesarias"} text={ca?"Permeten recordar la teva elecció i prestar les funcions bàsiques del web.":"Permiten recordar tu elección y prestar las funciones básicas de la web."} checked disabled onChange={()=>undefined}/>
      <ConsentRow title={ca?"Analítiques":"Analíticas"} text={ca?"Mesuren l’ús del web de manera agregada. No es carregaran fins que les acceptis.":"Miden el uso de la web de forma agregada. No se cargarán hasta que las aceptes."} checked={analytics} onChange={setAnalytics}/>
      <ConsentRow title={ca?"Màrqueting":"Marketing"} text={ca?"Permeten mesurar campanyes o personalitzar comunicacions. No es carregaran fins que les acceptis.":"Permiten medir campañas o personalizar comunicaciones. No se cargarán hasta que las aceptes."} checked={marketing} onChange={setMarketing}/>
    </div><div className="flex flex-col gap-3 sm:flex-row sm:justify-end"><Button variant="outline" onClick={()=>finish(false,false)}>{ca?"Rebutjar totes":"Rechazar todas"}</Button><Button variant="editorial" onClick={()=>finish(analytics,marketing)}>{ca?"Desar preferències":"Guardar preferencias"}</Button></div></DialogContent></Dialog>
  </>;
}

function ConsentRow({title,text,checked,disabled,onChange}:{title:string;text:string;checked:boolean;disabled?:boolean;onChange:(v:boolean)=>void}) { return <div className="flex gap-4 py-5"><Checkbox aria-label={title} checked={checked} disabled={disabled} onCheckedChange={(v)=>onChange(v===true)} className="mt-1"/><div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div></div> }