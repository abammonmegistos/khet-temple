import { createContext, useContext, useEffect, useState } from 'react';

const DarkModeContext = createContext({ isDark: false, toggle: () => {} });

export function useDarkMode() {
  return useContext(DarkModeContext);
}

export default function DarkModeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Only apply dark mode on mobile app routes. Public web pages are
    // hand-styled for light mode and shouldn't follow the system theme.
    const isMobileRoute = window.location.pathname.startsWith('/Mobile');
    document.documentElement.classList.toggle('dark', isDark && isMobileRoute);

    const handleRouteChange = () => {
      const onMobile = window.location.pathname.startsWith('/Mobile');
      document.documentElement.classList.toggle('dark', isDark && onMobile);
    };

    window.addEventListener('popstate', handleRouteChange);
    // Patch pushState/replaceState so SPA navigation updates the class too
    const origPush = window.history.pushState;
    const origReplace = window.history.replaceState;
    window.history.pushState = function (...args) {
      origPush.apply(this, args);
      handleRouteChange();
    };
    window.history.replaceState = function (...args) {
      origReplace.apply(this, args);
      handleRouteChange();
    };

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.history.pushState = origPush;
      window.history.replaceState = origReplace;
    };
  }, [isDark]);

  const toggle = () => {
    setIsDark(prev => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <DarkModeContext.Provider value={{ isDark, toggle }}>
      {children}
    </DarkModeContext.Provider>
  );
}