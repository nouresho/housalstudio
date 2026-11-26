// Packs Housal Studio 2026 — prix en DH.
// Utilisés par la page Offres (/plans) et par le formulaire de chaque pack (/devis/[slug]).
// (mêmes packs que la grille PDF et l'outil de devis)

export const WHATSAPP = '212604853266';

const RAW = [
  {
    id: 'contenu', label: 'Création de contenu', note: 'Prix mensuel · sans engagement', icone: 'contenu',
    packs: [
      { nom: 'Starter', prix: '990 DH', mois: true, description: 'Être présent sur les réseaux, sans y passer vos soirées.', inclus: ['8 visuels (posts ou carrousels)', 'Légendes rédigées', 'Calendrier de publication', '1 réseau social'] },
      { nom: 'Pro', prix: '1 990 DH', mois: true, tag: 'Le plus choisi', description: 'Du contenu régulier qui attire de nouveaux clients.', inclus: ['12 posts + 4 reels montés', '8 stories', 'Légendes + hashtags', '2 réseaux sociaux', 'Mini rapport mensuel'] },
      { nom: 'Premium', prix: '3 490 DH', mois: true, description: "On s'occupe de tout, du tournage à la publication.", inclus: ['16 posts + 8 reels', 'Tournage sur place (½ journée / mois)', 'Community management', 'Rapport + point mensuel'] },
    ],
  },
  {
    id: 'branding', label: 'Branding', note: 'Identité de marque', icone: 'branding',
    packs: [
      { nom: 'Logo Express', prix: '790 DH', description: 'Un logo pro pour démarrer vite.', inclus: ['Logo + 2 variantes', 'Palette de couleurs', 'Fichiers PNG, SVG et PDF', '2 propositions au choix', 'Livré en 5 jours'] },
      { nom: 'Identité', prix: '1 790 DH', tag: 'Meilleur rapport qualité-prix', description: 'Une image cohérente sur tous vos supports.', inclus: ['Logo + déclinaisons', 'Palette & typographies', 'Carte de visite', 'Mini charte graphique', '3 templates Instagram'] },
      { nom: 'Marque complète', prix: '3 490 DH', description: 'Une marque forte, prête à grandir.', inclus: ['Tout le pack Identité', 'Moodboard & positionnement', 'Charte graphique complète', '6 templates réseaux sociaux', '1 support print (flyer ou menu)'] },
    ],
  },
  {
    id: 'web', label: 'Sites web', note: 'Domaine + hébergement 1 an inclus', icone: 'web',
    packs: [
      { nom: 'Landing', prix: '1 990 DH', description: 'Une page qui présente votre activité et fait appeler.', inclus: ['Page unique responsive', 'Bouton WhatsApp & appel', 'Google Maps & réseaux sociaux', 'Mise en ligne en 5 à 7 jours'] },
      { nom: 'Vitrine', prix: '3 990 DH', tag: 'Recommandé', description: "Le site complet d'une entreprise sérieuse.", inclus: ["Jusqu'à 5 pages", 'Formulaire de contact', 'SEO de base + fiche Google Business', 'Statistiques de visites', 'Formation à la mise à jour'] },
      { nom: 'E-commerce', prix: '6 990 DH', description: 'Vendre en ligne au Maroc, simplement.', inclus: ["Boutique jusqu'à 30 produits", 'Paiement à la livraison (+ en ligne en option)', 'Commandes reçues sur WhatsApp', 'Gestion des stocks'] },
    ],
  },
  {
    id: 'combos', label: 'Offres de lancement', note: 'Plusieurs services, un seul prix', icone: 'combo',
    packs: [
      { nom: 'Démarrage', prix: '2 490 DH', avant: '2 780 DH', description: 'Logo Express + site Landing.', inclus: ['Logo + palette', 'Page web responsive', 'Domaine + hébergement 1 an', 'Prêt en 10 jours'] },
      { nom: 'Lancement', prix: '4 990 DH', avant: '5 780 DH', tag: '− 790 DH', description: 'Identité + site Vitrine.', inclus: ['Pack Identité complet', 'Site Vitrine 5 pages', 'Fiche Google Business', 'Prêt en 3 semaines'] },
      { nom: 'Visibilité', prix: '6 990 DH', avant: '7 770 DH', description: 'Identité + Vitrine + 1er mois de contenu Pro.', inclus: ['Pack Identité complet', 'Site Vitrine 5 pages', '1 mois de contenu Pro', 'Lancement en 1 mois'] },
    ],
  },
  {
    id: 'apps', label: 'Applications mobiles', note: 'iOS & Android · sur devis', icone: 'app',
    packs: [
      { nom: 'App simple', prix: '15 000 DH', apartir: true, description: 'Une première version pour tester votre idée.', inclus: ["Jusqu'à 8 écrans", 'Comptes utilisateurs', 'Notifications', 'Publication sur les stores'] },
      { nom: 'App complète', prix: '30 000 DH', apartir: true, description: 'Une app connectée à votre activité.', inclus: ['20+ écrans, espaces par profil', 'Réservations ou commandes', "Interface d'administration", 'Plusieurs langues'] },
      { nom: 'Maintenance', prix: '900 DH', mois: true, description: 'Votre app reste à jour.', inclus: ['Corrections & mises à jour', 'Compatibilité nouvelles versions', 'Petites évolutions (2 h / mois)'] },
    ],
  },
];

