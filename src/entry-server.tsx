import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { LOCALES, dirOf, localePath, type Locale } from './content';
import { headTags } from './seo';

export { LOCALES, dirOf, localePath, headTags };

export function render(locale: Locale) {
  return renderToString(
    <StrictMode>
      <App initialLocale={locale} />
    </StrictMode>,
  );
}
