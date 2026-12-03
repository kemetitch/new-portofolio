import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import type { Locale } from './content';
import { LocaleProvider } from './i18n';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Details } from './components/Details';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Work } from './components/Work';

export function App({ initialLocale }: { initialLocale: Locale }) {
  return (
    <LocaleProvider initial={initialLocale}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">
            <Hero />
            <About />
            <Work />
            <Experience />
            <Skills />
            <Details />
          </main>
          <Contact />
        </MotionConfig>
      </LazyMotion>
    </LocaleProvider>
  );
}
