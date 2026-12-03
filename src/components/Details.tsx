import { useLocale } from '../i18n';

export function Details() {
  const { t } = useLocale();
  const { education, certs, languages } = t.details;

  return (
    <section className="section details" aria-label={education.heading}>
      <div className="details__col">
        <h2 className="details__title">{education.heading}</h2>
        <p className="details__strong">{education.degree}</p>
        <p>{education.school}</p>
        <p className="details__muted">
          {education.years}
          <br />
          {education.grade}
        </p>
      </div>

      <div className="details__col">
        <h2 className="details__title">{certs.heading}</h2>
        <ul className="details__list">
          {certs.items.map((item) => (
            <li key={item.name}>
              <span className="details__strong">{item.name}</span>
              <span className="details__muted">{item.issuer}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="details__col">
        <h2 className="details__title">{languages.heading}</h2>
        <ul className="details__list">
          {languages.items.map((item) => (
            <li key={item.name}>
              <span className="details__strong">{item.name}</span>
              <span className="details__muted">{item.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
