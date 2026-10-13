import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ConfirmDelete } from "./confirm-delete";

type Candidatura = Database["public"]["Tables"]["candidatures"]["Row"];
const ESTATS = ["Nova", "Revisada", "Descartada"] as const;
const fmt = (d: string) => new Date(d).toLocaleString("ca-ES", { dateStyle: "short", timeStyle: "short" });
type FilterKey = "oferta" | "area" | "disponibilitat" | "poblacio";
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "oferta", label: "Oferta" },
  { key: "area", label: "Àrea d'interès" },
  { key: "disponibilitat", label: "Disponibilitat" },
  { key: "poblacio", label: "Població" },
];

export function AdminCandidatures() {
  const [rows, setRows] = useState<Candidatura[]>([]);
  const [filters, setFilters] = useState<Record<FilterKey, string>>({ oferta: "", area: "", disponibilitat: "", poblacio: "" });
  const [open, setOpen] = useState<Candidatura | null>(null);
  const [deleting, setDeleting] = useState<Candidatura | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("candidatures").select("*").order("created_at", { ascending: false });
    if (error) toast.error("No s'han pogut carregar les candidatures.");
    setRows(data ?? []);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const options = useMemo(() => {
    const o = {} as Record<FilterKey, string[]>;
    for (const { key } of FILTERS) o[key] = [...new Set(rows.map((r) => r[key].trim()))].sort((a, b) => a.localeCompare(b, "ca"));
    return o;
  }, [rows]);
  const visible = rows.filter((r) => FILTERS.every(({ key }) => !filters[key] || r[key].trim() === filters[key]));

  const setEstat = async (c: Candidatura, estat: string) => {
    setRows((r) => r.map((x) => (x.id === c.id ? { ...x, estat } : x)));
    setOpen((o) => (o?.id === c.id ? { ...o, estat } : o));
    const { error } = await supabase.from("candidatures").update({ estat }).eq("id", c.id);
    if (error) { toast.error("No s'ha pogut canviar l'estat."); void load(); }
  };

  const download = async (c: Candidatura) => {
    const { data, error } = await supabase.storage.from("cvs").createSignedUrl(c.cv_path, 60, { download: `CV-${c.nom.replace(/[^\p{L}\p{N}]+/gu, "-")}.${c.cv_path.split(".").pop()}` });
    if (error || !data) { toast.error("No s'ha pogut obrir el CV."); return; }
    window.open(data.signedUrl, "_blank", "noopener");
  };

  const remove = async () => {
    const c = deleting; if (!c) return;
    setDeleting(null);
    const st = await supabase.storage.from("cvs").remove([c.cv_path]);
    if (st.error) { toast.error("No s'ha pogut eliminar el CV."); return; }
    const { error } = await supabase.from("candidatures").delete().eq("id", c.id);
    if (error) { toast.error("No s'ha pogut eliminar la candidatura."); return; }
    toast.success("Candidatura eliminada.");
    setOpen(null);
    void load();
  };

  return (
    <section>
      <h1 className="text-2xl font-medium">Candidatures</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FILTERS.map(({ key, label }) => (
          <label key={key} className="admin-field">{label}
            <select className="form-field" value={filters[key]} onChange={(e) => setFilters((f) => ({ ...f, [key]: e.target.value }))}>
              <option value="">Totes</option>
              {options[key].map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{visible.length} candidatures</p>
      <div className="admin-table-wrap mt-3">
        <table className="admin-table">
          <thead><tr><th>Nom</th><th>Oferta</th><th>Població</th><th>Àrea d'interès</th><th>Disponibilitat</th><th>Enviada</th><th>Estat</th></tr></thead>
          <tbody>
            {visible.length === 0 && <tr><td colSpan={7} className="text-muted-foreground">No hi ha candidatures.</td></tr>}
            {visible.map((c) => (
              <tr key={c.id} className="cursor-pointer" onClick={() => setOpen(c)}>
                <td className="font-medium">{c.nom}</td>
                <td>{c.oferta}</td>
                <td>{c.poblacio}</td>
                <td>{c.area}</td>
                <td>{c.disponibilitat}</td>
                <td className="whitespace-nowrap">{fmt(c.created_at)}</td>
                <td><span className={`admin-badge is-${c.estat.toLowerCase()}`}>{c.estat}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
          {open && <>
            <DialogHeader><DialogTitle>{open.nom}</DialogTitle></DialogHeader>
            <dl className="admin-detail">
              <dt>Oferta</dt><dd>{open.oferta}</dd>
              <dt>Correu</dt><dd><a className="text-primary" href={`mailto:${open.email}`}>{open.email}</a></dd>
              <dt>Telèfon</dt><dd><a className="text-primary" href={`tel:${open.telefon}`}>{open.telefon}</a></dd>
              <dt>Població</dt><dd>{open.poblacio}</dd>
              <dt>Àrea d'interès</dt><dd>{open.area}</dd>
              <dt>Disponibilitat</dt><dd>{open.disponibilitat}</dd>
              <dt>Enviada</dt><dd>{fmt(open.created_at)}</dd>
            </dl>
            <div>
              <p className="text-sm text-muted-foreground">Experiència</p>
              <p className="mt-2 whitespace-pre-line leading-7">{open.experiencia}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-sm text-muted-foreground">Estat</span>
              {ESTATS.map((e) => (
                <Button key={e} size="sm" variant={open.estat === e ? "default" : "outline"} onClick={() => setEstat(open, e)}>{e}</Button>
              ))}
            </div>
            <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-5">
              <Button variant="ghost" className="text-destructive" onClick={() => setDeleting(open)}><Trash2 />Eliminar</Button>
              <Button variant="editorial" onClick={() => download(open)}><Download />Descarregar CV</Button>
            </div>
          </>}
        </DialogContent>
      </Dialog>

      <ConfirmDelete open={!!deleting} title="Eliminar la candidatura?" text={`S'eliminaran les dades de ${deleting?.nom ?? ""} i el seu CV.`} onCancel={() => setDeleting(null)} onConfirm={remove} />
    </section>
  );
}
