import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <span>HOUSAL<small style={{ color: '#9A958A' }}>STUDIO</small></span>
            </div>
            <p>Create. Mark. Impact. Studio de branding, contenu et web basé à Agadir, Maroc.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Navigation</h4>
              <Link href="/">Accueil</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/plans">Offres</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className="footer-col">
              <h4>Coordonnées</h4>
              <a href="tel:+212604853266">+212 604 853 266</a>
              <a href="mailto:contact.housalagency@gmail.com">contact.housalagency@gmail.com</a>
              <p>Agadir, Maroc</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Housal Studio. Tous droits réservés.</span>
          <div className="social-row">
            <a href="https://www.instagram.com/housal.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
            <a href="https://wa.me/212604853266" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WA</a>
            <a href="mailto:contact.housalagency@gmail.com" aria-label="E-mail">@</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
