import Icon from './Icon.jsx';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__media">
        <img src="/images/office.jpg" alt="" fetchpriority="high" width="1200" height="800" />
      </div>
      <div className="about__panel">
        <p className="section-kicker">ELUNARO</p>
        <h1 id="about-title">Who We Are</h1>
        <p className="about__lead">ELUNARO is an independent software studio. We work directly with founders, business owners and their teams to improve how they serve customers and manage daily work.</p>
        <div id="mission" className="about__purpose">
          <p><strong>Our mission</strong> is to give small and growing businesses software that fits their daily routines.</p>
          <p><strong>Our vision</strong> is a working day where people spend more time helping customers and less time moving information between screens.</p>
        </div>
        <h2 id="why">Why choose ELUNARO?</h2>
        <ul className="about__principles">
          <li><strong>Direct contact</strong><p>Talk to the people building your software. Show us a difficult task and ask questions as we work.</p></li>
          <li><strong>Control over cost</strong><p>We separate what you need now from what can wait, so you can choose a first step that fits your budget.</p></li>
          <li><strong>A clear handover</strong><p>We walk your team through the finished work and leave written instructions for everyday tasks.</p></li>
        </ul>
        <a className="editorial-link" href="/approach/">See how we work<Icon name="arrow-up-right" /></a>
      </div>
    </section>
  );
}
