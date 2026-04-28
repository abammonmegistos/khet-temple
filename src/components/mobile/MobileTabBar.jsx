import React, { useMemo, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, FileText, Landmark, Bell, Skull } from 'lucide-react';

const baseTabs = [
  { path: '/MobileApp', icon: Home, label: 'Home' },
  { path: '/MobileEvents', icon: Calendar, label: 'Events' },
  { path: '/MobileDocuments', icon: FileText, label: 'Library' },
  { path: '/MobileTemple', icon: Landmark, label: 'Temple' },
  { path: '/MobileNotifications', icon: Bell, label: 'Alerts' },
];

const initiationTab = { path: '/MobileInitiation', icon: Skull, label: 'Initiation' };

const SCROLL_KEY = 'mobile-tab-scroll';

const readScrollMap = () => {
  try { return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}'); }
  catch { return {}; }
};

const writeScrollMap = (map) => {
  try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify(map)); } catch { /* ignore */ }
};

export default function MobileTabBar({ unreadCount = 0, membership }) {
  const tabs = useMemo(() => {
    if (membership?.nigredo_status === 'approved') {
      return [...baseTabs.slice(0, 4), initiationTab, baseTabs[4]];
    }
    return baseTabs;
  }, [membership?.nigredo_status]);
  const location = useLocation();

  // Preserve scroll position per pathname so switching tabs and back restores view.
  useEffect(() => {
    // Restore on path change
    const map = readScrollMap();
    const y = map[location.pathname];
    // Use rAF so the page has rendered before we scroll
    requestAnimationFrame(() => {
      window.scrollTo(0, typeof y === 'number' ? y : 0);
    });

    // Save on leave
    const save = () => {
      const current = readScrollMap();
      current[location.pathname] = window.scrollY;
      writeScrollMap(current);
    };
    window.addEventListener('pagehide', save);
    return () => {
      save();
      window.removeEventListener('pagehide', save);
    };
  }, [location.pathname]);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--temple-purple)] border-t border-[var(--temple-gold)]/30 safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-1">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 py-1 relative transition-colors ${
                isActive ? 'text-[var(--temple-gold)]' : 'text-white/50'
              }`}
            >
              {isActive && (
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[var(--temple-gold)] rounded-full" />
              )}
              <div className="relative">
                <Icon className="w-5 h-5" />
                {label === 'Alerts' && unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}