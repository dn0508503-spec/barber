import { Link, useLocation } from 'react-router-dom';
import { Bell, CalendarCheck, Sun, Moon, Snowflake } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme, snowEnabled, toggleSnow } = useTheme();
  const { t, language, setLanguage, bookings } = useSettings();

  const activeCount = bookings.filter((b) => b.status === 'confirmed').length;

  const titles = {
    '/': t.nav.home,
    '/barbers': t.nav.barbers,
    '/services': t.nav.services,
    '/booking': t.nav.booking,
    '/my-bookings': t.nav.myBookings,
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-mobile-brand">NORTHCUT</span>
        <h2 className="topbar-title">{titles[pathname] || t.nav.home}</h2>
      </div>

      <div className="topbar-actions">
        <div className="topbar-lang-mobile">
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
          className="icon-btn topbar-mobile-only"
          onClick={toggleSnow}
          aria-label="Toggle snowfall"
        >
          <Snowflake size={18} className={snowEnabled ? 'accent-text' : ''} />
        </button>

        <button
          type="button"
          className="icon-btn topbar-mobile-only"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'midnight' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <Link to="/my-bookings" className="icon-btn notification-btn" aria-label={t.nav.myBookings}>
          <Bell size={18} />
          {activeCount > 0 && <span className="dot-badge">{activeCount}</span>}
        </Link>

        <Link to="/booking" className="btn btn-primary btn-sm topbar-book-btn">
          <CalendarCheck size={16} />
          <span>{t.bookBtn}</span>
        </Link>
      </div>
    </header>
  );
}
