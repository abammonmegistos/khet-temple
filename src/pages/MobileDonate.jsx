import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MobileFooter from '../components/mobile/MobileFooter';
import { Heart, Sparkles, Star, Crown, CheckCircle, ExternalLink } from 'lucide-react';

const tiers = [
  { id: 'neophyte', name: 'Neophyte', amount: '$5/month', icon: Star, perks: ['Support the Temple mission', 'Monthly patron recognition'] },
  { id: 'adeptus', name: 'Adeptus', amount: '$15/month', icon: Sparkles, perks: ['All Neophyte perks', '10% Bazaar discount', 'Priority event access'] },
  { id: 'magus', name: 'Magus', amount: '$30/month', icon: Crown, perks: ['All Adeptus perks', '20% Bazaar discount', 'Free LiveGrimoire Premium', 'Direct clergy access'] },
];

export default function MobileDonate() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
    queryKey: ['mobile-donate-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  const currentTier = membership?.patron_tier || 'none';

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-8 safe-area-top text-center">
        <Heart className="w-10 h-10 text-[#d4a044] mx-auto mb-3" />
        <h1 className="text-white font-serif text-2xl">Support the Temple</h1>
        <p className="text-white/60 text-sm mt-2 max-w-xs mx-auto">
          Your monthly patronage sustains our sacred work and community
        </p>
      </div>

      {/* One-time donation */}
      <div className="px-5 -mt-4">
        <Card className="bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] border-none shadow-lg overflow-hidden">
          <CardContent className="p-5">
            <h3 className="text-white font-serif text-lg mb-1">One-Time Donation</h3>
            <p className="text-white/60 text-sm mb-4">
              Give any amount — every contribution helps sustain our sacred work.
            </p>
            <Button 
              className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white font-semibold"
              onClick={() => window.open('https://www.zeffy.com/en-US/donation-form/support-our-mission-9', '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Donate via Zeffy
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tiers */}
      <div className="flex-1 px-5 py-5 space-y-4">
        <h3 className="text-[var(--text-light)] text-xs tracking-widest uppercase">Monthly Patron Tiers</h3>
        {tiers.map((tier) => {
          const Icon = tier.icon;
          const isCurrentTier = currentTier === tier.id;
          return (
            <Card 
              key={tier.id} 
              className={`border transition-all ${isCurrentTier ? 'border-[#d4a044] bg-[#d4a044]/5' : ''}`}
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCurrentTier ? 'bg-[#d4a044]/20' : 'bg-[var(--primary-blue)]/10'}`}>
                      <Icon className={`w-5 h-5 ${isCurrentTier ? 'text-[#d4a044]' : 'text-[var(--primary-blue)]'}`} />
                    </div>
                    <div>
                      <h3 className="text-[var(--text-dark)] font-serif text-lg">{tier.name}</h3>
                      <p className="text-[#d4a044] text-sm font-medium">{tier.amount}</p>
                    </div>
                  </div>
                  {isCurrentTier && (
                    <Badge className="bg-[#d4a044] text-white text-[10px]">
                      <CheckCircle className="w-3 h-3 mr-1" />Current
                    </Badge>
                  )}
                </div>
                <ul className="space-y-1.5 mb-4">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="text-[var(--text-light)] text-xs flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#d4a044]/60 rounded-full flex-shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
                {!isCurrentTier && (
                  <Button 
                    variant="outline"
                    className="w-full border-[var(--primary-blue)]/20 text-[var(--primary-blue)] hover:bg-[var(--primary-blue)]/5"
                    onClick={() => window.open('/Patrons', '_blank')}
                  >
                    {currentTier !== 'none' ? 'Change Tier' : 'Become a Patron'}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <MobileFooter />
    </div>
  );
}