import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MobileFooter from '../components/mobile/MobileFooter';
import { 
  ArrowLeft, Calendar, Bell, Sparkles, BookOpen, Moon, Sparkles as SparklesIcon
} from 'lucide-react';
import { formatLunarDate } from '../components/newsletter/lunarData';

export default function MobileNewsletterView() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');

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
    queryKey: ['mobile-newsletter-view', id],
    queryFn: () => base44.entities.Newsletter.filter({ id }),
    enabled: !!id && !!user,
  });

  const nl = newsletters[0];

  if (loading || nlLoading) {
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex items-center justify-center">
        <Sparkles className="w-10 h-10 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  if (!nl) {
    return (
      <div className="min-h-screen bg-[#0f0a1a] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <p className="text-white/30 text-sm">Newsletter not found</p>
          <button onClick={() => navigate('/MobileNewsletter')} className="text-[#C9A227] text-sm mt-4">
            ← Back to Newsletters
          </button>
        </div>
        <MobileFooter />
      </div>
    );
  }

  const events = nl.events || [];
  const announcements = nl.announcements || [];
  const highlights = nl.highlights || [];

  return (
    <div className="min-h-screen bg-[#0f0a1a] flex flex-col">
      {/* Back button */}
      <div className="px-5 pt-5 safe-area-top">
        <button 
          onClick={() => navigate('/MobileNewsletter')}
          className="flex items-center gap-2 text-[#C9A227]/60 hover:text-[#C9A227] text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Header */}
      <div className="relative overflow-hidden mx-5 mt-4 rounded-xl bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] p-6 text-center">
        {nl.cover_image_url && (
          <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        )}
        <div className="relative">
          <img 
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
            alt="Seal" className="w-10 h-10 mx-auto mb-2 opacity-80"
          />
          <p className="text-[#C9A227] text-[10px] tracking-[0.3em] uppercase mb-1">
            The Adept's College of Magicians
          </p>
          <h1 className="text-2xl font-serif text-white">{nl.title || `${nl.month} ${nl.year}`}</h1>
          <div className="w-12 h-px bg-[#C9A227]/30 mx-auto mt-3" />
        </div>
      </div>

      {/* Lunar Info */}
      {(nl.lunar_cycle_start || nl.full_moon_date) && (
        <div className="px-5 mt-4 space-y-2">
          {nl.lunar_cycle_start && nl.lunar_cycle_end && (
            <Card className="bg-[#1a1230] border-[#C9A227]/10">
              <CardContent className="p-3 flex items-center gap-3">
                <Moon className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                <div>
                  <p className="text-white/30 text-[10px] uppercase tracking-wide">Lunar Cycle</p>
                  <p className="text-white/70 text-sm">
                    {formatLunarDate(nl.lunar_cycle_start)} — {formatLunarDate(nl.lunar_cycle_end)}, {nl.year}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
          {nl.full_moon_date && (
            <Card className="bg-[#1a1230] border-[#C9A227]/10">
              <CardContent className="p-3 flex items-center gap-3">
                <span className="text-lg flex-shrink-0">🌕</span>
                <div>
                  <p className="text-white/30 text-[10px] uppercase tracking-wide">Full Moon — {nl.month}</p>
                  <p className="text-white/70 text-sm">{formatLunarDate(nl.full_moon_date)}, {nl.year}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 px-5 pb-6 mt-4 space-y-6">

        {/* Monthly Reflection */}
        {nl.reflection_body && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#C9A227]" />
              Monthly Reflection
            </h3>
            <Card className="bg-[#1a1230] border-[#C9A227]/15 overflow-hidden">
              <div className="h-0.5 bg-gradient-to-r from-[#C9A227] via-[#2D1B4E] to-[#C9A227]" />
              <CardContent className="p-5">
                <h4 className="text-white font-serif text-lg mb-1">{nl.reflection_title}</h4>
                <p className="text-[#C9A227]/60 text-xs italic mb-4">— {nl.reflection_author}</p>
                {nl.reflection_image_url && (
                  <img src={nl.reflection_image_url} alt="" className="w-full h-40 object-cover rounded-lg mb-4 opacity-90" />
                )}
                <p className="text-white/50 text-sm leading-relaxed whitespace-pre-wrap">{nl.reflection_body}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Events */}
        {events.length > 0 && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
              Upcoming Events
            </h3>
            <div className="space-y-2">
              {events.map((ev, i) => (
                <Card key={i} className="bg-[#1a1230] border-[#C9A227]/10 overflow-hidden">
                  {ev.image_url && (
                    <img src={ev.image_url} alt="" className="w-full h-32 object-cover opacity-80" />
                  )}
                  <CardContent className="p-4">
                    <p className="text-[#C9A227]/60 text-xs mb-1">{ev.date}</p>
                    <h4 className="text-white font-serif text-base">{ev.title}</h4>
                    {ev.description && (
                      <p className="text-white/40 text-sm mt-1 leading-relaxed">{ev.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Announcements */}
        {announcements.length > 0 && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <Bell className="w-3.5 h-3.5 text-[#C9A227]" />
              Announcements
            </h3>
            <div className="space-y-2">
              {announcements.map((a, i) => (
                <Card key={i} className="bg-[#1a1230] border-[#C9A227]/10">
                  <CardContent className="p-4 flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bell className="w-4 h-4 text-[#C9A227]" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">{a.title}</h4>
                      <p className="text-white/40 text-sm mt-0.5 leading-relaxed">{a.body}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <SparklesIcon className="w-3.5 h-3.5 text-[#C9A227]" />
              Community Highlights
            </h3>
            <div className="space-y-2">
              {highlights.map((h, i) => (
                <Card key={i} className="bg-[#1a1230] border-[#C9A227]/10">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      {h.image_url && (
                        <img src={h.image_url} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0 opacity-90" />
                      )}
                      <div>
                        <h4 className="text-white font-serif text-sm">{h.title}</h4>
                        <p className="text-white/40 text-sm mt-0.5 leading-relaxed">{h.body}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Calendar Notes */}
        {nl.calendar_notes && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#C9A227]" />
              Calendar Notes
            </h3>
            <Card className="bg-[#1a1230] border-[#C9A227]/10">
              <CardContent className="p-4">
                <p className="text-white/40 text-sm leading-relaxed whitespace-pre-wrap">{nl.calendar_notes}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Footer divider */}
        <div className="text-center pt-4">
          <div className="w-12 h-px bg-[#C9A227]/20 mx-auto mb-3" />
          <p className="text-white/15 text-[10px]">© {nl.year} The Adept's College of Magicians</p>
        </div>
      </div>

      <MobileFooter />
    </div>
  );
}