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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-8 safe-area-top">
        <div className="flex items-center gap-3">
          <Mail className="w-6 h-6 text-[#d4a044]" />
          <div>
            <h1 className="text-white font-serif text-xl">Newsletter</h1>
            <p className="text-white/50 text-xs">Monthly Publications</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 py-5">
        {nlLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary-blue)] mx-auto" />
          </div>
        ) : newsletters.length === 0 ? (
          <div className="text-center py-16">
            <Mail className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-[var(--text-light)] text-sm">No newsletters published yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {newsletters.map(nl => (
              <Link key={nl.id} to={`/MobileNewsletterView?id=${nl.id}`}>
                <Card className="overflow-hidden hover:shadow-md transition-all">
                  <div className="h-24 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] flex items-center justify-center relative">
                    {nl.cover_image_url && (
                      <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                    )}
                    <div className="relative text-center">
                      <p className="text-[#d4a044] text-[10px] tracking-[0.3em] uppercase">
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