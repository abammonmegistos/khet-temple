import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function MobileFooter() {
  return (
    <footer className="bg-[#0f0a1a] border-t border-[#C9A227]/20 px-6 py-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
            alt="The Adept's College of Magicians"
            className="w-8 h-8 opacity-60"
          />
          <p className="text-[#C9A227]/40 text-[10px] tracking-widest uppercase font-light">
            Temple Khet
          </p>
        </div>
        <Link 
          to="/MobileDashboard"
          className="flex items-center gap-2 text-[#C9A227]/60 hover:text-[#C9A227] transition-colors text-xs"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>
    </footer>
  );
}