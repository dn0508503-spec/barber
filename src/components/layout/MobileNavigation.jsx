import { NavLink } from 'react-router-dom';
import { Home, Users, Scissors, CalendarCheck, Clock } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import './MobileNavigation.css';

export default function MobileNavigation() {
  const { t, bookings } = useSettings();
  const activeCount = bookings.filter((b) => b.status === 'confirmed').length;

  const items = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/barbers', label: t.nav.barbers, icon: Users },
    { to: '/booking', label: t.nav.booking, icon: CalendarCheck, highlight: true },
    { to: '/services', label: t.nav.services, icon: Scissors },
    { to: '/my-bookings', label: t.nav.myBookings, icon: Clock, badge: activeCount },
  ];

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? 'active' : ''} ${item.highlight ? 'is-highlight' : ''}`
            }
          >
            <div className="mobile-icon-wrap">
              <Icon size={20} />
              {item.badge > 0 && <span className="mobile-badge">{item.badge}</span>}
            </div>
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
