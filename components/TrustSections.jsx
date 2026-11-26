import { AVIS, CLIENTS } from '@/lib/avis';

const ETAPES = [
  { n: '01', titre: 'Le brief', texte: 'Vous nous parlez de votre projet, sur WhatsApp ou via le formulaire. On vous pose les bonnes questions.' },
  { n: '02', titre: 'La proposition', texte: 'Vous recevez un devis clair et gratuit : ce qui est inclus, le prix et le délai.' },
  { n: '03', titre: 'La création', texte: 'Après l’acompte, on crée. Vous suivez l’avancée et demandez vos modifications (2 allers-retours inclus).' },
  { n: '04', titre: 'La livraison', texte: 'Vous recevez tous vos fichiers, prêts à utiliser, et on reste disponibles après.' },
];

// « Comment on travaille » : les 4 étapes d'un projet
export function ProcessSection() {
  return (
    <section className="process-section" aria-labelledby="process-title">
      <div className="wrap">
        <div className="eyebrow">Notre méthode</div>
        <h2 id="process-title" className="display process-title">Comment on travaille.</h2>
        <ol className="process-grid">
          {ETAPES.map((e) => (
            <li className="process-step" key={e.n}>
              <span className="process-num irid-text-deep">{e.n}</span>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Bandeau des clients + avis (les avis ne s'affichent que s'il y en a dans lib/avis.js)
export function ClientsSection() {
  return (
    <section className="clients-section" aria-label="Nos clients">
      <div className="wrap">
        <p className="clients-label">Ils nous font confiance</p>
        <ul className="clients-row">
          {CLIENTS.map((c) => <li key={c}>{c}</li>)}
        </ul>

        {AVIS.length > 0 && (
          <div className="avis-grid">
            {AVIS.map((a) => (
              <figure className="avis-card" key={a.nom + a.texte.slice(0, 12)}>
                <blockquote>« {a.texte} »</blockquote>
                <figcaption><strong>{a.nom}</strong>{a.role && <span>{a.role}</span>}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
