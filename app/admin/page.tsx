import AdminPanel from "../../components/AdminPanel";
import LibraryAdmin from "../../components/LibraryAdmin";

export const metadata = { title: "Administration — Météo France Pro", robots: { index: false } };

export default function Admin() {
  return (
    <main>
      <section className="pageHero">
        <label>ADMINISTRATION</label>
        <h1>Gérer le <em>contenu.</em></h1>
        <p>Préparez les leçons et les documents PDF, exportez-les, puis publiez-les via le dépôt GitHub et le redéploiement Vercel.</p>
      </section>
      <section className="section">
        <AdminPanel />
        <LibraryAdmin />
      </section>
    </main>
  );
}
