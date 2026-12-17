import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Scissors,
  LogOut,
  ArrowLeft,
  Search,
  Lock,
  XCircle,
  TrendingUp,
} from 'lucide-react';
import { useSettings, formatPrice } from '../../context/SettingsContext';

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

export default function Navigation() {
  const { t, language, barbers, services, bookings, cancelBooking, showToast } = useSettings();

  const [authed, setAuthed] = useState(() => sessionStorage.getItem('northcut_admin') === '1');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [section, setSection] = useState('dashboard');
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const todayStr = new Date().toISOString().split('T')[0];

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      sessionStorage.setItem('northcut_admin', '1');
      setAuthed(true);
      setAuthError('');
      showToast('Admin panel ochildi', 'success');
    } else {
      setAuthError('Noto‘g‘ri parol. Standart parol: admin123');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('northcut_admin');
    setAuthed(false);
    setPassword('');
  };

  const stats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'confirmed');
    const todayCount = confirmed.filter((b) => b.date === todayStr).length;
    const revenue = confirmed.reduce((sum, b) => sum + (b.price || 0), 0);
    const uniquePhones = new Set(bookings.map((b) => b.phone)).size;
    return {
      total: bookings.length,
      confirmed: confirmed.length,
      today: todayCount,
      revenue,
      customers: uniquePhones,
    };
  }, [bookings, todayStr]);

  const filteredBookings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.customerName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.barberName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
      );
    });
  }, [bookings, query, statusFilter]);

  if (!authed) {
    return (
      <div className="admin-login-page">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <div className="brand-mark" style={{ margin: '0 auto' }}>
            <Lock size={20} />
          </div>
          <h2>NORTHCUT Admin</h2>
          <p className="muted-text small-text" style={{ justifyContent: 'center' }}>
            Boshqaruv paneliga kirish uchun parolni kiriting
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol"
            className="admin-input"
            autoFocus
          />
          {authError && <div className="error-banner">{authError}</div>}
          <button type="submit" className="btn btn-primary full-w">
            Kirish
          </button>
          <Link to="/" className="text-link" style={{ justifyContent: 'center' }}>
            <ArrowLeft size={15} /> Saytga qaytish
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">
            <Scissors size={20} />
          </div>
          <div>
            <div className="brand-name">NORTHCUT</div>
            <div className="brand-sub">Admin Panel</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            type="button"
            className={`nav-item admin-nav-btn ${section === 'dashboard' ? 'active' : ''}`}
            onClick={() => setSection('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>
          <button
            type="button"
            className={`nav-item admin-nav-btn ${section === 'appointments' ? 'active' : ''}`}
            onClick={() => setSection('appointments')}
          >
            <CalendarDays size={18} />
            <span>Bronlar</span>
            {stats.confirmed > 0 && <span className="nav-badge">{stats.confirmed}</span>}
          </button>
          <button
            type="button"
            className={`nav-item admin-nav-btn ${section === 'barbers' ? 'active' : ''}`}
            onClick={() => setSection('barbers')}
          >
            <Users size={18} />
            <span>Barberlar ({barbers.length})</span>
          </button>
          <button
            type="button"
            className={`nav-item admin-nav-btn ${section === 'services' ? 'active' : ''}`}
            onClick={() => setSection('services')}
          >
            <Scissors size={18} />
            <span>Xizmatlar ({services.length})</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="toggle-pill" style={{ textDecoration: 'none' }}>
            <ArrowLeft size={15} />
            <span>Landing Page</span>
          </Link>
          <button type="button" className="toggle-pill" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      <main className="app-main">
        <header className="topbar">
          <h2 className="topbar-title">
            {section === 'dashboard' && 'Dashboard'}
            {section === 'appointments' && 'Barcha bronlar'}
            {section === 'barbers' && '7 ta barber'}
            {section === 'services' && 'Xizmatlar va narxlar'}
          </h2>
          <Link to="/" className="btn btn-secondary btn-sm">
            <ArrowLeft size={15} /> Saytga qaytish
          </Link>
        </header>

        <div className="page-content page-stack">
          {section === 'dashboard' && (
            <>
              <div className="admin-kpi-grid">
                <div className="feature-card">
                  <span className="muted-text small-text">Jami bronlar</span>
                  <h2>{stats.total}</h2>
                </div>
                <div className="feature-card">
                  <span className="muted-text small-text">Bugungi bronlar</span>
                  <h2>{stats.today}</h2>
                </div>
                <div className="feature-card">
                  <span className="muted-text small-text">Mijozlar</span>
                  <h2>{stats.customers}</h2>
                </div>
                <div className="feature-card">
                  <span className="muted-text small-text">
                    <TrendingUp size={13} /> Tasdiqlangan tushum
                  </span>
                  <h2 className="accent-text">{formatPrice(stats.revenue, t.currency)}</h2>
                </div>
              </div>

              <div className="feature-card">
                <h3 style={{ marginBottom: 12 }}>Barberlar yuklamasi</h3>
                <div className="bookings-list">
                  {barbers.map((b) => {
                    const count = bookings.filter(
                      (bk) => bk.barberId === b.id && bk.status === 'confirmed'
                    ).length;
                    return (
                      <div key={b.id} className="summary-row" style={{ alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <img src={b.photo} alt={b.name} className="select-avatar" style={{ width: 38, height: 38 }} />
                          <span>{b.name}</span>
                        </div>
                        <strong>{count} ta faol bron</strong>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {section === 'appointments' && (
            <>
              <div className="toolbar-row">
                <div className="sidebar-search" style={{ minWidth: 260 }}>
                  <Search size={16} className="search-icon" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Mijoz, telefon, barber, ID..."
                  />
                </div>
                <div className="category-tabs">
                  {['all', 'confirmed', 'cancelled'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`filter-chip ${statusFilter === st ? 'active' : ''}`}
                      onClick={() => setStatusFilter(st)}
                    >
                      {st === 'all' ? t.all : st === 'confirmed' ? t.confirmed : t.cancelled}
                    </button>
                  ))}
                </div>
              </div>

              {filteredBookings.length === 0 ? (
                <div className="empty-state">{t.emptyBookings}</div>
              ) : (
                <div className="bookings-list">
                  {filteredBookings.map((b) => (
                    <div key={b.id} className="booking-item-card">
                      <div>
                        <div className="booking-item-title">
                          {b.customerName} · {b.phone}
                        </div>
                        <div className="muted-text small-text">
                          {b.barberName} — {b.serviceName?.[language]} · #{b.id}
                        </div>
                        <div className="booking-meta-row">
                          <span>{b.date}</span>
                          <span>{b.time}</span>
                        </div>
                      </div>
                      <div className="booking-item-right">
                        <div className="price-tag">{formatPrice(b.price, t.currency)}</div>
                        <span className={`status-pill status-${b.status}`}>
                          {b.status === 'confirmed' ? t.confirmed : t.cancelled}
                        </span>
                        {b.status === 'confirmed' && (
                          <button
                            type="button"
                            className="btn-cancel"
                            onClick={() => cancelBooking(b.id)}
                          >
                            <XCircle size={15} /> {t.cancel}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {section === 'barbers' && (
            <div className="barbers-grid">
              {barbers.map((b) => (
                <div key={b.id} className="barber-card">
                  <img src={b.photo} alt={b.name} className="barber-photo" />
                  <div className="barber-body">
                    <h3>{b.name}</h3>
                    <div className="barber-role">{b.specialty[language]}</div>
                    <div className="muted-text small-text">{b.hours}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {section === 'services' && (
            <div className="services-grid">
              {services.map((s) => (
                <div key={s.id} className="service-card">
                  <div className="service-body">
                    <div className="service-cat-label">{t.categories[s.category]}</div>
                    <h3>{s.name[language]}</h3>
                    <div className="service-foot">
                      <span className="price-tag">{formatPrice(s.price, t.currency)}</span>
                      <span className="duration-pill">
                        {s.duration} {t.minutes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
