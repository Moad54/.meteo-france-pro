import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Météo France Pro — Formation en météorologie",
  description: "Plateforme française d'apprentissage de la météorologie : leçons, bibliothèque PDF, cartes météo et modèles numériques GFS, ECMWF et ICON.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
