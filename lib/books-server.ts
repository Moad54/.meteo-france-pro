import data from "./books-data.json";
// Contenu complet des livres : serveur uniquement, jamais envoyé aux non-abonnés.
export type BookTopic = (typeof data)[number];
export const bookBySlug = (slug: string) => (data as BookTopic[]).find((b) => b.slug === slug);
