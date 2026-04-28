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

  // Still checking auth
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  // Logged in — check membership status
  if (user) {
    if (membershipLoading) {
      return (
        <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
        </div>
      );
    }

    // Approved member → redirect to dashboard
    if (membership && membership.status === 'active') {
      navigate('/MobileDashboard', { replace: true });
      return null;
    }

    // Pending / not yet approved → show holding message
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex flex-col items-center justify-center px-8">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
          alt="Temple Khet"
          className="w-20 h-20 mb-6 opacity-80"
        />
        <Clock className="w-12 h-12 text-[#C9A227] mb-4" />
        <h2 className="text-white font-serif text-2xl text-center mb-3">
          Application Under Review
        </h2>
        <p className="text-white/40 text-sm text-center max-w-xs leading-relaxed mb-2">
          Your membership application is being reviewed by Temple staff. You will receive an email once your application has been accepted.
        </p>
        <p className="text-white/25 text-xs text-center mb-8">
          Logged in as {user.email}
        </p>
        <Button 
          variant="outline"
          className="border-white/10 text-white/50 hover:text-white bg-transparent"
          onClick={() => base44.auth.logout('/MobileApp')}
        >
          Sign Out
        </Button>
      </div>
    );
  }

  // Not logged in → show login screen
  return (
    <div className="min-h-screen bg-[#0f0a1a] flex flex-col items-center justify-center px-8">
      {/* Branding */}
      <div className="text-center mb-12">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
          alt="The Adept's College of Magicians"
          className="w-24 h-24 mx-auto mb-6"
        />
        <h1 className="text-[#C9A227] text-[10px] tracking-[0.4em] uppercase font-light mb-2">
          The Adept's College of Magicians
        </h1>
        <p className="text-white font-serif text-3xl">Temple Khet</p>
        <div className="w-12 h-px bg-[#C9A227]/30 mx-auto mt-4" />
      </div>

      {/* Login */}
      <div className="w-full max-w-xs space-y-4">
        <Button 
          className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#0f0a1a] font-semibold py-6 text-base"
          onClick={() => base44.auth.redirectToLogin('/MobileDashboard')}
        >
          <LogIn className="w-5 h-5 mr-2" />
          Sign In
        </Button>

        <div className="text-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/20 text-xs">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <Link 
            to="/AcolyteApplication"
            className="text-[#C9A227]/60 hover:text-[#C9A227] text-sm transition-colors"
          >
            Create Account &amp; Apply for Membership
          </Link>
        </div>
      </div>

      {/* Footer mark */}
      <div className="absolute bottom-8 text-center">
        <p className="text-white/10 text-[10px] tracking-widest uppercase">
          A Modern Institution for an Ancient Tradition
        </p>
      </div>
    </div>
  );
}