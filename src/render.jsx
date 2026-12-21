import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { pages } from './data/pages.js';

export function renderPages() {
  return pages.map(page => ({ ...page, html: renderToString(<App page={page} />) }));
}
