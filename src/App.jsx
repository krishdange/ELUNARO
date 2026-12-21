import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import { Page } from './components/Pages.jsx';
import { inquiryLink } from './data/pages.js';
import './styles/editorial.css';

export default function App({ page }) {
  const topic = page?.service?.id || page?.guide?.service;
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav path={page?.path} />
      <main id="main" tabIndex={-1}>
        <Page page={page} />
        {page && !['/contact/', '/privacy/'].includes(page.path) &&
          <section className="consult">
            <div className="container">
              <h2>What would you like to change?</h2>
              <a className="btn btn--primary" href={topic ? inquiryLink(topic) : '/contact/'}>Request a consultation ↗</a>
            </div>
          </section>}
      </main>
      <Footer />
    </div>
  );
}
