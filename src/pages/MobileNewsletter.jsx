import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import MobileFooter from '../components/mobile/MobileFooter';
import { Mail, Sparkles } from 'lucide-react';

export default function MobileNewsletter() {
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

  const { data: newsletters = [], isLoading: nlLoading } = useQuery({
    queryKey: ['mobile-newsletters-page'],
    queryFn: () => base44.entities.Newsletter.filter({ status: 'published' }, '-published_date'),
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0a1a] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#1a1230] to-[#0f0a1a] px-6 pt-6 pb-8 safe-area-top">
        <div className="flex items-center gap-3">
          <Mail className="w-6 h-6 text-[#C9A227]" />
          <div>
            <h1 className="text-white font-serif text-xl">Newsletter</h1>
            <p className="text-white/40 text-xs">Monthly Publications</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pb-6">
        {nlLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A227] mx-auto" />
          </div>
        ) : newsletters.length === 0 ? (
          <div className="text-center py-16">
            <Mail className="w-12 h-12 text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No newsletters published yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {newsletters.map(nl => (
              <Link key={nl.id} to={`/MobileNewsletterView?id=${nl.id}`}>
                <Card className="bg-[#1a1230] border-[#C9A227]/15 overflow-hidden hover:border-[#C9A227]/30 transition-all">
                  <div className="h-24 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] flex items-center justify-center relative">
                    {nl.cover_image_url && (
                      <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                    )}
                    <div className="relative text-center">
                      <p className="text-[#C9A227] text-[10px] tracking-[0.3em] uppercase">
                        {nl.month} {nl.year}
                      </p>
                      <p className="text-white font-serif text-lg mt-1">{nl.title}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      <MobileFooter />
    </div>
  );
}