'use client';

// Formulaire de devis d'un pack : coordonnées + questions du pack,
// puis « Envoyer » ouvre WhatsApp avec la demande déjà rédigée.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { WHATSAPP } from '@/lib/offres';

const CONTACT = [
  { name: 'nom', label: 'Nom complet', type: 'text', required: true, autoComplete: 'name' },
  { name: 'telephone', label: 'Téléphone / WhatsApp', type: 'tel', required: true, autoComplete: 'tel', placeholder: '06 00 00 00 00' },
  { name: 'ville', label: 'Ville', type: 'text', autoComplete: 'address-level2', placeholder: 'Agadir' },
  { name: 'email', label: 'E-mail (facultatif)', type: 'email', autoComplete: 'email' },
];

const MESSAGE = { name: 'message', label: 'Autre chose à nous dire ? (facultatif)', type: 'textarea' };

function Champ({ q, value, onChange }) {
  const id = `pf-${q.name}`;
  const common = { id, name: q.name, value, onChange, required: q.required, placeholder: q.placeholder, autoComplete: q.autoComplete };
  return (
    <div className={`cf-field ${q.type === 'textarea' ? 'cf-field-wide' : ''}`}>
      <label htmlFor={id}>{q.label}{q.required ? ' *' : ''}</label>
      {q.type === 'textarea' ? (
        <textarea {...common} rows={4} maxLength={2000} />
      ) : q.type === 'select' ? (
        <select {...common}>
          <option value="">Choisir…</option>
          {q.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input {...common} type={q.type} maxLength={q.type === 'email' ? 160 : 200} />
      )}
    </div>
  );
}

export default function PackForm({ pack, offre, questions }) {
  const champs = useMemo(() => [...questions, MESSAGE], [questions]);
  const vide = useMemo(() => Object.fromEntries([...CONTACT, ...champs].map((q) => [q.name, ''])), [champs]);
  const [data, setData] = useState({ ...vide, website: '' });
  const [erreur, setErreur] = useState('');
  const [lienWa, setLienWa] = useState('');

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const texte = () => {
    const ligne = (q) => (data[q.name]?.trim() ? `${q.label.replace(/ \(facultatif\)| \?$/g, '')} : ${data[q.name].trim()}` : null);
    return [
      'Bonjour Housal Studio 👋',
      `Je souhaite un devis pour le *pack ${pack.nom}* (${offre.label}) — ${pack.prix}.`,
      '',
      '*Mes coordonnées*',
      ...CONTACT.map(ligne).filter(Boolean),
      '',
      '*Mon projet*',
      ...questions.map(ligne).filter(Boolean),
      data.message.trim() ? `\n${data.message.trim()}` : null,
    ].filter((l) => l !== null).join('\n');
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setErreur('');
    const manquant = [...CONTACT, ...champs].find((q) => q.required && !data[q.name]?.trim());
    if (manquant) {
      setErreur(`Merci de remplir : ${manquant.label.toLowerCase()}.`);
      document.getElementById(`pf-${manquant.name}`)?.focus();
      return;
    }
    if (data.telephone.replace(/\D/g, '').length < 8) {
      setErreur('Ce numéro de téléphone semble incomplet.');
      document.getElementById('pf-telephone')?.focus();
      return;
    }

    const message = texte();
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // ouvrir WhatsApp pendant le clic (sinon le navigateur peut bloquer la fenêtre)
    const w = window.open(url, '_blank');
    if (w) w.opener = null;
    else window.location.href = url;

    // garder une trace de la demande (sans bloquer le visiteur)
    fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.nom,
        email: data.email,
        phone: data.telephone,
        service: `Devis — ${offre.label} : pack ${pack.nom} (${pack.prix})`,
        message,
        website: data.website,
        canal: 'whatsapp',
      }),
    }).catch(() => {});

    setLienWa(url);
  };

  if (lienWa) {
    return (
      <div className="pf-done" role="status">
        <div className="pf-done-icon" aria-hidden="true">✓</div>
        <h3>Votre demande est prête sur WhatsApp</h3>
        <p>Il ne vous reste qu’à appuyer sur <b>Envoyer</b> dans WhatsApp. Nous vous répondons avec votre devis, en général dans la journée.</p>
        <div className="pf-done-actions">
          <a className="btn contact-submit-wa" href={lienWa} target="_blank" rel="noopener noreferrer">WhatsApp ne s’est pas ouvert ? Cliquez ici</a>
          <Link className="btn outline" href="/plans">Voir les autres offres</Link>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form-minimal pack-form" onSubmit={onSubmit} noValidate>
      {erreur && <div className="contact-alert contact-alert-err" role="alert">{erreur}</div>}

      <fieldset>
        <legend>Vos coordonnées</legend>
        <div className="pf-grid">
          {CONTACT.map((q) => <Champ key={q.name} q={q} value={data[q.name]} onChange={onChange} />)}
        </div>
      </fieldset>

      <fieldset>
        <legend>Votre projet</legend>
        <div className="pf-grid">
          {champs.map((q) => <Champ key={q.name} q={q} value={data[q.name]} onChange={onChange} />)}
        </div>
      </fieldset>

      {/* champ piège anti-robots, invisible pour les humains */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="pf-website">Site web</label>
        <input id="pf-website" type="text" name="website" value={data.website} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="btn btn-lg contact-submit contact-submit-wa pf-submit">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" /></svg>
        Envoyer ma demande sur WhatsApp
      </button>
      <p className="contact-privacy">Vos informations servent uniquement à préparer votre devis.</p>
    </form>
  );
}
