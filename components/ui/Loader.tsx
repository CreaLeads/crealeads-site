// Loader de marque : le wordmark, et son point final qui pulse. 0,8 s, une
// fois par session. Retiré en CSS pur (voir globals.css) : il disparaît même
// sans JavaScript, et ne s'affiche pas si le visiteur a demandé moins de
// mouvement. Le point est redessiné à sa place exacte dans le wordmark
// (cercle cx 8136, cy 578, r 112 dans une viewBox de 8331 × 760).
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="relative aspect-[8331/760] w-[307px] max-w-[70vw]">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marque */}
        <img src="/brand/wordmark_sans_point.svg" alt="" width={307} height={28} className="h-full w-full" />
        <span className="absolute left-[96.66%] top-[65.25%] h-[29.5%] w-[2.69%] animate-pulse-point rounded-full bg-signature" />
      </div>
    </div>
  );
}
