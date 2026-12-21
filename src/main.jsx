import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import App from './App.jsx';
import { findPage } from './data/pages.js';
import { services } from './data/services.js';

const legacy = {
  contact: '/contact/', work: '/work/', industries: '/work/#industries',
  about: '/company/', mission: '/company/#mission', why: '/company/#why',
  faq: '/approach/#faq', process: '/approach/#process',
  ...Object.fromEntries(services.map(s => ['service-' + s.id, '/services/' + s.id + '/'])),
};
function followLegacyLink() {
  const key = location.hash.slice(1);
  if (location.pathname === '/' && Object.hasOwn(legacy, key)) location.replace(legacy[key]);
}
followLegacyLink();
window.addEventListener('hashchange', followLegacyLink);

const page = findPage(location.pathname);
document.title = (page?.title || 'Page not found') + ' | ELUNARO';
const root = document.getElementById('root');
const app = <StrictMode><App page={page} /></StrictMode>;
if (root.hasChildNodes() && root.dataset.path === page?.path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
