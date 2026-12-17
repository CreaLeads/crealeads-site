import { notFound } from "next/navigation";

// Toute adresse inconnue dans une langue répond par la page 404 de cette langue
export default function Inconnue() {
  notFound();
}
