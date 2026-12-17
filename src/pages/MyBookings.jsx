import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Scissors, XCircle } from 'lucide-react';
import { useSettings, formatPrice } from '../context/SettingsContext';

export default function MyBookings() {
  const { t, language, bookings, barbers, cancelBooking } = useSettings();
  const [tab, setTab] = useState('upcoming');

  const filtered = useMemo(() => {
    if (tab === 'upcoming') {
      return bookings.filter((b) => b.status === 'confirmed');
    }
    return bookings.filter((b) => b.status === 'cancelled');
  }, [bookings, tab]);

  return (
    <div className="page-stack">
      <div className="toolbar-row">
        <h1>{t.nav.myBookings}</h1>
        <div className="category-tabs" style={{ margin: 0 }}>
          <button
            type="button"
            className={`filter-chip ${tab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setTab('upcoming')}
          >
            {t.upcoming}
          </button>
          <button
            type="button"
            className={`filter-chip ${tab === 'history' ? 'active' : ''}`}
            onClick={() => setTab('history')}
          >
            {t.history}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>{t.emptyBookings}</p>
          <Link to="/booking" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
            {t.bookBtn}
          </Link>
        </div>
      ) : (
        <div className="bookings-list">
          {filtered.map((booking) => {
            const barber = barbers.find((b) => b.id === booking.barberId);
            return (
              <div key={booking.id} className="booking-item-card">
                <div className="booking-item-left">
                  {barber && (
                    <img src={barber.photo} alt={booking.barberName} className="booking-avatar" />
                  )}
                  <div>
                    <div className="booking-item-title">
                      {booking.serviceName?.[language] || '—'}
                    </div>
                    <div className="muted-text small-text">
                      <Scissors size={13} /> {booking.barberName} · #{booking.id}
                    </div>
                    <div className="booking-meta-row">
                      <span>
                        <Calendar size={13} /> {booking.date}
                      </span>
                      <span>
                        <Clock size={13} /> {booking.time}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="booking-item-right">
                  <div className="price-tag">{formatPrice(booking.price, t.currency)}</div>
                  <span className={`status-pill status-${booking.status}`}>
                    {booking.status === 'confirmed' ? t.confirmed : t.cancelled}
                  </span>
                  {booking.status === 'confirmed' && (
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      <XCircle size={15} /> {t.cancel}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
