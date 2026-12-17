import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock, User, Phone, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSettings, formatPrice } from '../context/SettingsContext';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const { t, language, barbers, services, getAvailableSlots, createBooking } = useSettings();

  const todayStr = new Date().toISOString().split('T')[0];

  const [step, setStep] = useState(1);
  const [barberId, setBarberId] = useState(searchParams.get('barber') || '');
  const [serviceId, setServiceId] = useState(searchParams.get('service') || '');
  const [date, setDate] = useState(searchParams.get('date') || todayStr);
  const [time, setTime] = useState(searchParams.get('time') || '');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    const bParam = searchParams.get('barber');
    const sParam = searchParams.get('service');
    const tParam = searchParams.get('time');
    if (bParam) setBarberId(bParam);
    if (sParam) setServiceId(sParam);
    if (tParam) setTime(tParam);
  }, [searchParams]);

  const selectedBarber = barbers.find((b) => b.id === barberId);
  const selectedService = services.find((s) => s.id === serviceId);

  const slots = useMemo(() => {
    if (!barberId || !date) return [];
    return getAvailableSlots(barberId, date);
  }, [barberId, date, getAvailableSlots]);

  const computedPrice = useMemo(() => {
    if (!selectedService || !selectedBarber) return selectedService?.price || 0;
    return Math.round(selectedService.price * selectedBarber.priceMultiplier);
  }, [selectedService, selectedBarber]);

  const handleConfirm = (e) => {
    e.preventDefault();
    setError('');

    const digitsOnly = phone.replace(/\D/g, '');
    if (customerName.trim().length < 2 || digitsOnly.length < 9) {
      setError(t.validationError);
      return;
    }

    const res = createBooking({
      barberId,
      serviceId,
      date,
      time,
      customerName,
      phone,
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setConfirmedBooking(res.booking);
    setStep(5);
  };

  if (confirmedBooking) {
    return (
      <div className="confirm-card">
        <div className="confirm-icon">
          <CheckCircle2 size={46} />
        </div>
        <h1>{t.bookingSuccess}</h1>
        <div className="confirm-id">
          {t.bookingId}: <strong>{confirmedBooking.id}</strong>
        </div>

        <div className="confirm-details">
          <div>
            <span>{t.nav.barbers}</span>
            <strong>{confirmedBooking.barberName}</strong>
          </div>
          <div>
            <span>{t.nav.services}</span>
            <strong>{confirmedBooking.serviceName[language]}</strong>
          </div>
          <div>
            <span>{t.selectDate}</span>
            <strong>{confirmedBooking.date}</strong>
          </div>
          <div>
            <span>{t.selectTime}</span>
            <strong>{confirmedBooking.time}</strong>
          </div>
          <div>
            <span>{t.fullName}</span>
            <strong>{confirmedBooking.customerName}</strong>
          </div>
          <div>
            <span>{t.phone}</span>
            <strong>{confirmedBooking.phone}</strong>
          </div>
        </div>

        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/my-bookings" className="btn btn-primary">
            {t.nav.myBookings}
          </Link>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setConfirmedBooking(null);
              setStep(1);
              setTime('');
            }}
          >
            {t.bookBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-layout">
      <div className="booking-main">
        <div className="stepper">
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              className={`step-dot ${step === num ? 'active' : ''} ${step > num ? 'done' : ''}`}
              onClick={() => {
                if (num === 1) setStep(1);
                if (num === 2 && barberId) setStep(2);
                if (num === 3 && barberId && serviceId) setStep(3);
                if (num === 4 && barberId && serviceId && date && time) setStep(4);
              }}
            >
              {num}
            </button>
          ))}
        </div>

        {step === 1 && (
          <section className="booking-step">
            <h2>{t.selectBarber}</h2>
            <div className="selectable-grid">
              {barbers.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`select-card ${barberId === b.id ? 'selected' : ''}`}
                  onClick={() => {
                    setBarberId(b.id);
                    setTime('');
                    setStep(2);
                  }}
                >
                  <img src={b.photo} alt={b.name} className="select-avatar" />
                  <div>
                    <div className="select-title">{b.name}</div>
                    <div className="muted-text small-text">{b.specialty[language]}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="booking-step">
            <h2>{t.selectService}</h2>
            <div className="selectable-grid">
              {services.map((s) => {
                const price = Math.round(s.price * (selectedBarber?.priceMultiplier || 1));
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`select-card service-select ${serviceId === s.id ? 'selected' : ''}`}
                    onClick={() => {
                      setServiceId(s.id);
                      setStep(3);
                    }}
                  >
                    <div>
                      <div className="select-title">{s.name[language]}</div>
                      <div className="muted-text small-text">
                        {s.duration} {t.minutes}
                      </div>
                    </div>
                    <span className="price-tag">{formatPrice(price, t.currency)}</span>
                  </button>
                );
              })}
            </div>
            <div className="step-nav">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                <ArrowLeft size={16} /> {t.back}
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="booking-step">
            <h2>
              {t.selectDate} & {t.selectTime}
            </h2>
            <div className="form-group">
              <label>
                <Calendar size={15} /> {t.selectDate}
              </label>
              <input
                type="date"
                min={todayStr}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setTime('');
                }}
              />
            </div>

            <div className="slots-label">
              <Clock size={15} /> {t.availableToday}
            </div>
            {slots.length === 0 ? (
              <div className="empty-state">{t.noSlots}</div>
            ) : (
              <div className="slots-grid">
                {slots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-pill ${time === slot ? 'selected' : ''}`}
                    onClick={() => setTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}

            <div className="step-nav">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(2)}>
                <ArrowLeft size={16} /> {t.back}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!time}
                onClick={() => setStep(4)}
              >
                {t.next} <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <form className="booking-step" onSubmit={handleConfirm}>
            <h2>{t.yourInfo}</h2>
            <div className="form-group">
              <label>
                <User size={15} /> {t.fullName}
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Azizbek Karimov"
                required
              />
            </div>
            <div className="form-group">
              <label>
                <Phone size={15} /> {t.phone}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                required
              />
            </div>

            {error && <div className="error-banner">{error}</div>}

            <div className="step-nav">
              <button type="button" className="btn btn-secondary" onClick={() => setStep(3)}>
                <ArrowLeft size={16} /> {t.back}
              </button>
              <button type="submit" className="btn btn-primary">
                {t.confirmBooking}
              </button>
            </div>
          </form>
        )}
      </div>

      <aside className="booking-summary">
        <h3>NORTHCUT</h3>
        <div className="summary-row">
          <span>{t.nav.barbers}</span>
          <strong>{selectedBarber ? selectedBarber.name : '—'}</strong>
        </div>
        <div className="summary-row">
          <span>{t.nav.services}</span>
          <strong>{selectedService ? selectedService.name[language] : '—'}</strong>
        </div>
        <div className="summary-row">
          <span>{t.selectDate}</span>
          <strong>{date || '—'}</strong>
        </div>
        <div className="summary-row">
          <span>{t.selectTime}</span>
          <strong>{time || '—'}</strong>
        </div>
        <div className="summary-total">
          <span>Total</span>
          <strong>{selectedService ? formatPrice(computedPrice, t.currency) : '—'}</strong>
        </div>
      </aside>
    </div>
  );
}
