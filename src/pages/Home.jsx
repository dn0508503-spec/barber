import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useSettings, REVIEWS, formatPrice } from '../context/SettingsContext';

export default function Home() {
  const { t, language, barbers, services } = useSettings();

  const popularServices = services.slice(0, 4);
  const whyIcons = [Users, ShieldCheck, Sparkles];

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-pill">
            <Sparkles size={14} />
            <span>{t.heroTag}</span>
          </div>
          <h1 className="hero-title">{t.heroTitle}</h1>
          <p className="hero-desc">{t.heroDesc}</p>
          <div className="hero-actions">
            <Link to="/booking" className="btn btn-primary">
              <CalendarCheck size={18} />
              <span>{t.bookBtn}</span>
            </Link>
            <Link to="/barbers" className="btn btn-secondary">
              <span>{t.viewBarbers}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-media">
          <img
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80"
            alt="NORTHCUT studio"
            className="hero-img"
          />
        </div>
      </section>

      <section className="promo-banner">
        <div>
          <h3 className="promo-title">{t.promoTitle}</h3>
          <p className="promo-desc">{t.promoDesc}</p>
        </div>
        <Link to="/booking?service=combo-royal" className="btn btn-gold">
          <span>{t.bookBtn}</span>
          <ArrowRight size={16} />
        </Link>
      </section>

      <section>
        <div className="section-head">
          <h2>{t.meetBarbers}</h2>
          <Link to="/barbers" className="text-link">
            {t.all} <ArrowRight size={15} />
          </Link>
        </div>
        <div className="barber-grid-home">
          {barbers.map((barber) => (
            <Link key={barber.id} to={`/booking?barber=${barber.id}`} className="mini-barber-card">
              <img src={barber.photo} alt={barber.name} className="mini-barber-img" />
              <div className="mini-barber-body">
                <div className="mini-barber-name">{barber.name}</div>
                <div className="mini-barber-spec">{barber.specialty[language]}</div>
                <div className="mini-barber-meta">
                  <span className="rating-inline">
                    <Star size={13} fill="currentColor" /> {barber.rating}
                  </span>
                  <span>
                    {barber.experience} {t.expYears}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>{t.popularServices}</h2>
          <Link to="/services" className="text-link">
            {t.all} <ArrowRight size={15} />
          </Link>
        </div>
        <div className="services-grid">
          {popularServices.map((service) => (
            <div key={service.id} className="service-card">
              <img src={service.image} alt={service.name[language]} className="service-img" />
              <div className="service-body">
                <h3>{service.name[language]}</h3>
                <p className="muted-text">{service.desc[language]}</p>
                <div className="service-foot">
                  <span className="price-tag">{formatPrice(service.price, t.currency)}</span>
                  <span className="duration-pill">
                    {service.duration} {t.minutes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title-solo">{t.whyUs}</h2>
        <div className="info-grid-3">
          {t.whyItems.map((item, idx) => {
            const Icon = whyIcons[idx] || Sparkles;
            return (
              <div key={idx} className="feature-card">
                <div className="feature-icon">
                  <Icon size={20} />
                </div>
                <h3>{item.title}</h3>
                <p className="muted-text">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="section-title-solo">{t.reviewsTitle}</h2>
        <div className="info-grid-3">
          {REVIEWS.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-stars">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="review-text">“{review.text[language]}”</p>
              <div className="review-author">{review.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="studio-footer-card">
        <div className="studio-info-item">
          <Clock size={18} className="accent-text" />
          <div>
            <div className="studio-info-label">{t.hoursTitle}</div>
            <div>{t.hoursText}</div>
          </div>
        </div>
        <div className="studio-info-item">
          <MapPin size={18} className="accent-text" />
          <div>
            <div className="studio-info-label">{t.locationTitle}</div>
            <div>{t.locationText}</div>
          </div>
        </div>
        <div className="studio-info-item">
          <Phone size={18} className="accent-text" />
          <div>
            <div className="studio-info-label">NORTHCUT</div>
            <div>{t.phoneText}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
