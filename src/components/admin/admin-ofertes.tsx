import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ConfirmDelete } from "./confirm-delete";

type Oferta = Database["public"]["Tables"]["ofertes"]["Row"];
type OfertaInput = Database["public"]["Tables"]["ofertes"]["Insert"];

const fmtDate = (d: string) => new Date(d).toLocaleDateString("ca-ES");
const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const schema = z.object({
  titol_ca: z.string().trim().min(1, "Obligatori").max(200),
  titol_es: z.string().trim().min(1, "Obligatori").max(200),
  slug: z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Només minúscules, números i guions").max(80),
  area_ca: z.string().trim().max(150),
  area_es: z.string().trim().max(150),
  ubicacio: z.string().trim().min(1, "Obligatori").max(150),
  jornada: z.string().trim().min(1, "Obligatori").max(100),
  descripcio_ca: z.string().trim().max(5000),
  descripcio_es: z.string().trim().max(5000),
  requisits_ca: z.string().trim().max(5000),
  requisits_es: z.string().trim().max(5000),
  data_publicacio: z.string().min(1, "Obligatori"),
  activa: z.boolean(),
});

export function AdminOfertes() {
  const [rows, setRows] = useState<Oferta[]>([]);
  const [editing, setEditing] = useState<Oferta | "new" | null>(null);
  const [deleting, setDeleting] = useState<Oferta | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("ofertes").select("*").order("data_publicacio", { ascending: false });
    if (error) toast.error("No s'han pogut carregar les ofertes.");
    setRows(data ?? []);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const toggle = async (o: Oferta, activa: boolean) => {
    setRows((r) => r.map((x) => (x.id === o.id ? { ...x, activa } : x)));
    const { error } = await supabase.from("ofertes").update({ activa }).eq("id", o.id);
    if (error) { toast.error("No s'ha pogut canviar l'estat."); void load(); }
  };

  const remove = async () => {
    if (!deleting) return;
    const { error } = await supabase.from("ofertes").delete().eq("id", deleting.id);
    setDeleting(null);
    if (error) toast.error("No s'ha pogut eliminar."); else { toast.success("Oferta eliminada."); void load(); }
  };

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-medium">Ofertes</h1>
        <Button variant="editorial" onClick={() => setEditing("new")}><Plus />Nova oferta</Button>
      </div>
      <div className="admin-table-wrap mt-8">
        <table className="admin-table">
          <thead><tr><th>Títol</th><th>Ubicació</th><th>Jornada</th><th>Publicació</th><th>Estat</th><th className="sr-only">Accions</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={6} className="text-muted-foreground">Encara no hi ha ofertes.</td></tr>}
            {rows.map((o) => (
              <tr key={o.id}>
                <td className="font-medium">{o.titol_ca}</td>
                <td>{o.ubicacio}</td>
                <td>{o.jornada}</td>
                <td>{fmtDate(o.data_publicacio)}</td>
                <td>
                  <label className="inline-flex items-center gap-2">
                    <Switch checked={o.activa} onCheckedChange={(v) => toggle(o, v)} aria-label={`Activar ${o.titol_ca}`} />
                    <span className={o.activa ? "text-primary" : "text-muted-foreground"}>{o.activa ? "Activa" : "Inactiva"}</span>
                  </label>
                </td>
                <td className="whitespace-nowrap text-right">
                  <Button variant="ghost" size="icon" aria-label="Editar" onClick={() => setEditing(o)}><Pencil /></Button>
                  <Button variant="ghost" size="icon" aria-label="Eliminar" onClick={() => setDeleting(o)}><Trash2 /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader><DialogTitle>{editing === "new" ? "Nova oferta" : "Editar oferta"}</DialogTitle></DialogHeader>
          {editing !== null && <OfertaForm initial={editing === "new" ? null : editing} onDone={() => { setEditing(null); void load(); }} />}
        </DialogContent>
      </Dialog>

      <ConfirmDelete open={!!deleting} title="Eliminar l'oferta?" text={`S'eliminarà «${deleting?.titol_ca ?? ""}» definitivament.`} onCancel={() => setDeleting(null)} onConfirm={remove} />
    </section>
  );
}

function OfertaForm({ initial, onDone }: { initial: Oferta | null; onDone: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [activa, setActiva] = useState(initial?.activa ?? true);
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [saving, setSaving] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse({ ...fd, slug, activa });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const i of parsed.error.issues) next[String(i.path[0])] ??= i.message;
      setErrors(next); return;
    }
    setErrors({}); setSaving(true);
    const payload: OfertaInput = parsed.data;
    const { error } = initial
      ? await supabase.from("ofertes").update(payload).eq("id", initial.id)
      : await supabase.from("ofertes").insert(payload);
    setSaving(false);
    if (error) {
      if (error.code === "23505") setErrors({ slug: "Aquesta adreça ja existeix." });
      else toast.error("No s'ha pogut desar l'oferta.");
      return;
    }
    toast.success("Oferta desada.");
    onDone();
  };

  const f = (name: keyof z.infer<typeof schema>, label: string, opts: { area?: boolean; type?: string; onChange?: (v: string) => void } = {}) => (
    <label className="admin-field">{label}
      {opts.area
        ? <textarea name={name} rows={4} defaultValue={(initial?.[name] as string) ?? ""} className="form-field resize-y" />
        : <input name={name} type={opts.type ?? "text"} defaultValue={(initial?.[name] as string) ?? (name === "data_publicacio" ? new Date().toISOString().slice(0, 10) : "")} onChange={opts.onChange ? (e) => opts.onChange!(e.target.value) : undefined} className="form-field" />}
      {errors[name] && <span className="text-sm text-destructive">{errors[name]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {f("titol_ca", "Títol (català)", { onChange: (v) => { if (!slugTouched) setSlug(slugify(v)); } })}
      {f("titol_es", "Títol (castellà)")}
      <label className="admin-field sm:col-span-2">Adreça de la pàgina
        <input value={slug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }} className="form-field" />
        <span className="text-xs text-muted-foreground">/contacta/treballa-amb-nosaltres/{slug || "…"}</span>
        {errors["slug"] && <span className="text-sm text-destructive">{errors["slug"]}</span>}
      </label>
      {f("area_ca", "Àrea (català)")}
      {f("area_es", "Àrea (castellà)")}
      {f("ubicacio", "Ubicació")}
      {f("jornada", "Jornada")}
      <div className="sm:col-span-2">{f("descripcio_ca", "Descripció (català)", { area: true })}</div>
      <div className="sm:col-span-2">{f("descripcio_es", "Descripció (castellà)", { area: true })}</div>
      <div className="sm:col-span-2">{f("requisits_ca", "Requisits (català)", { area: true })}</div>
      <div className="sm:col-span-2">{f("requisits_es", "Requisits (castellà)", { area: true })}</div>
      {f("data_publicacio", "Data de publicació", { type: "date" })}
      <label className="flex items-center gap-3 self-end pb-2"><Switch checked={activa} onCheckedChange={setActiva} />{activa ? "Activa" : "Inactiva"}</label>
      <div className="flex justify-end gap-3 sm:col-span-2">
        <Button type="button" variant="ghost" onClick={onDone}>Cancel·lar</Button>
        <Button type="submit" variant="editorial" disabled={saving}>{saving ? "Desant…" : "Desar"}</Button>
      </div>
    </form>
  );
}
