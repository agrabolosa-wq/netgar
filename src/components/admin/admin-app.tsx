import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { AdminOfertes } from "./admin-ofertes";
import { AdminCandidatures } from "./admin-candidatures";

export function AdminApp() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<"ofertes" | "candidatures">("ofertes");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }).then(({ data }) => setIsAdmin(data === true));
  }, [session]);

  if (session === undefined) return <div className="admin-shell" />;
  if (!session) return <AdminLogin />;

  return (
    <div className="admin-shell">
      <Toaster />
      <header className="admin-header">
        <div className="admin-wrap flex items-center justify-between gap-4 py-5">
          <p className="font-medium">Netgar · <span className="text-primary">Administració</span></p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="hidden sm:inline">{session.user.email}</span>
            <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}><LogOut />Sortir</Button>
          </div>
        </div>
        {isAdmin && (
          <nav className="admin-wrap flex gap-8" aria-label="Seccions">
            {(["ofertes", "candidatures"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setTab(t)} className={`admin-tab ${tab === t ? "is-active" : ""}`}>
                {t === "ofertes" ? "Ofertes" : "Candidatures"}
              </button>
            ))}
          </nav>
        )}
      </header>
      <main className="admin-wrap py-10">
        {isAdmin === null ? null : !isAdmin ? (
          <p className="text-muted-foreground">Aquest compte no té accés a l'administració.</p>
        ) : tab === "ofertes" ? <AdminOfertes /> : <AdminCandidatures />}
      </main>
    </div>
  );
}

function AdminLogin() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true); setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: String(fd.get("email")).trim(), password: String(fd.get("password")) });
    setLoading(false);
    if (error) setError("Correu o contrasenya incorrectes.");
  };
  return (
    <div className="admin-shell flex min-h-screen items-center justify-center px-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-6">
        <div>
          <p className="section-kicker">Netgar</p>
          <h1 className="mt-3 text-2xl font-medium">Accés a l'administració</h1>
        </div>
        <label className="admin-field">Correu electrònic<input name="email" type="email" required autoComplete="username" className="form-field" /></label>
        <label className="admin-field">Contrasenya<input name="password" type="password" required autoComplete="current-password" className="form-field" /></label>
        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
        <Button type="submit" variant="editorial" className="w-full" disabled={loading}>{loading ? "Entrant…" : "Entrar"}</Button>
      </form>
    </div>
  );
}
