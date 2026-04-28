import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Outlet, useNavigate } from 'react-router-dom';
import MobileTabBar from './MobileTabBar';
import { Sparkles } from 'lucide-react';

export default function MobileLayout() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      try {
        const u = await base44.auth.me();
        setUser(u);
      } catch {
        base44.auth.redirectToLogin(window.location.pathname);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const { data: membership } = useQuery({
    queryKey: ['mobile-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      if (results.length > 0) return results[0];
      const all = await base44.entities.Membership.list();
      return all.find(m => m.user_email?.toLowerCase() === user.email.toLowerCase()) || null;
    },
    enabled: !!user,
  });

  const { data: notifications = [] } = useQuery({
    queryKey: ['mobile-notifications'],
    queryFn: () => base44.entities.Notification.list('-created_date', 50),
    enabled: !!user,
  });

  const unreadCount = notifications.filter(
    n => !n.read_by?.includes(user?.email)
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--mobile-bg)] flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[var(--temple-gold)] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] pb-20">
      <Outlet context={{ user, membership, notifications, unreadCount }} />
      <MobileTabBar unreadCount={unreadCount} membership={membership} />
    </div>
  );
}