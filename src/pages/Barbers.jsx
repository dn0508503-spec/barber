import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Clock, Scissors, X, CalendarCheck } from 'lucide-react';
import { useSettings, formatPrice } from '../context/SettingsContext';

export default function Barbers() {
  const {
    t,
    language,
    barbers,
    services,
    favorites,
    toggleFavorite,
    searchQuery,
    getAvailableSlots,
  } = useSettings();

  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedBarber, setSelectedBarber] = useState(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return barbers.filter((b) => {
      if (onlyFavorites && !favorites.includes(b.id)) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.specialty[language].toLowerCase().includes(q) ||
        b.role[language].toLowerCase().includes(q)
      );
    });
  }, [barbers, favorites, onlyFavorites, searchQuery, language]);

  const baseMinPrice = Math.min(...services.map((s) => s.price));

  return (
    <div className="page-stack">
      <div className="toolbar-row">
        <h1>{t.nav.barbers}</h1>
        <button
          type="button"
          className={`filter-chip ${onlyFavorites ? 'active' : ''}`}
          onClick={() => setOnlyFavorites((prev) => !prev)}
        >
          <Heart size={15} fill={onlyFavorites ? 'currentColor' : 'none'} />
          <span>{t.favoritesOnly}</span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">{t.noSlots}</div>
      ) : (
        <div className="barbers-grid">
          {filtered.map((barber) => {
            const isFav = favorites.includes(barber.id);
            const openSlots = getAvailableSlots(barber.id, todayStr);
            const minPrice = baseMinPrice * barber.priceMultiplier;

            return (
              <div key={barber.id} className="barber-card">
                <div className="barber-photo-wrap">
                  <img
                    src={barber.photo}
                    alt={barber.name}
                    className="barber-photo"
                    onClick={() => setSelectedBarber(barber)}
                  />
                  <button
                    type="button"
                    className={`fav-btn ${isFav ? 'active' : ''}`}
                    onClick={() => toggleFavorite(barber.id)}
                    aria-label="Toggle favorite"
                  >
                    <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="barber-body">
                  <div className="barber-head">
                    <div>
                      <h3 className="barber-name" onClick={() => setSelectedBarber(barber)}>
                        {barber.name}
                      </h3>
                      <div className="barber-role">{barber.role[language]}</div>
                    </div>
                    <div className="rating-badge">
                      <Star size={13} fill="currentColor" />
                      <span>{barber.rating}</span>
                    </div>
                  </div>

                  <p className="muted-text barber-bio">{barber.bio[language]}</p>

                  <div className="barber-stats">
                    <span>
                      {barber.experience} {t.expYears}
                    </span>
                    <span>
                      {barber.completed} {t.cutsDone}
                    </span>
                    <span>
                      {t.fromPrice} {formatPrice(minPrice, t.currency)}
                    </span>
                  </div>

                  <div className="barber-hours">
                    <Clock size={14} />
                    <span>
                      {barber.hours} · {openSlots.length} {t.availableToday.toLowerCase()}
                    </span>
                  </div>

                  <div className="barber-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelectedBarber(barber)}
                    >
                      {barber.specialty[language]}
                    </button>
                    <Link to={`/booking?barber=${barber.id}`} className="btn btn-primary btn-sm">
                      <CalendarCheck size={15} />
                      <span>{t.bookBtn}</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedBarber && (
        <div className="modal-backdrop" onClick={() => setSelectedBarber(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedBarber(null)}
              aria-label={t.close}
            >
              <X size={20} />
            </button>

            <div className="modal-barber-head">
              <img src={selectedBarber.photo} alt={selectedBarber.name} className="modal-avatar" />
              <div>
                <h2>{selectedBarber.name}</h2>
                <div className="barber-role">
                  {selectedBarber.role[language]} · {selectedBarber.specialty[language]}
                </div>
                <div className="barber-stats modal-stats">
                  <span className="rating-inline">
                    <Star size={14} fill="currentColor" /> {selectedBarber.rating}
                  </span>
                  <span>
                    {selectedBarber.experience} {t.expYears}
                  </span>
                  <span>
                    {selectedBarber.completed} {t.cutsDone}
                  </span>
                </div>
              </div>
            </div>

            <p className="muted-text">{selectedBarber.bio[language]}</p>

            <div className="modal-slots-section">
              <div className="studio-info-label">
                <Scissors size={14} /> {t.availableToday} ({todayStr})
              </div>
              <div className="slots-grid">
                {getAvailableSlots(selectedBarber.id, todayStr).slice(0, 8).map((slot) => (
                  <Link
                    key={slot}
                    to={`/booking?barber=${selectedBarber.id}&date=${todayStr}&time=${slot}`}
                    className="slot-pill"
                  >
                    {slot}
                  </Link>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <Link to={`/booking?barber=${selectedBarber.id}`} className="btn btn-primary full-w">
                <CalendarCheck size={16} />
                <span>{t.bookWithBarber}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
