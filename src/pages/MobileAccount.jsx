import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MobileFooter from '../components/mobile/MobileFooter';
import { 
  User, IdCard, Gift, Copy, Check, Heart, Skull, Sparkles, 
  MapPin, Mail, LogOut, BookOpen
} from 'lucide-react';

export default function MobileAccount() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(null);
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
    queryKey: ['mobile-account-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user,
  });

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#1a3f8f] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col">
      {/* Header */}
      <div className="bg-[#1a3f8f] px-6 pt-6 pb-8 safe-area-top text-center">
        <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-3">
          <User className="w-8 h-8 text-[#d4a044]" />
        </div>
        <h1 className="text-white font-serif text-xl">{membership?.username || user?.full_name}</h1>
        <p className="text-white/50 text-xs mt-1">{user?.email}</p>
        <div className="flex items-center justify-center gap-2 mt-3">
          <Badge className="bg-[#d4a044]/20 text-[#d4a044] border border-[#d4a044]/30 text-[10px]">
            <Sparkles className="w-3 h-3 mr-1" />Acolyte
          </Badge>
          {membership?.nigredo_status === 'approved' && (
            <Badge className="bg-white/10 text-white border border-white/20 text-[10px]">
              <Skull className="w-3 h-3 mr-1" />Nigredo
            </Badge>
          )}
          {membership?.patron_tier && membership.patron_tier !== 'none' && (
            <Badge className="bg-[#d4a044]/20 text-[#d4a044] border border-[#d4a044]/30 text-[10px]">
              <Heart className="w-3 h-3 mr-1" />
              {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)}
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 py-5 space-y-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <IdCard className="w-5 h-5 text-[#1a3f8f]" />
              <span className="text-[#6b6b6b] text-sm">Membership ID</span>
            </div>
            <p className="text-[#2d2d2d] font-mono text-lg tracking-wider">
              {membership?.membership_id || 'Pending'}
            </p>
          </CardContent>
        </Card>

        {membership?.discount_code && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Gift className="w-5 h-5 text-[#d4a044]" />
                <span className="text-[#6b6b6b] text-sm">
                  Bazaar Discount ({membership?.patron_tier === 'magus' ? '20%' : '5%'})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-gray-50 border border-gray-200 px-3 py-2 rounded text-[#2d2d2d] font-mono text-sm">
                  {membership.discount_code}
                </code>
                <button 
                  onClick={() => copyText(membership.discount_code, 'discount')}
                  className="p-2 text-[#6b6b6b] hover:text-[#1a3f8f] transition-colors"
                >
                  {copied === 'discount' ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {membership?.patron_tier === 'magus' && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-5 h-5 text-[#d4a044]" />
                <span className="text-[#6b6b6b] text-sm">LiveGrimoire Premium</span>
              </div>
              <p className="text-[#6b6b6b] text-xs mb-2">Free premium subscription promo code</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-gray-50 border border-gray-200 px-3 py-2 rounded text-[#d4a044] font-mono text-sm">
                  OSIRIANPRO
                </code>
                <button 
                  onClick={() => copyText('OSIRIANPRO', 'grimoire')}
                  className="p-2 text-[#6b6b6b] hover:text-[#1a3f8f] transition-colors"
                >
                  {copied === 'grimoire' ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {membership?.location && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#6b6b6b]" />
                <span className="text-[#6b6b6b] text-sm">{membership.location}</span>
              </div>
            </CardContent>
          </Card>
        )}

        <Button 
          variant="outline" 
          className="w-full border-gray-300 text-[#6b6b6b] hover:text-[#2d2d2d] mt-4"
          onClick={() => base44.auth.logout('/MobileApp')}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>

      <MobileFooter />
    </div>
  );
}