/* Questions propres à chaque activité (en plus des coordonnées).
   type : text | textarea | select ; required : champ obligatoire */
const DELAI = { name: 'delai', label: 'Quand voulez-vous commencer ?', type: 'select', options: ['Dès que possible', 'Dans le mois', 'Le mois prochain', 'Je me renseigne'] };

export const QUESTIONS = {
  contenu: [
    { name: 'marque', label: 'Nom de votre marque / entreprise', type: 'text', required: true },
    { name: 'secteur', label: "Secteur d'activité", type: 'text', required: true, placeholder: 'Ex : restaurant, salon de beauté, immobilier…' },
    { name: 'reseaux', label: 'Lien Instagram / Facebook / TikTok', type: 'text', placeholder: 'instagram.com/…' },
    { name: 'objectif', label: 'Votre objectif principal', type: 'select', options: ['Plus de clients', 'Plus de visibilité', 'Lancer un produit ou un lieu', 'Une image plus professionnelle'] },
    { name: 'medias', label: 'Avez-vous déjà des photos / vidéos ?', type: 'select', options: ['Oui, beaucoup', 'Un peu', 'Non, il faut tout créer'] },
    DELAI,
  ],
  branding: [
    { name: 'marque', label: 'Nom de votre marque', type: 'text', required: true },
    { name: 'secteur', label: "Secteur d'activité", type: 'text', required: true, placeholder: 'Ex : café, cosmétiques, boutique de vêtements…' },
    { name: 'logo', label: 'Avez-vous déjà un logo ?', type: 'select', options: ['Non, c’est une création', 'Oui, à moderniser', 'Oui, à refaire complètement'] },
    { name: 'style', label: 'Le style que vous aimez', type: 'text', placeholder: 'Ex : moderne, luxe, naturel, fun…' },
    { name: 'couleurs', label: 'Couleurs souhaitées (ou à éviter)', type: 'text' },
    DELAI,
  ],
  web: [
    { name: 'marque', label: 'Nom de votre entreprise', type: 'text', required: true },
    { name: 'secteur', label: "Secteur d'activité", type: 'text', required: true },
    { name: 'site', label: 'Avez-vous déjà un site ?', type: 'select', options: ['Non', 'Oui, à refaire', 'Oui, à améliorer'] },
    { name: 'pages', label: 'Pages ou produits prévus', type: 'text', placeholder: 'Ex : accueil, services, galerie, contact / 20 produits' },
    { name: 'contenus', label: 'Avez-vous un logo et des photos ?', type: 'select', options: ['Oui, les deux', 'Seulement le logo', 'Seulement des photos', 'Non, rien pour l’instant'] },
    { name: 'exemple', label: "Un site que vous aimez (pour l'inspiration)", type: 'text', placeholder: 'Lien' },
    DELAI,
  ],
  combos: [
    { name: 'marque', label: 'Nom de votre marque / entreprise', type: 'text', required: true },
    { name: 'secteur', label: "Secteur d'activité", type: 'text', required: true },
    { name: 'logo', label: 'Avez-vous déjà un logo ?', type: 'select', options: ['Non', 'Oui, à moderniser', 'Oui, à garder'] },
    { name: 'reseaux', label: 'Lien Instagram ou site actuel', type: 'text' },
    { name: 'style', label: 'Le style que vous aimez', type: 'text', placeholder: 'Ex : moderne, luxe, naturel, fun…' },
    DELAI,
  ],
  apps: [
    { name: 'marque', label: 'Nom du projet / de l’entreprise', type: 'text', required: true },
    { name: 'idee', label: 'Votre idée en quelques lignes', type: 'textarea', required: true, placeholder: 'À quoi sert l’application, pour qui, les fonctions importantes…' },
    { name: 'plateformes', label: 'Plateformes', type: 'select', options: ['Android et iPhone', 'Android seulement', 'iPhone seulement', 'Je ne sais pas encore'] },
    { name: 'existant', label: 'Avez-vous déjà un site ou un back-office ?', type: 'select', options: ['Non', 'Oui, un site web', 'Oui, un site et une base de données'] },
    { name: 'budget', label: 'Budget prévu', type: 'select', options: ['15 000 – 30 000 DH', '30 000 – 60 000 DH', 'Plus de 60 000 DH', 'À définir ensemble'] },
    DELAI,
  ],
};

export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// chaque pack reçoit son adresse : /devis/<categorie>-<nom>
export const OFFRES = RAW.map((o) => ({
  ...o,
  packs: o.packs.map((p) => ({ ...p, slug: `${o.id}-${slugify(p.nom)}` })),
}));

export const prixTexte = (p) => `${p.apartir ? 'dès ' : ''}${p.prix}${p.mois ? ' / mois' : ''}`;

export function trouverPack(slug) {
  for (const offre of OFFRES) {
    const pack = offre.packs.find((p) => p.slug === slug);
    if (pack) return { offre, pack };
  }
  return null;
}
