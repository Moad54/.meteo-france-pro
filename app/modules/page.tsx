import { currentAccess } from "../../lib/access";
import { modules, quizQuestions, evalQuestions } from "../../lib/modules";
import ModulesHub from "../../components/ModulesHub";
export const metadata = { title: "Modules France & Europe — Météo France Pro" };
export const dynamic = "force-dynamic";
export default function Modules() {
  const access = currentAccess();
  const tier = access?.tier ?? 0;
  // Titres de sections publics (sommaire avant achat) ; corps réservé aux abonnés.
  const safeModules = modules.map((m) => tier >= m.tier ? m : { ...m, sections: m.sections.map((s) => ({ ...s, body_fr: "", body_en: "" })) });
  return (
    <main>
      <section className="pageHero"><label>MODULES · FRANCE &amp; EUROPE</label>
        <h1>La météorologie de la France et de l&apos;Europe, <em>en profondeur.</em></h1>
        <p>Synoptique, phénomènes extrêmes, analyse avancée des modèles ECMWF/GFS/ICON, études de cas, atelier bulletin, quiz interactifs et évaluation finale — en français et en anglais, du débutant à l&apos;avancé.</p>
      </section>
      <section className="section">
        <ModulesHub accessTier={tier} ownedItems={access?.items ?? []} modules={safeModules}
          quiz={tier >= 1 ? quizQuestions : []}
          evaluation={tier >= 2 ? evalQuestions : []} />
      </section>
    </main>
  );
}
