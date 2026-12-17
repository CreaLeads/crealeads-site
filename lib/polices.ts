import { Inter, Syne } from "next/font/google";

// Syne (titres, 700–800) et Inter (texte). Polices variables, hébergées avec
// le site par next/font, affichage immédiat avec une police de repli ajustée.
export const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne", display: "swap" });
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// Avant le premier affichage : animations permises ? intro déjà vue dans la session ?
export const scriptAvantAffichage = `try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("mouvement");if(sessionStorage.getItem("cl_intro")){d.classList.add("sans-intro")}else{sessionStorage.setItem("cl_intro","1")}}catch(e){}`;
