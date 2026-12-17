import { fr, type Messages } from "@/messages/fr";
import { en } from "@/messages/en";
import type { Locale } from "@/lib/i18n";

const DICTIONNAIRES: Record<Locale, Messages> = { fr, en };

export const messages = (locale: Locale): Messages => DICTIONNAIRES[locale];
