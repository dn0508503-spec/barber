import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { useSettings, formatPrice } from '../context/SettingsContext';

const CATEGORY_KEYS = ['all', 'haircuts', 'beard', 'combos', 'washing', 'premium', 'kids'];

export default function Services() {
  const { t, language, services, searchQuery } = useSettings();
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name[language].toLowerCase().includes(q) ||
        s.desc[language].toLowerCase().includes(q)
      );
    });
  }, [services, category, searchQuery, language]);

  return (
    <div className="page-stack">
      <div className="toolbar-row">
        <h1>{t.nav.services}</h1>
      </div>

      <div className="category-tabs">
        {CATEGORY_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className={`filter-chip ${category === key ? 'active' : ''}`}
            onClick={() => setCategory(key)}
          >
            {key === 'all' ? t.all : t.categories[key]}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filtered.map((service) => (
          <div key={service.id} className="service-card">
            <img src={service.image} alt={service.name[language]} className="service-img" />
            <div className="service-body">
              <div className="service-cat-label">{t.categories[service.category]}</div>
              <h3>{service.name[language]}</h3>
              <p className="muted-text">{service.desc[language]}</p>

              <div className="service-foot">
                <div>
                  <div className="price-tag">{formatPrice(service.price, t.currency)}</div>
                  <div className="duration-inline">
                    <Clock size={13} /> {service.duration} {t.minutes}
                  </div>
                </div>
                <Link to={`/booking?service=${service.id}`} className="btn btn-primary btn-sm">
                  <span>{t.bookBtn}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
