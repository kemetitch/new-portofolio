import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/readex-pro/wght.css';
import './styles.css';
import { App } from './App';
import { dirOf, localeFromPath } from './content';

const locale = localeFromPath(window.location.pathname);
document.documentElement.lang = locale;
document.documentElement.dir = dirOf(locale);

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialLocale={locale} />
  </StrictMode>
);

// Production pages are prerendered, so hydrate them. The dev server ships an empty root.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
