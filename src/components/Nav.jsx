import { useEffect, useRef, useState } from 'react';
import { services } from '../data/services.js';
import { navLinks } from '../config/site.js';
import Wordmark from './Wordmark.jsx';
import Icon from './Icon.jsx';
import './Nav.css';

import { guides } from '../data/guides.js';

const menus = {
  services: [
    ['/services/', 'All services'],
    ...services.map(s => ['/services/' + s.id + '/', s.title]),
    ['/work/#industries', 'Industry solutions'],
  ],
  about: [
    ['/company/', 'About ELUNARO'],
    ['/company/#mission', 'Mission and vision'],
    ['/company/#values', 'Our values'],
    ['/company/#why', 'Why choose us?'],
  ],
  insights: [
    ['/insights/', 'All insights and resources'],
    ...guides.map(g => ['/insights/' + g.slug + '/', g.title]),
  ],
  work: [
    ['/work/', 'Featured demos'],
    ['/work/#calculator', 'Weekly time calculator'],
    ['/work/#invoice', 'Invoice check'],
    ['/work/#industries', 'Industry examples'],
  ],
  process: [
    ['/approach/', 'How we work'],
    ['/approach/#options', 'Ways to work together'],
    ['/approach/#process', 'From first call to launch'],
    ['/approach/#support', 'Ongoing support'],
    ['/approach/#faq', 'Frequently asked questions'],
  ],
};

export default function Nav({ path }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const headerRef = useRef(null);
  const menuButtons = useRef({});
  const mobileButton = useRef(null);

  const close = () => {
    setMobileOpen(false);
    setOpenMenu(null);
  };

  useEffect(() => {
    function outside(event) {
      if (!headerRef.current?.contains(event.target)) {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    }
    function keyboard(event) {
      if (event.key !== 'Escape') return;
      if (openMenu) {
        setOpenMenu(null);
        menuButtons.current[openMenu]?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileButton.current?.focus();
      }
    }
    const desktop = window.matchMedia('(min-width: 1100px)');
    const onResize = () => { setMobileOpen(false); setOpenMenu(null); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', keyboard);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', keyboard);
      desktop.removeEventListener('change', onResize);
    };
  }, [mobileOpen, openMenu]);

  return (
    <header className="nav" ref={headerRef} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="nav__inner container">
        <a href="/" className="nav__brand" aria-label="ELUNARO home" onClick={close}>
          <Wordmark />
        </a>
        <button className="nav__toggle" ref={mobileButton} aria-controls="primary-menu" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onClick={() => { setMobileOpen((v) => !v); setOpenMenu(null); }}>
          <Icon name={mobileOpen ? 'close' : 'menu'} />
        </button>
        <nav className={`nav__links ${mobileOpen ? 'nav__links--open' : ''}`} id="primary-menu" aria-label="Primary navigation">
          <ul>
            {navLinks.filter((link) => link.id !== 'home' && link.id !== 'contact').map((link) => (
              <li key={link.id} className="nav__item">
                {menus[link.id] ? (
                  <>
                    <button className="nav__link nav__disclosure"
                      aria-current={path?.startsWith(link.href) ? 'location' : undefined}
                      ref={button => { menuButtons.current[link.id] = button; }}
                      aria-expanded={openMenu === link.id}
                      aria-controls={link.id + '-menu'}
                      onClick={() => setOpenMenu(openMenu === link.id ? null : link.id)}>
                      {link.label}<Icon name="chevron" />
                    </button>
                    <div className="nav__dropdown" id={link.id + '-menu'} hidden={openMenu !== link.id}>
                      {menus[link.id].map(([href, label]) => (
                        <a key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={close}>
                          {label}<Icon name="arrow-up-right" />
                        </a>
                      ))}
                    </div>
                  </>
                ) : <a className="nav__link" href={link.href} onClick={close}>{link.label}</a>}
              </li>
            ))}
            <li className="nav__mobile-contact"><a className="nav__link" href="/contact/" aria-current={path === '/contact/' ? 'page' : undefined} onClick={close}>Contact Us</a></li>
          </ul>
        </nav>
        <div className="nav__actions">
          <a href="/contact/" className="nav__contact" aria-current={path === '/contact/' ? 'page' : undefined} onClick={close}>Contact Us <Icon name="arrow-up-right" /></a>
        </div>
      </div>
    </header>
  );
}
