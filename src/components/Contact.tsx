import { PROFILE } from '../content';
import { useLocale } from '../i18n';
import { DotWave } from './DotWave';
import { Reveal } from './Reveal';
import { ExternalIcon } from './icons';

export function Contact() {
  const { t } = useLocale();
  const { contact } = t;

  return (
    <footer className="contact on-dark" id="contact" aria-labelledby="contact-title">
      <DotWave tone="dark" />
      <div className="contact__in">
        <Reveal id="contact-title" className="contact__title">
          {contact.heading}
        </Reveal>
        <p className="contact__body">{contact.body}</p>

        <a className="contact__email" href={`mailto:${PROFILE.email}`}>
          <span className="sr-only">{contact.emailLabel}: </span>
          <span dir="ltr">{PROFILE.email}</span>
        </a>

        <ul className="contact__links">
          <li>
            <a href={PROFILE.linkedin} target="_blank" rel="me noopener noreferrer">
              {contact.linkedin}
              <ExternalIcon />
            </a>
          </li>
          <li>
            <a href={PROFILE.github} target="_blank" rel="me noopener noreferrer">
              {contact.github}
              <ExternalIcon />
            </a>
          </li>
          <li>
            <a href={PROFILE.cv} download>
              {contact.cv}
            </a>
          </li>
        </ul>
      </div>

      <div className="contact__foot">
        <p>
          © 2026 <span>{t.name.full}</span>
        </p>
        <p>{contact.footer}</p>
      </div>
    </footer>
  );
}
