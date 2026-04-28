import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Sparkles, Clock, LogIn } from 'lucide-react';

export default function MobileApp() {
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (authed) {
        const u = await base44.auth.me();
        setUser(u);
      }
      setAuthChecked(true);
    };
    checkAuth();
  }, []);

  const { data: membership, isLoading: membershipLoading } = useQuery({
    queryKey: ['mobile-landing-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user,
  });

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  if (user) {
    if (membershipLoading) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
        </div>
      );
    }

    if (membership && membership.status === 'active') {
      navigate('/MobileDashboard', { replace: true });
      return null;
    }

    return (
      <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col items-center justify-center px-8">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
          alt="Temple Khet"
          className="w-20 h-20 mb-6"
        />
        <Clock className="w-12 h-12 text-[#d4a044] mb-4" />
        <h2 className="text-[var(--text-dark)] font-serif text-2xl text-center mb-3">
          Application Under Review
        </h2>
        <p className="text-[var(--text-light)] text-sm text-center max-w-xs leading-relaxed mb-2">
          Your membership application is being reviewed by Temple staff. You will receive an email once your application has been accepted.
        </p>
        <p className="text-[var(--text-light)]/50 text-xs text-center mb-8">
          Logged in as {user.email}
        </p>
        <Button 
          variant="outline"
          className="border-gray-300 text-[var(--text-light)] hover:text-[var(--text-dark)]"
          onClick={() => base44.auth.logout('/MobileApp')}
        >
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col items-center justify-center px-8">
      <div className="text-center mb-12">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
          alt="The Adept's College of Magicians"
          className="w-24 h-24 mx-auto mb-6"
        />
        <h1 className="text-[#d4a044] text-[10px] tracking-[0.4em] uppercase font-light mb-2">
          The Adept's College of Magicians
        </h1>
        <p className="text-[var(--primary-blue)] font-serif text-3xl">Temple Khet</p>
        <div className="w-12 h-px bg-[#d4a044]/40 mx-auto mt-4" />
      </div>

      <div className="w-full max-w-xs space-y-4">
        <Button 
          className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white font-semibold py-6 text-base"
          onClick={() => base44.auth.redirectToLogin('/MobileDashboard')}
        >
          <LogIn className="w-5 h-5 mr-2" />
          Sign In
        </Button>

        <div className="text-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[var(--text-light)]/50 text-xs">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <Link 
            to="/AcolyteApplication"
            className="text-[var(--primary-blue)] hover:text-[var(--primary-blue)]/80 text-sm transition-colors"
          >
            Create Account &amp; Apply for Membership
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 text-center">
        <p className="text-[var(--text-light)]/30 text-[10px] tracking-widest uppercase">
          A Modern Institution for an Ancient Tradition
        </p>
      </div>
    </div>
  );
}