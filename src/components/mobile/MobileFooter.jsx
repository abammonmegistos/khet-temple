import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Sun, Moon } from 'lucide-react';
import { useDarkMode } from '@/lib/DarkModeProvider';

export default function MobileFooter() {
  const { isDark, toggle } = useDarkMode();

  return (
    <footer className="bg-[var(--mobile-header)] border-t border-[var(--primary-blue)] px-6 py-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
            alt="The Adept's College of Magicians"
            className="w-8 h-8 opacity-80"
          />
          <p className="text-white/60 text-[10px] tracking-widest uppercase font-light">
            Temple Khet
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            className="text-white/60 hover:text-white transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link 
            to="/MobileDashboard"
            className="flex items-center gap-2 text-[#d4a044] hover:text-[#d4a044]/80 transition-colors text-xs"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}