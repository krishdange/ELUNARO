import { site, whatsappLink } from '../config/site.js';
import ContactForm from './ContactForm.jsx';
import Icon from './Icon.jsx';
import './Contact.css';

export default function Contact() {
  const email = site.contactEmail || site.owner.email;
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__layout">
        <div className="contact__intro">
          <p className="section-kicker">Contact and project inquiry</p>
          <h1 id="contact-title">What would you like to improve?</h1>
          <p className="contact__lede">Tell us about one task that slows you down or an idea you want to try. We’ll reply by email with questions or a suggested next step.</p>
          <div className="contact__direct">
            <h2>Contact {site.owner.name} directly</h2>
            <a href={`mailto:${email}`}><Icon name="mail" />{email}</a>
            <a href={`tel:+${site.owner.whatsapp}`}><Icon name="phone" />{site.owner.phoneDisplay}</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Message on WhatsApp<Icon name="arrow-up-right" /></a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
