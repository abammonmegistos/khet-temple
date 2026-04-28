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
  { 
    id: 'neophyte', 
    name: 'Neophyte', 
    amount: '$5/month',
    icon: Star,
    perks: ['Support the Temple mission', 'Monthly patron recognition']
  },
  { 
    id: 'adeptus', 
    name: 'Adeptus', 
    amount: '$15/month',
    icon: Sparkles,
    perks: ['All Neophyte perks', '10% Bazaar discount', 'Priority event access']
  },
  { 
    id: 'magus', 
    name: 'Magus', 
    amount: '$30/month',
    icon: Crown,
    perks: ['All Adeptus perks', '20% Bazaar discount', 'Free LiveGrimoire Premium', 'Direct clergy access']
  },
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
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  const currentTier = membership?.patron_tier || 'none';

  return (
    <div className="min-h-screen bg-[#0f0a1a] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1a1230] to-[#0f0a1a] px-6 pt-6 pb-8 safe-area-top text-center">
        <Heart className="w-10 h-10 text-[#C9A227] mx-auto mb-3" />
        <h1 className="text-white font-serif text-2xl">Support the Temple</h1>
        <p className="text-white/40 text-sm mt-2 max-w-xs mx-auto">
          Your monthly patronage sustains our sacred work and community
        </p>
      </div>

      {/* One-time donation */}
      <div className="px-5 mb-2">
        <Card className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] border-[#C9A227]/20 overflow-hidden">
          <CardContent className="p-5">
            <h3 className="text-white font-serif text-lg mb-1">One-Time Donation</h3>
            <p className="text-white/40 text-sm mb-4">
              Give any amount — every contribution helps sustain our sacred work.
            </p>
            <Button 
              className="w-full bg-[#C9A227] text-[#0f0a1a] hover:bg-[#B8922A] font-semibold"
              onClick={() => window.open('https://www.zeffy.com/en-US/donation-form/college-of-adepts', '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Donate via Zeffy
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tiers */}
      <div className="flex-1 px-5 pb-6 space-y-4">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          const isCurrentTier = currentTier === tier.id;
          return (
            <Card 
              key={tier.id} 
              className={`border transition-all ${
                isCurrentTier 
                  ? 'bg-[#C9A227]/10 border-[#C9A227]/40' 
                  : 'bg-[#1a1230] border-[#C9A227]/15'
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isCurrentTier ? 'bg-[#C9A227]/20' : 'bg-white/5'
                    }`}>
                      <Icon className="w-5 h-5 text-[#C9A227]" />
                    </div>
                    <div>
                      <h3 className="text-white font-serif text-lg">{tier.name}</h3>
                      <p className="text-[#C9A227] text-sm font-medium">{tier.amount}</p>
                    </div>
                  </div>
                  {isCurrentTier && (
                    <Badge className="bg-[#C9A227] text-[#0f0a1a] text-[10px]">
                      <CheckCircle className="w-3 h-3 mr-1" />Current
                    </Badge>
                  )}
                </div>
                <ul className="space-y-1.5 mb-4">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="text-white/50 text-xs flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#C9A227]/40 rounded-full flex-shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
                {!isCurrentTier && (
                  <Button 
                    className="w-full bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/30 hover:bg-[#C9A227]/20"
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