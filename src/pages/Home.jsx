import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HeroArt from '../components/HeroArt';
import Region from '../components/Region';
import { Arrow } from '../components/Icons';
import { articles, services } from '../data/site';
import { asset, routePath } from '../lib/navigation';
const nationalLinks = [
  ['productos', 'catalog'],
  ['pedidos', 'orders'],
  ['consultas', 'inquiries'],
  ['contacto', 'contact'],
];
const journey = [
  ['origin', 'quality-care.jpg'],
  ['storage', 'distribution-center.jpg'],
  ['network', 'logistics-person.jpg'],
  ['people', 'people-team.jpg'],
];
const images = ['logistics-person.jpg', 'distribution-center.jpg', 'people-team.jpg'];
export default function Home({ language, country }) {
  const { t } = useTranslation();
  return (
    <>
      <section className={`hero ${country ? 'country-hero' : ''}`}>
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" />
            {t(
              country?.code === 'GT'
                ? 'experience.guatemalaEyebrow'
                : country
                  ? 'hero.localEyebrow'
                  : 'hero.eyebrow',
            )}
          </span>
          <h1>
            {t(country ? 'hero.localTitle' : 'hero.line1')}
            <br />
            <span>{country ? t(`countries.${country.code}.name`) : t('hero.line2')}</span>
          </h1>
          <p>
            {country
              ? country.code === 'GT'
                ? t('experience.guatemalaDescription')
                : t('hero.localDescription', { country: t(`countries.${country.code}.name`) })
              : t('experience.heroDescription')}
          </p>
          <Link
            className="button button-dark"
            to={
              country
                ? routePath(language, country, 'servicios')
                : routePath(language, null, 'presencia-regional')
            }
          >
            {t(country ? 'hero.localCta' : 'hero.cta')}
            <Arrow diagonal />
          </Link>
        </div>
        {country ? (
          <div className="country-hero-photo" data-parallax>
            <img
              src={asset(country.code === 'GT' ? 'quality-care.jpg' : 'logistics-person.jpg')}
              alt={t('editorial.galleryCaption')}
              fetchPriority="high"
            />
            <span className="photo-country">
              {country.code}
              <small>{t(`countries.${country.code}.name`)}</small>
            </span>
          </div>
        ) : (
          <HeroArt />
        )}
        <div className="hero-bottom">
          <span>
            <span className="scroll-line" />
            {t('hero.scroll')}
          </span>
          <span>{country ? t('hero.localNote') : t('hero.coordinates')}</span>
        </div>
      </section>
      {country && (
        <section
          className="national-services section-wrap"
          aria-labelledby="national-services-title"
        >
          <div className="national-services-heading" data-reveal>
            <span className="eyebrow">
              {t('experience.serviceLabel', { country: t(`countries.${country.code}.name`) })}
            </span>
            <h2 id="national-services-title">{t('experience.serviceTitle')}</h2>
            <p>{t('experience.serviceIntro')}</p>
          </div>
          <div className="national-service-grid">
            {nationalLinks.map(([page, key], index) => (
              <Link className="national-service" key={page} to={routePath(language, country, page)}>
                <span className="national-service-number">0{index + 1}</span>
                <span>
                  <strong>{t(`experience.${key}`)}</strong>
                  <small>{t(`experience.${key}Text`)}</small>
                </span>
                <Arrow diagonal />
              </Link>
            ))}
          </div>
        </section>
      )}
      <section className="intro-section section-wrap" data-reveal>
        <div>
          <span className="eyebrow">{t('home.introLabel')}</span>
          <h2>{t(country?.code === 'GT' ? 'experience.guatemalaIntro' : 'home.introTitle')}</h2>
        </div>
        <div className="intro-body">
          <p>{t(country?.code === 'GT' ? 'experience.guatemalaText' : 'home.introText')}</p>
          <Link
            className="text-link"
            to={routePath(language, country, country ? 'quienes-somos' : 'nosotros')}
          >
            {t('home.introLink')}
            <Arrow diagonal />
          </Link>
        </div>
      </section>
      <figure className="panorama" data-parallax>
        <img
          src={asset('distribution-center.jpg')}
          alt={t('editorial.galleryCaption')}
          loading="lazy"
        />
        <figcaption>
          <span>{t('hero.orbit')}</span>
          <span>{t('editorial.galleryCaption')}</span>
        </figcaption>
      </figure>
      {!country && (
        <section className="journey section-wrap" aria-labelledby="journey-title">
          <div className="journey-heading" data-reveal>
            <span className="eyebrow">{t('experience.journeyLabel')}</span>
            <h2 id="journey-title">{t('experience.journeyTitle')}</h2>
            <p>{t('experience.journeyIntro')}</p>
          </div>
          <div className="journey-steps">
            <div className="journey-line" aria-hidden="true">
              <span data-journey-line />
            </div>
            {journey.map(([step, image]) => (
              <article className="journey-step" key={step}>
                <span className="journey-node" aria-hidden="true" />
                <div className="journey-image" data-parallax>
                  <img src={asset(image)} alt={t('editorial.galleryCaption')} loading="lazy" />
                </div>
                <div className="journey-copy" data-reveal>
                  <span className="eyebrow">{t(`experience.${step}`)}</span>
                  <h3>{t(`experience.${step}Title`)}</h3>
                  <p>{t(`experience.${step}Text`)}</p>
                  <details className="journey-details">
                    <summary>
                      {t('experience.journeyMore')} <span aria-hidden="true">+</span>
                    </summary>
                    <p>{t(`experience.${step}Detail`)}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <p className="journey-reference">{t('experience.reference')}</p>
        </section>
      )}
      <section className="services-section section-wrap">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">{t('home.servicesLabel')}</span>
          <h2>{t('home.servicesTitle')}</h2>
          <p>{t('home.servicesText')}</p>
        </div>
        <div className="service-cards">
          {services.map((service, index) => (
            <Link
              className="service-card"
              key={service}
              to={routePath(language, country, 'servicios')}
              data-reveal
            >
              <div className="service-image">
                <img
                  src={asset(images[index])}
                  alt={t(`services.${service}.title`)}
                  loading="lazy"
                />
                <span>0{index + 1}</span>
              </div>
              <div className="service-card-title">
                <h3>{t(`services.${service}.title`)}</h3>
                <Arrow diagonal />
              </div>
              <p>{t(`services.${service}.text`)}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="regional-section section-wrap">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">{t('home.regionalLabel')}</span>
          <h2>{t('home.regionalTitle')}</h2>
          <p>{t('home.regionalText')}</p>
        </div>
        <Region language={language} />
      </section>
      <section className="news-section section-wrap">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">{t('home.newsLabel')}</span>
          <h2>{t('home.newsTitle')}</h2>
          <Link className="text-link" to={routePath(language, country, 'novedades')}>
            {t('nav.all')}
            <Arrow />
          </Link>
        </div>
        <div className="news-grid">
          {articles.map((article) => (
            <Link
              className="news-card"
              key={article.id}
              to={`${routePath(language, country, 'novedades')}?story=${article.id}`}
            >
              <img src={asset(article.image)} alt={t('editorial.galleryCaption')} loading="lazy" />
              <span className="eyebrow">{t(`news.${article.id}.category`)}</span>
              <h3>{t(`news.${article.id}.title`)}</h3>
              <span className="text-link">
                {t('news.read')}
                <Arrow diagonal />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="closing-section" data-reveal>
        <span className="eyebrow">PoC / {t('regional')}</span>
        <h2>{t('home.quote')}</h2>
        <Link className="button button-light" to={routePath(language, country, 'contacto')}>
          {t('home.quoteLink')}
          <Arrow diagonal />
        </Link>
      </section>
    </>
  );
}
