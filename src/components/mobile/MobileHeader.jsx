import React from 'react';
import { LogOut } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function MobileHeader({ title, subtitle }) {
  return (
    <div className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] px-4 pt-3 pb-4 safe-area-top">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
            alt="Temple Khet"
            className="w-8 h-8"
          />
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