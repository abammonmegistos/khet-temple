import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import MobileFooter from '../components/mobile/MobileFooter';
import { 
  Landmark, BookOpen, Skull, Mail, User, Heart, Sparkles, LogOut
} from 'lucide-react';

const navItems = [
  { 
    label: 'Temple Khet', 
    subtitle: 'Services & Event Schedule', 
    href: '/MobileServices', 
    icon: Landmark,
    alwaysShow: true 
  },
  { 
    label: 'Library', 
    subtitle: 'Rituals & Documents', 
    href: '/MobileLibrary', 
    icon: BookOpen,
    alwaysShow: true 
  },
  { 
    label: 'Initiation', 
    subtitle: 'Nigredo Cycle', 
    href: '/MobileInitiation', 
    icon: Skull,
    requiresNigredo: true 
  },
  { 
    label: 'Newsletter', 
    subtitle: 'Monthly Publications', 
    href: '/MobileNewsletter', 
    icon: Mail,
    alwaysShow: true 
  },
  { 
    label: 'Account', 
    subtitle: 'Profile & Settings', 
    href: '/MobileAccount', 
    icon: User,
    alwaysShow: true 
  },
  { 
    label: 'Donate', 
    subtitle: 'Support the Temple', 
    href: '/MobileDonate', 
    icon: Heart,
    alwaysShow: true 
  },
];

export default function MobileDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) {
        navigate('/MobileApp', { replace: true });
        return;
      }
      const u = await base44.auth.me();
      setUser(u);
      setLoading(false);
    };
    init();
  }, [navigate]);

  const { data: membership } = useQuery({
    queryKey: ['mobile-dash-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  // If not approved, redirect back
  if (membership !== undefined && (!membership || membership.status !== 'active')) {
    navigate('/MobileApp', { replace: true });
    return null;
  }

  const visibleItems = navItems.filter(item => {
    if (item.requiresNigredo) {
      return membership?.nigredo_status === 'approved';
    }
    return item.alwaysShow;
  });

  return (
    <div className="min-h-screen bg-[#0f0a1a] flex flex-col">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 safe-area-top">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
              alt="Temple Khet"
              className="w-10 h-10"
            />
            <div>
              <p className="text-[#C9A227] text-[10px] tracking-[0.3em] uppercase font-light">
                Temple Khet
              </p>
              <h1 className="text-white font-serif text-lg leading-tight">
                {membership?.username || user?.full_name || 'Member'}
              </h1>
            </div>
          </div>
          <button 
            onClick={() => base44.auth.logout('/MobileApp')}
            className="text-white/30 hover:text-white/60 p-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-6 pb-6">
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                className="block group"
              >
                <div className="flex items-center gap-4 px-5 py-4 rounded-xl border border-[#C9A227]/15 bg-[#C9A227]/5 hover:bg-[#C9A227]/10 hover:border-[#C9A227]/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-serif text-base leading-tight">
                      {item.label}
                    </p>
                    <p className="text-white/40 text-xs mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="text-[#C9A227]/30 group-hover:text-[#C9A227]/60 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <MobileFooter />
    </div>
  );
}