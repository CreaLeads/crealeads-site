-- Formulaire de contact v4 : nom, métier, zone, email, téléphone, message.
-- Le nom est stocké dans la colonne « prenom » existante.
alter table public.site_leads add column if not exists email text;
alter table public.site_leads add column if not exists message text;
alter table public.site_leads alter column capacite drop not null;
comment on table public.site_leads is 'Demandes du site crealeads.fr (questionnaire v3, formulaire de contact v4). Écriture serveur uniquement.';
