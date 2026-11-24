-- Demandes issues du questionnaire de l'accueil (crealeads.fr).
-- Insertion uniquement côté serveur (route /api/lead, clé service_role) :
-- RLS activée et aucune politique, donc ni anon ni authenticated n'y ont accès.
create table if not exists public.site_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  prenom text not null,
  societe text,
  telephone text not null,
  metier text not null,
  zone text not null,
  capacite text not null,
  source text default 'site',
  user_agent text,
  referer text
);

alter table public.site_leads enable row level security;

revoke all on table public.site_leads from anon, authenticated;

create index if not exists site_leads_created_at_idx on public.site_leads (created_at desc);

comment on table public.site_leads is 'Questionnaire de l''accueil du site : réponses (métier, zone, capacité) et coordonnées. Écriture serveur uniquement.';
