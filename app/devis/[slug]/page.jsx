import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PackForm from '@/components/PackForm';
import { OFFRES, QUESTIONS, prixTexte, trouverPack } from '@/lib/offres';

// Une page de demande de devis par pack : /devis/branding-identite, /devis/web-vitrine…

export function generateStaticParams() {
  return OFFRES.flatMap((o) => o.packs.map((p) => ({ slug: p.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const trouve = trouverPack(slug);
  if (!trouve) return {};
  const { offre, pack } = trouve;
  return {
    title: `Devis ${offre.label} — Pack ${pack.nom} | Housal Studio`,
    description: `${pack.description} ${prixTexte(pack)}. Demandez votre devis en 1 minute, réponse sur WhatsApp.`,
  };
}

export default async function DevisPackPage({ params }) {
  const { slug } = await params;
  const trouve = trouverPack(slug);
  if (!trouve) notFound();
  const { offre, pack } = trouve;

  return (
    <>
      <Header active="plans" forceDark />
      <main>
        <section className="devis-page">
          <div className="wrap devis-grid">

            {/* récapitulatif du pack */}
            <aside className="devis-recap">
              <Link href="/plans" className="devis-back">← Toutes les offres</Link>
              <div className="eyebrow">{offre.label}</div>
              <h1 className="display devis-title">Pack {pack.nom}</h1>
              <div className="devis-price">
                {pack.apartir && <small>dès </small>}
                {pack.prix}
                {pack.mois && <small> / mois</small>}
              </div>
              {pack.avant && <div className="pack-before">au lieu de {pack.avant}</div>}
              <p className="devis-desc">{pack.description}</p>
              <ul className="devis-inclus">
                {pack.inclus.map((i) => <li key={i}><span className="check">✓</span>{i}</li>)}
              </ul>
              <p className="devis-note">{offre.note}</p>
              <div className="devis-steps">
                <div><b>1</b><span>Vous répondez à quelques questions</span></div>
                <div><b>2</b><span>WhatsApp s’ouvre avec votre demande prête</span></div>
                <div><b>3</b><span>Nous vous répondons avec votre devis</span></div>
              </div>
            </aside>

            {/* formulaire propre au pack */}
            <div className="devis-form-wrap">
              <h2 className="contact-col-title">Votre demande de devis</h2>
              <PackForm
                pack={{ nom: pack.nom, prix: prixTexte(pack), slug: pack.slug }}
                offre={{ label: offre.label }}
                questions={QUESTIONS[offre.id] || []}
              />
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
