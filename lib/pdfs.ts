export type PdfDocument = {
  id: string;
  title: string;
  description: string;
  lessonSlug: string; // doit correspondre à un slug de lib/content.ts
  level: "Débutant" | "Intermédiaire" | "Avancé";
  file: string; // chemin public, ex. "/pdfs/introduction-meteorologie.pdf"
  pages?: number;
  size?: string;
  coverEmoji?: string;
};

/**
 * Bibliothèque PDF — catalogue piloté par les données.
 *
 * Pour ajouter un document :
 * 1. Déposez le fichier PDF dans le dossier `public/pdfs/` du dépôt.
 * 2. Ajoutez une entrée ci-dessous (titre, description, leçon, niveau, chemin).
 * 3. Redéployez : la page /bibliotheque l'affichera avec aperçu et téléchargement.
 *
 * Aucun PDF n'était présent dans le dépôt au moment de la mise en place :
 * le catalogue démarre donc vide, avec un état vide honnête côté interface.
 */
export const pdfDocuments: PdfDocument[] = [
  // Exemple (à décommenter après avoir déposé le fichier) :
  // {
  //   id: "intro-meteo-cours",
  //   title: "Introduction à la météorologie — cours complet",
  //   description: "Support de cours du premier module : définitions, instruments et variables de base.",
  //   lessonSlug: "introduction-meteorologie",
  //   level: "Débutant",
  //   file: "/pdfs/introduction-meteorologie.pdf",
  //   pages: 24,
  //   size: "2,1 Mo",
  //   coverEmoji: "🌍",
  // },
];
