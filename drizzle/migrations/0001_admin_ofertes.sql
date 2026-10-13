CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Public sign-up is disabled: every account is created manually by the owner and becomes an admin.
CREATE OR REPLACE FUNCTION public.grant_admin_on_create()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  RETURN NEW;
END $$;
CREATE TRIGGER on_auth_user_created_admin AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.grant_admin_on_create();
INSERT INTO public.user_roles (user_id, role) SELECT id, 'admin' FROM auth.users ON CONFLICT DO NOTHING;

CREATE TABLE public.ofertes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  titol_ca text NOT NULL,
  titol_es text NOT NULL,
  area_ca text NOT NULL DEFAULT '',
  area_es text NOT NULL DEFAULT '',
  ubicacio text NOT NULL,
  jornada text NOT NULL,
  descripcio_ca text NOT NULL DEFAULT '',
  descripcio_es text NOT NULL DEFAULT '',
  requisits_ca text NOT NULL DEFAULT '',
  requisits_es text NOT NULL DEFAULT '',
  data_publicacio date NOT NULL DEFAULT current_date,
  activa boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.ofertes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ofertes TO authenticated;
GRANT ALL ON public.ofertes TO service_role;
ALTER TABLE public.ofertes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads active offers" ON public.ofertes FOR SELECT TO anon, authenticated USING (activa);
CREATE POLICY "Admins read all offers" ON public.ofertes FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert offers" ON public.ofertes FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update offers" ON public.ofertes FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete offers" ON public.ofertes FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.touch_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER ofertes_touch BEFORE UPDATE ON public.ofertes FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.candidatures ADD COLUMN estat text NOT NULL DEFAULT 'Nova' CHECK (estat IN ('Nova','Revisada','Descartada'));
GRANT SELECT, UPDATE, DELETE ON public.candidatures TO authenticated;
CREATE POLICY "Admins read candidatures" ON public.candidatures FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update candidatures" ON public.candidatures FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete candidatures" ON public.candidatures FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins read CVs" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'cvs' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete CVs" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'cvs' AND public.has_role(auth.uid(), 'admin'));