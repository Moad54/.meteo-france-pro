import catalog from "./books-catalog.json";

export type Lang = "en" | "fr";
// Catalogue public : métadonnées uniquement, jamais le contenu des livres.
export type BookCard = (typeof catalog)[number];
export const bookTopics = catalog as BookCard[];
export const bookPages = (slug: string, lang: Lang) =>
  bookTopics.find((b) => b.slug === slug)?.pages[lang] ?? 0;

export const ui = {
  en: {
    library: "Meteorology Learning Library", search: "Search a book…", all: "All",
    read: "Read the book", download: "Download PDF", unlock: "Unlock with", pages: "pages",
    locked: "Subscribers only", chapters: "8 chapters · exercises with answers",
    heroText: "20 complete textbooks from beginner to advanced level: atmospheric physics, clouds, storms, satellites, radar, numerical models, climate and specialised meteorology. Reserved for subscribers — here is the catalogue preview.",
    noResult: "No book matches your search.", category: "Specialty", level: "Level",
  },
  fr: {
    library: "Bibliothèque scientifique de météorologie", search: "Rechercher un livre…", all: "Tous",
    read: "Lire le livre", download: "Télécharger le PDF", unlock: "Débloquer avec", pages: "pages",
    locked: "Réservé aux abonnés", chapters: "8 chapitres · exercices corrigés",
    heroText: "20 manuels complets du niveau débutant à avancé : physique de l'atmosphère, nuages, orages, satellites, radar, modèles numériques, climat et météorologies spécialisées. Réservé aux abonnés — voici l'aperçu du catalogue.",
    noResult: "Aucun livre ne correspond à votre recherche.", category: "Spécialité", level: "Niveau",
  },
} as const;
