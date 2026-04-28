import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import MobileFooter from '../components/mobile/MobileFooter';
import { Users, ExternalLink, Youtube } from 'lucide-react';

export default function MobileCommunity() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { navigate('/MobileApp', { replace: true }); return; }
      setLoading(false);
    };
    init();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-8 safe-area-top">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-[#d4a044]" />
          <div>
            <h1 className="text-white font-serif text-xl">Community</h1>
            <p className="text-white/50 text-xs">Connect with fellow members</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 py-5 space-y-4">
        <Button
          className="w-full py-6 bg-[#5865F2] hover:bg-[#4752C4] text-white text-base font-semibold justify-start gap-4"
          onClick={() => window.open('https://discord.com/invite/mkHmmSEuwB', '_blank')}
        >
          <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
          </svg>
          Join Our Discord
          <ExternalLink className="w-4 h-4 ml-auto" />
        </Button>

        <Button
          className="w-full py-6 bg-[#FF0000] hover:bg-[#CC0000] text-white text-base font-semibold justify-start gap-4"
          onClick={() => window.open('https://www.youtube.com/@discovrse', '_blank')}
        >
          <Youtube className="w-6 h-6 flex-shrink-0" />
          DISCOVRSE on YouTube
          <ExternalLink className="w-4 h-4 ml-auto" />
        </Button>
      </div>

      <MobileFooter />
    </div>
  );
}