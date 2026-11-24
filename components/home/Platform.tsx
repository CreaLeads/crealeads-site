import type { ReactNode } from "react";

// Fragments d'interface : de vrais morceaux de la plateforme, pas des icônes
const Row = ({ children }: { children: ReactNode }) => (
  <div className="mb-[7px] flex items-center gap-[10px] rounded-[4px] border border-[rgba(50,72,74,.5)] bg-black/[.22] px-[11px] py-[10px] last:mb-0">
    {children}
  </div>
);
const Pill = ({ children, neutral = false }: { children: ReactNode; neutral?: boolean }) => (
  <span className={`rounded-full px-2 py-[3px] text-[11.5px] font-bold ${neutral ? "bg-[rgba(141,160,159,.14)] text-steel" : "bg-[rgba(0,200,150,.13)] text-resin"}`}>
    {children}
  </span>
);
const Meta = ({ children }: { children: ReactNode }) => (
  <span className="ml-auto text-[12.5px] tabular-nums text-steel2">{children}</span>
);
const Panel = ({ children }: { children: ReactNode }) => (
  <div className="min-w-0 rounded-[6px] border border-line bg-ink2 p-4 text-[13.5px]">{children}</div>
);

function Cap({ n, title, text, rev = false, visual }: { n: string; title: string; text: string; rev?: boolean; visual: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-center gap-6 border-b border-line py-[clamp(34px,4.6vw,54px)] last:border-b-0 min-[861px]:grid-cols-2 min-[861px]:gap-[clamp(26px,4vw,56px)]">
      <div>
        <p className="mb-3 text-[12.5px] tabular-nums text-steel2 [font-stretch:88%]">{n}</p>
        <h3 className="t-h text-h3">{title}</h3>
        <p className="mt-3 max-w-[48ch] text-steel">{text}</p>
      </div>
      <div className={rev ? "min-[861px]:-order-1" : ""}>{visual}</div>
    </div>
  );
}

const Bubble = ({ me = false, children }: { me?: boolean; children: ReactNode }) => (
  <div
    className={`max-w-[86%] rounded-[5px] px-[13px] py-[11px] text-sm leading-[1.45] ${
      me ? "justify-self-end rounded-br-[1px] border border-line2 bg-ink3" : "rounded-bl-[1px] border border-[rgba(0,200,150,.26)] bg-[rgba(0,200,150,.08)]"
    }`}
  >
    {children}
  </div>
);

const Line = ({ label, value, total = false }: { label: string; value: string; total?: boolean }) => (
  <div className={`flex gap-[10px] ${total ? "pt-[2px] font-[750]" : "border-b border-[rgba(50,72,74,.45)] pb-2"}`}>
    <span>{label}</span>
    <span className={`ml-auto ${total ? "text-resin" : "text-chalk"}`}>{value}</span>
  </div>
);

export default function Platform() {
  return (
    <section id="plateforme" className="pad relative scroll-mt-[66px] !pt-0">
      <div className="wrap">
        <hr className="m-0 mb-[clamp(44px,6vw,72px)] h-px border-0 bg-line" />
        <p className="kicker text-resin">Ce qu&apos;il y a dans la plateforme</p>
        <h2 className="t-h text-h2">Quatre choses, utilisées tous les jours.</h2>

        <Cap
          n="Campagnes"
          title="Des campagnes Meta montées sur votre zone, votre métier, votre capacité."
          text="Comptes publicitaires, visuels, audiences, formulaire : tout est monté au démarrage. Le budget publicitaire reste chez vous, sur votre compte, à votre nom — vous voyez ce qui part et vous coupez quand vous voulez."
          visual={
            <Panel>
              <Row><Pill>Active</Pill><span>Sol de garage · 78 / 91 / 92</span><Meta>24 €/j</Meta></Row>
              <Row><Pill>Active</Pill><span>Entrepôt &amp; local pro · IDF</span><Meta>18 €/j</Meta></Row>
              <Row><Pill neutral>En test</Pill><span>Béton ciré intérieur · 45</span><Meta>9 €/j</Meta></Row>
            </Panel>
          }
        />

        <Cap
          rev
          n="Pipeline"
          title="La clarté du tableur, avec ce qu'un tableur ne sait pas faire."
          text="Les demandes arrivent triées par date, la surface et le projet se lisent sans ouvrir la fiche, et chaque contact porte ses notes et son rappel. Rien ne se noie : ce qui attend depuis trois jours se voit."
          visual={
            <Panel>
              <Row><span>Thierry · 500 m² · entrepôt</span><Meta>rappel demain 9 h</Meta></Row>
              <Row><span>Karim · 140 m² · garage</span><Meta>devis envoyé</Meta></Row>
              <Row><span>Nadia · 40 m² · intérieur</span><Meta>à rappeler</Meta></Row>
              <Row><span>Pascal · 260 m² · usine</span><Meta>visite le 28</Meta></Row>
            </Panel>
          }
        />

        <Cap
          n="Assistant devis"
          title="Vous dictez le chantier, il sort le devis à vos prix."
          text="Votre catalogue de prestations est dans la plateforme : préparation, primaire, résine, finitions, vos tarifs. L'assistant décompose le chantier, applique vos prix et vous rend un devis à relire. Vous gardez la main sur chaque ligne."
          visual={
            <Panel>
              <div className="grid gap-[9px]">
                <Bubble me>50 m² de garage à Trappes, dalle brute, époxy uni gris</Bubble>
                <Bubble>Préparation mécanique du support, primaire d&apos;accroche, époxy uni RAL 7035 en deux passes. Finition antidérapante&nbsp;?</Bubble>
                <Bubble me>non, uni suffit</Bubble>
              </div>
              <div className="mt-[14px] grid gap-2 tabular-nums">
                <Line label="Préparation du support" value="1 340 €" />
                <Line label="Primaire d'accroche" value="385 €" />
                <Line label="Résine époxy, 2 passes" value="2 870 €" />
                <Line label="Total HT" value="4 595 €" total />
              </div>
            </Panel>
          }
        />

        <Cap
          rev
          n="Relances"
          title="Un devis envoyé, c'est un devis à relancer."
          text="Chaque devis part avec sa cadence : à quatre jours on vérifie qu'il est bien arrivé, puis on relance selon ce que le client vous a dit. Un projet prévu au printemps n'est pas relancé comme un chantier urgent — vous l'indiquez une fois, la plateforme s'en souvient."
          visual={
            <Panel>
              <Row><Pill neutral>J+4</Pill><span>Karim · bien reçu&nbsp;?</span><Meta>envoyée</Meta></Row>
              <Row><Pill>J+11</Pill><span>Sylvie · des questions&nbsp;?</span><Meta>demain</Meta></Row>
              <Row><Pill neutral>Mars</Pill><span>Pascal · projet au printemps</span><Meta>en pause</Meta></Row>
            </Panel>
          }
        />
      </div>
    </section>
  );
}
