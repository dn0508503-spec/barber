import { Link, NavLink } from 'react-router-dom';
import {
  Scissors,
  Bell,
  CalendarCheck,
  Sun,
  Moon,
  Snowflake,
  Shield,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';

export default function Navbar() {
  const { theme, toggleTheme, snowEnabled, toggleSnow } = useTheme();
  const { t, language, setLanguage, bookings } = useSettings();

  const activeCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <header className="landing-navbar">
      <div className="landing-navbar-inner">
        <Link to="/" className="landing-brand">
          <div className="brand-mark">
            <Scissors size={18} />
          </div>
          <div>
            <div className="brand-name">NORTHCUT</div>
            <div className="brand-sub">{t.brandSub}</div>
          </div>
        </Link>

        <nav className="landing-links">
          <NavLink to="/" end className={({ isActive }) => `top-link ${isActive ? 'active' : ''}`}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/barbers" className={({ isActive }) => `top-link ${isActive ? 'active' : ''}`}>
            {t.nav.barbers}
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => `top-link ${isActive ? 'active' : ''}`}>
            {t.nav.services}
          </NavLink>
          <NavLink to="/my-bookings" className={({ isActive }) => `top-link ${isActive ? 'active' : ''}`}>
            {t.nav.myBookings}
          </NavLink>
        </nav>

        <div className="topbar-actions">
          <div className="lang-mini-group">
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn-sm ${language === code ? 'active' : ''}`}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleSnow}
            aria-label="Toggle snowfall"
            title={snowEnabled ? t.snowOn : t.snowOff}
          >
            <Snowflake size={17} className={snowEnabled ? 'accent-text' : ''} />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'midnight' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <Link to="/my-bookings" className="icon-btn desktop-only-flex" aria-label={t.nav.myBookings}>
            <Bell size={17} />
            {activeCount > 0 && <span className="dot-badge">{activeCount}</span>}
          </Link>

          <Link to="/admin" className="icon-btn desktop-only-flex" aria-label="Admin" title="Admin Panel">
            <Shield size={17} />
          </Link>

          <Link to="/booking" className="btn btn-primary btn-sm topbar-book-btn">
            <CalendarCheck size={15} />
            <span>{t.bookBtn}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
