import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { countries } from '../data/site';
import { asset, routePath } from '../lib/navigation';
import CountryFlag from './CountryFlag';
import { Arrow } from './Icons';
export default function Region({ language }) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);
  return (
    <div className="region-layout">
      <div className="region-map">
        <div className="map-grid" />
        <svg viewBox="0 0 700 460" role="img" aria-label={t('region.map')}>
          <path
            d="M36 46 139 24 170 80 220 78 253 127 300 110 340 170 378 163 413 223 430 257 478 283 499 340 558 333 602 353 658 327 686 371 648 400 602 392 551 414 491 379 448 350 422 305 381 276 349 238 315 203 276 183 244 208 201 176 170 168 146 128 101 117 64 89Z"
            fill="#264b55"
            stroke="#567079"
            strokeWidth="1"
          />
          <path
            d="M125 110Q240 75 300 129T378 221T462 310T595 354"
            fill="none"
            stroke="#afd9c6"
            strokeDasharray="4 7"
            strokeWidth="1.5"
          />
        </svg>
        <svg
          className="map-connections"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="map-connections-base" d="M18 24 L32 42 L43 28 L54 48 L66 67 L85 77" />
          <path className="map-connections-light" d="M18 24 L32 42 L43 28 L54 48 L66 67 L85 77" />
        </svg>
        {countries.map((country) => (
          <button
            type="button"
            className={`map-point ${selected?.code === country.code ? 'is-selected' : ''}`}
            key={country.code}
            style={{ left: `${country.x}%`, top: `${country.y}%` }}
            aria-label={t('experience.selectCountry', {
              country: t(`countries.${country.code}.name`),
            })}
            aria-pressed={selected?.code === country.code}
            onClick={() => setSelected(country)}
            onMouseEnter={() => setSelected(country)}
            onFocus={() => setSelected(country)}
          >
            <span />
            <b>{country.code}</b>
          </button>
        ))}
        <div className="map-foot">
          <span className="status-dot" />
          {t('region.count')}
          <span>01 — 06</span>
        </div>
      </div>
      <div className="country-list">
        <div className="map-selection" aria-live="polite">
          {selected ? (
            <>
              <div className="map-selection-photo">
                <img src={asset('distribution-center.jpg')} alt="" />
                <span>{t('experience.mapPhotoNote')}</span>
              </div>
              <div className="map-selection-content">
                <span className="eyebrow">{t('region.selected')}</span>
                <strong>
                  <CountryFlag code={selected.code} /> {t(`countries.${selected.code}.name`)}
                </strong>
                <span>{t(`countries.${selected.code}.city`)}</span>
                <Link to={routePath(language, selected)} className="map-selection-link">
                  {t('experience.visitCountry', { country: t(`countries.${selected.code}.name`) })}{' '}
                  <Arrow diagonal />
                </Link>
              </div>
            </>
          ) : (
            <p>{t('experience.mapHint')}</p>
          )}
        </div>
        {countries.map((country, index) => (
          <Link
            key={country.code}
            className="country-row"
            to={routePath(language, country)}
            aria-label={t('region.visit', { country: t(`countries.${country.code}.name`) })}
          >
            <span className="row-index">0{index + 1}</span>
            <span>
              {t(`countries.${country.code}.name`)}
              <small>{t(`countries.${country.code}.city`)}</small>
            </span>
            <Arrow diagonal />
          </Link>
        ))}
      </div>
    </div>
  );
}
