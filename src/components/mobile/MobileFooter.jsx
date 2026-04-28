import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function MobileFooter() {
  return (
    <footer className="bg-[var(--mobile-header)] border-t border-[#1a3f8f] px-6 py-5">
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
        <Link 
          to="/MobileDashboard"
          className="flex items-center gap-2 text-[#d4a044] hover:text-[#d4a044]/80 transition-colors text-xs"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>
    </footer>
  );
}