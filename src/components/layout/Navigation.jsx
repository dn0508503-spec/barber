import { NavLink } from 'react-router-dom';
import {
  Home,
  Users,
  Scissors,
  CalendarCheck,
  Clock,
  Sun,
  Moon,
  Snowflake,
  Search,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useSettings } from '../../context/SettingsContext';

export default function Navigation() {
  const { theme, toggleTheme, snowEnabled, toggleSnow } = useTheme();
  const { t, language, setLanguage, searchQuery, setSearchQuery, bookings } = useSettings();

  const activeCount = bookings.filter((b) => b.status === 'confirmed').length;

  const navItems = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/barbers', label: t.nav.barbers, icon: Users },
    { to: '/services', label: t.nav.services, icon: Scissors },
    { to: '/booking', label: t.nav.booking, icon: CalendarCheck },
    { to: '/my-bookings', label: t.nav.myBookings, icon: Clock, badge: activeCount },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <Scissors size={20} />
        </div>
        <div>
          <div className="brand-name">NORTHCUT</div>
          <div className="brand-sub">{t.brandSub}</div>
        </div>
      </div>

      <div className="sidebar-search">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
        />
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
              {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="lang-switcher">
          {['uz', 'ru', 'en'].map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-btn ${language === code ? 'active' : ''}`}
              onClick={() => setLanguage(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="sidebar-toggles">
          <button type="button" className="toggle-pill" onClick={toggleTheme}>
            {theme === 'midnight' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'midnight' ? t.lightTheme : t.darkTheme}</span>
          </button>

          <button
            type="button"
            className={`toggle-pill ${snowEnabled ? 'is-on' : ''}`}
            onClick={toggleSnow}
          >
            <Snowflake size={15} />
            <span>{snowEnabled ? t.snowOn : t.snowOff}</span>
          </button>
        </div>

        <div className="sidebar-info">
          <div>{t.hoursText}</div>
          <div>{t.phoneText}</div>
        </div>
      </div>
    </aside>
  );
}
