import { useState } from 'react';
import Icon from './Icon.jsx';
import './Hero.css';

const slides = [
  {
    label: 'Business software',
    title: 'Software for growing businesses.',
    description: 'We build websites and software that help small teams take bookings, manage orders and cut down on paperwork.',
    image: '/images/hero-team.jpg',
    link: '#services',
    action: 'Explore our services',
  },
  {
    label: 'AI assistants',
    title: 'Find answers while the customer waits',
    description: 'We build AI assistants that search your company guides and show staff where to check an answer before they reply.',
    image: '/images/ai.jpg',
    link: '/services/ai-solutions/',
    action: 'Explore AI assistants',
  },
  {
    label: 'Daily tasks',
    title: 'Enter an order once',
    description: 'We connect your sales and accounts tools so a confirmed order can update stock and prepare an invoice for review.',
    image: '/images/city.jpg',
    link: '/services/automation/',
    action: 'Explore routine tasks',
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <img key={slide.image} className="hero__photo" src={slide.image} alt="" fetchpriority={active === 0 ? 'high' : 'auto'} />
        <div className="hero__orbit" aria-hidden="true" />
        <div className="container hero__layout">
          <div className="hero__copy" aria-live="polite">
            <div className="hero__label"><span />ELUNARO / {slide.label}</div>
            <h1 id="hero-title">{active === 0 ? <>Software for <em>growing businesses.</em></> : slide.title}</h1>
            <p>{slide.description}</p>
            <a className="hero__action" href="/contact/">Discuss your project<Icon name="arrow-up-right" /></a>
            <a className="hero__secondary" href={slide.link}>{slide.action}<Icon name="arrow-up-right" /></a>
          </div>
        </div>
      </div>
      <div className="hero__navigation">
        <div className="container hero__nav-inner">
          <div className="hero__topics" aria-label="Explore our capabilities">
            {slides.map((item, index) => (
              <button type="button" className={index === active ? 'is-current' : ''} aria-pressed={index === active} onClick={() => setActive(index)} key={item.label}>{item.label}<Icon name="arrow-right" /></button>
            ))}
          </div>
          <a href="/work/#industries" className="hero__contact">Industry solutions<Icon name="arrow-up-right" /></a>
        </div>
      </div>
    </section>
  );
}
