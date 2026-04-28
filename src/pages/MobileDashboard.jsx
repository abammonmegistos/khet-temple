import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import MobileFooter from '../components/mobile/MobileFooter';
import SetPasswordModal from '../components/mobile/SetPasswordModal';
import { 
  Landmark, BookOpen, Skull, Mail, User, Heart, Sparkles, LogOut, Users
} from 'lucide-react';

const navItems = [
  { label: 'Temple Khet', subtitle: 'Services & Event Schedule', href: '/MobileServices', icon: Landmark, alwaysShow: true },
  { label: 'Library', subtitle: 'Rituals & Documents', href: '/MobileLibrary', icon: BookOpen, alwaysShow: true },
  { label: 'Initiation', subtitle: 'Nigredo Cycle', href: '/MobileInitiation', icon: Skull, requiresNigredo: true },
  { label: 'Newsletter', subtitle: 'Monthly Publications', href: '/MobileNewsletter', icon: Mail, alwaysShow: true },
  { label: 'Community', subtitle: 'Discord & YouTube', href: '/MobileCommunity', icon: Users, alwaysShow: true },
  { label: 'Account', subtitle: 'Profile & Settings', href: '/MobileAccount', icon: User, alwaysShow: true },
  { label: 'Donate', subtitle: 'Support the Temple', href: '/MobileDonate', icon: Heart, alwaysShow: true },
];

export default function MobileDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSetPassword, setShowSetPassword] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { navigate('/MobileApp', { replace: true }); return; }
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

  // Prompt active members to set a password if they haven't yet
  useEffect(() => {
    if (membership && membership.status === 'active' && !membership.password_set) {
      setShowSetPassword(true);
    }
  }, [membership]);

  if (loading) {
    return (
      <div className="min-h-screen bg-card flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  if (membership !== undefined && (!membership || membership.status !== 'active')) {
    navigate('/MobileApp', { replace: true });
    return null;
  }

  const visibleItems = navItems.filter(item => {
    if (item.requiresNigredo) return membership?.nigredo_status === 'approved';
    return item.alwaysShow;
  });

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-6 safe-area-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
              alt="Temple Khet"
              className="w-10 h-10"
            />
            <div>
              <p className="text-[#d4a044] text-[10px] tracking-[0.3em] uppercase font-light">
                Temple Khet
              </p>
              <h1 className="text-white font-serif text-lg leading-tight">
                {membership?.username || user?.full_name || 'Member'}
              </h1>
            </div>
          </div>
          <button 
            onClick={() => base44.auth.logout('/MobileApp')}
            className="text-white/40 hover:text-white/70 p-2 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-5 py-5">
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} to={item.href} className="block group">
                <div className="flex items-center gap-4 px-5 py-4 rounded-xl border border-gray-200 bg-card hover:border-[#d4a044]/40 hover:shadow-sm transition-all">
                  <div className="w-10 h-10 rounded-lg bg-[var(--primary-blue)]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[var(--primary-blue)]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[var(--text-dark)] font-serif text-base leading-tight">{item.label}</p>
                    <p className="text-[var(--text-light)] text-xs mt-0.5">{item.subtitle}</p>
                  </div>
                  <div className="text-gray-300 group-hover:text-[#d4a044] transition-colors">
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

      <SetPasswordModal
        open={showSetPassword}
        onClose={() => setShowSetPassword(false)}
        onSet={() => queryClient.invalidateQueries({ queryKey: ['mobile-dash-membership', user?.email] })}
        username={membership?.username}
      />
    </div>
  );
}