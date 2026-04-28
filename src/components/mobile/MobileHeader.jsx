import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const ROOT_ROUTES = ['/MobileApp', '/MobileDashboard'];

export default function MobileHeader({ title, subtitle }) {
  const navigate = useNavigate();
  const location = useLocation();
  const showBack = !ROOT_ROUTES.includes(location.pathname);

  return (
    <div className="bg-gradient-to-r from-[var(--temple-purple)] to-[var(--temple-purple-soft)] px-4 pt-3 pb-4 safe-area-top">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button onClick={() => navigate(-1)} className="text-white/70 hover:text-white p-1 -ml-1">
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
              alt="Temple Khet"
              className="w-8 h-8"
            />
          )}
          <div>
            <h1 className="text-white font-serif text-lg leading-tight">{title}</h1>
            {subtitle && <p className="text-white/50 text-xs">{subtitle}</p>}
          </div>
        </div>
        <button 
          onClick={() => base44.auth.logout('/')}
          className="text-white/50 hover:text-white p-2"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}