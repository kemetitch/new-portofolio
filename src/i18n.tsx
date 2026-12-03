import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { CONTENT, dirOf, localeFromPath, localePath, type Content, type Locale } from './content';

interface LocaleValue {
  locale: Locale;
  other: Locale;
  dir: 'ltr' | 'rtl';
  t: Content;
  /** Switch language in place. The page mirrors through a view transition. */
  switchTo: (next: Locale) => void;
  /** Props for a real link to the other language that upgrades to an in-place switch. */
  linkProps: (target: Locale) => {
    href: string;
    hrefLang: Locale;
    lang: Locale;
    onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
  };
}

const LocaleContext = createContext<LocaleValue | null>(null);

function syncDocument(locale: Locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = dirOf(locale);
  document.title = CONTENT[locale].meta.title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', CONTENT[locale].meta.description);
}

export function LocaleProvider({ initial, children }: { initial: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initial);

  const apply = useCallback((next: Locale, animate: boolean) => {
    const commit = () => {
      // The document direction has to flip in the same frame as the content,
      // otherwise the transition captures a half-mirrored page.
      syncDocument(next);
      flushSync(() => setLocale(next));
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !reduced && typeof document.startViewTransition === 'function') {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }, []);

  const switchTo = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      window.history.pushState(null, '', localePath(next) + window.location.hash);
      apply(next, true);
    },
    [apply, locale],
  );

  useEffect(() => {
    const onPop = () => apply(localeFromPath(window.location.pathname), false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [apply]);

  const value = useMemo<LocaleValue>(
    () => ({
      locale,
      other: locale === 'en' ? 'ar' : 'en',
      dir: dirOf(locale),
      t: CONTENT[locale],
      switchTo,
      linkProps: (target) => ({
        href: localePath(target),
        hrefLang: target,
        lang: target,
        onClick: (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          switchTo(target);
        },
      }),
    }),
    [locale, switchTo],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside LocaleProvider');
  return value;
}
