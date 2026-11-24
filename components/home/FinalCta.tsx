import { CONTACT } from "@/lib/site";

export default function FinalCta() {
  return (
    <section id="final" className="pad relative scroll-mt-[66px] overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute inset-[auto_-5%_-60%_25%] h-[120%] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(0,200,150,.15),transparent_70%)]" />
      <div className="wrap relative z-[1]">
        <div className="grid grid-cols-1 items-center gap-[clamp(26px,4vw,52px)] min-[861px]:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="t-h text-h2">Un appel d&apos;une heure, et vous savez à quoi vous en tenir.</h2>
            <p className="mt-[18px] max-w-[62ch] text-lead text-steel">
              On regarde votre métier, votre zone et votre capacité. Si c&apos;est jouable, je vous dis comment. Si ce n&apos;est pas jouable, je vous dis pourquoi et vous n&apos;entendrez plus parler de moi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-p" href="#questionnaire">Commencer par les 3 questions</a>
            </div>
          </div>
          <dl className="m-0 mt-[22px] grid gap-[17px] text-[15.5px]">
            <div>
              <dt className="block text-[13px] text-steel2">Téléphone</dt>
              <dd className="m-0 font-[650] tabular-nums">
                <a href={`tel:${CONTACT.phone}`} className="no-underline hover:text-resin">{CONTACT.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt className="block text-[13px] text-steel2">Email</dt>
              <dd className="m-0 font-[650]">
                <a href={`mailto:${CONTACT.email}`} className="no-underline hover:text-resin">{CONTACT.email}</a>
              </dd>
            </div>
            <div>
              <dt className="block text-[13px] text-steel2">Zone</dt>
              <dd className="m-0 font-[650]">Île-de-France · Centre-Val de Loire</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
