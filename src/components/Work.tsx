import * as m from 'motion/react-m';
import { useLocale } from '../i18n';
import { GridBg } from './Backgrounds';
import { EASE_OUT, Reveal } from './Reveal';
import { ExternalIcon } from './icons';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.7, ease: EASE_OUT, delay },
});

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Work() {
  const { t } = useLocale();
  const { work } = t;

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <GridBg />
      <Reveal id="work-title" className="section__title">
        {work.heading}
      </Reveal>

      <h3 className="group-title">{work.govHeading}</h3>
      <ul className="projects">
        {work.gov.map((project) => (
          <m.li key={project.name} className="proj anim" {...rise()}>
            <div className="proj__head">
              <h4 className="proj__name">{project.name}</h4>
              <p className="proj__kind">{project.kind}</p>
            </div>
            <div className="proj__body">
              <p>{project.body}</p>
              <Stack items={project.stack} />
            </div>
          </m.li>
        ))}
      </ul>

      <h3 className="group-title">{work.corpHeading}</h3>

      <m.article className="panel sites anim" {...rise()}>
        <div className="panel__text">
          <h4 className="panel__title">{work.sites.title}</h4>
          <p>{work.sites.body}</p>
          <Stack items={work.sites.stack} />
        </div>
        <ul className="sites__links">
          {work.sites.links.map((site) => (
            <li key={site.url}>
              <a className="site" href={site.url} target="_blank" rel="noopener noreferrer">
                <span className="site__top">
                  <span className="site__name" dir="ltr">
                    {site.name}
                  </span>
                  <ExternalIcon />
                </span>
                <span className="site__domain">
                  <span className="sr-only">{work.sites.visit} </span>
                  <span dir="ltr">{site.domain}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </m.article>

      <m.article className="panel products anim" {...rise(0.05)}>
        <div className="panel__text">
          <h4 className="panel__title">{work.products.title}</h4>
          <p>{work.products.body}</p>
          <Stack items={work.products.stack} />
        </div>
        <ul className="products__items">
          {work.products.items.map((item) => (
            <li key={item.name} className="product">
              <span className="product__name" dir="ltr">
                {item.name}
              </span>
              <span className="product__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </m.article>
    </section>
  );
}
