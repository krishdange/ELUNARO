import { navLinks, site, whatsappLink } from '../config/site.js';
import { services } from '../data/services.js';
import Wordmark from './Wordmark.jsx';
import Icon from './Icon.jsx';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const email = site.contactEmail || site.owner.email;
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="/" aria-label="ELUNARO home"><Wordmark /></a>
            <p>Websites and software for growing businesses.</p>
          </div>
          <div className="footer__col">
            <h3><a href="/services/">What We Do</a></h3>
            <ul>{services.map((service) => <li key={service.id}><a href={`/services/${service.id}/`}>{service.title}</a></li>)}</ul>
          </div>
          <div className="footer__col">
            <h3>Company</h3>
            <ul>{navLinks.filter((link) => link.id !== 'home' && link.id !== 'services').map((link) => <li key={link.id}><a href={link.href}>{link.label}</a></li>)}
            <li><a href="/work/#industries">Industries</a></li><li><a href="/approach/#faq">FAQ</a></li></ul>
          </div>
          <div className="footer__col">
            <h3>Get in touch</h3>
            <ul><li><a href={`mailto:${email}`}>{email}</a></li><li><a href={`tel:+${site.owner.whatsapp}`}>{site.owner.phoneDisplay}</a></li><li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp <Icon name="arrow-up-right" /></a></li></ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {year} ELUNARO. All rights reserved. Photography is illustrative.</p>
          <a href="/privacy/">Privacy</a>
          <a href="#top">Back to top <Icon name="arrow-up" /></a>
        </div>
      </div>
    </footer>
  );
}
