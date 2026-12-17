import type { Config } from "tailwindcss";

// Design system CreaLeads (identité de décembre 2026)
// Thème clair. Le turquoise ne porte jamais de texte sur fond clair
// (contraste 1,9) : il sert aux fonds de bouton, halos et accents graphiques.
// Contrastes AA vérifiés pour chaque couple texte/fond listé ci-dessous.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./messages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Marque
        signature: { DEFAULT: "#12D1C0", to: "#15C4DE" }, // turquoise, dégradé 12D1C0 → 15C4DE
        encre: "#06212A", // texte principal (16,7:1 sur blanc)
        profond: "#05313A", // sections sombres, pied de page (blanc dessus : 13,9:1)
        brume: "#F6FAFB", // fond clair alterné
        // Rôles
        sarcelle: "#08766E", // texte d'accent sur fond clair (5,5:1)
        gris: "#4B636B", // texte secondaire (6,4:1 sur blanc, 6,1:1 sur brume)
        filet: "#E2ECEE", // bordures
        "filet-fort": "#C9DADD",
        "sur-sombre": "#A9C3C8", // texte secondaire sur profond (7,5:1)
      },
      fontFamily: {
        titre: ["var(--font-syne)", "Arial", "sans-serif"],
        sans: ["var(--font-inter)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      fontSize: {
        // Échelle typographique, mobile d'abord
        "titre-xl": ["clamp(2.15rem, 5vw, 4rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "titre-l": ["clamp(1.85rem, 3.6vw, 2.9rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "titre-m": ["clamp(1.4rem, 2.5vw, 2rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        "titre-s": ["clamp(1.15rem, 1.6vw, 1.35rem)", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        intro: ["clamp(1.05rem, 1.5vw, 1.25rem)", { lineHeight: "1.55" }],
      },
      borderRadius: {
        carte: "20px",
        pilule: "999px",
      },
      boxShadow: {
        carte: "0 1px 2px rgba(6,33,42,0.04), 0 8px 24px -12px rgba(6,33,42,0.10)",
        flottante: "0 24px 60px -24px rgba(6,33,42,0.25)",
        halo: "0 18px 50px -18px rgba(18,209,192,0.55)",
      },
      backgroundImage: {
        signature: "linear-gradient(135deg, #12D1C0 0%, #15C4DE 100%)",
      },
      keyframes: {
        derive: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(3%, -4%, 0) scale(1.08)" },
        },
        pulse_point: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.6)", opacity: "0.55" },
        },
      },
      animation: {
        derive: "derive 14s ease-in-out infinite",
        "pulse-point": "pulse_point 0.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
