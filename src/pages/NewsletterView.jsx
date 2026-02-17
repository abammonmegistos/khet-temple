import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { ArrowLeft, Calendar, Bell, Sparkles, BookOpen, Moon, Clock } from 'lucide-react';
import NewsletterEventCard from '../components/newsletter/NewsletterEventCard';
import NewsletterHighlightCard from '../components/newsletter/NewsletterHighlightCard';
import NewsletterAnnouncementCard from '../components/newsletter/NewsletterAnnouncementCard';
import { formatLunarDate } from '../components/newsletter/lunarData';

export default function NewsletterView() {
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');

  const { data: newsletters = [], isLoading } = useQuery({
    queryKey: ['newsletter-view', id],
    queryFn: () => base44.entities.Newsletter.filter({ id }),
    enabled: !!id,
  });

  const { data: calendarEvents = [] } = useQuery({
    queryKey: ['calendar-events-view'],
    queryFn: () => base44.entities.Event.list('event_date'),
  });

  const nl = newsletters[0];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#C9A227] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!nl) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center gap-4">
        <p className="text-[#4A4A4A]">Newsletter not found</p>
        <Button asChild variant="outline"><Link to={createPageUrl('Service')}>Back to Services</Link></Button>
      </div>
    );
  }

  const events = nl.events || [];
  const announcements = nl.announcements || [];
  const highlights = nl.highlights || [];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="ghost" size="sm" className="mb-6" asChild>
          <Link to={createPageUrl('Service')}><ArrowLeft className="w-4 h-4 mr-2" />Back to Services</Link>
        </Button>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] min-h-[240px] flex items-center justify-center mb-4">
          {nl.cover_image_url && <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />}
          <div className="relative z-10 text-center p-8">
            <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png" alt="Seal" className="w-14 h-14 mx-auto mb-3 opacity-80" />
            <p className="text-[#C9A227] text-xs tracking-widest uppercase mb-2">The Adept's College of Magicians</p>
            <h1 className="text-3xl md:text-4xl font-serif text-white">{nl.title || `${nl.month} ${nl.year} Newsletter`}</h1>
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mt-4" />
          </div>
        </motion.div>

        {/* Lunar Cycle Info Bar */}
        {(nl.lunar_cycle_start || nl.full_moon_date) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-8 grid sm:grid-cols-2 gap-4"
          >
            <div className="bg-gradient-to-r from-[#2D1B4E]/5 to-transparent rounded-xl p-4 flex items-center gap-3 border border-[#2D1B4E]/10">
              <div className="w-10 h-10 rounded-full bg-[#2D1B4E]/10 flex items-center justify-center">
                <Moon className="w-5 h-5 text-[#2D1B4E]" />
              </div>
              <div>
                <p className="text-xs text-[#4A4A4A] uppercase tracking-wide">Lunar Cycle</p>
                <p className="text-sm font-medium text-[#2D1B4E]">
                  {formatLunarDate(nl.lunar_cycle_start)} — {formatLunarDate(nl.lunar_cycle_end)}, {nl.year}
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-[#C9A227]/5 to-transparent rounded-xl p-4 flex items-center gap-3 border border-[#C9A227]/10">
              <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center text-lg">
                🌕
              </div>
              <div>
                <p className="text-xs text-[#4A4A4A] uppercase tracking-wide">Full Moon — {nl.month}</p>
                <p className="text-sm font-medium text-[#2D1B4E]">
                  {formatLunarDate(nl.full_moon_date)}, {nl.year}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Two-column layout on desktop */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Column 1: Events, Highlights, Announcements */}
          <div className="space-y-8">
          {/* Events */}
          {events.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#C9A227]" />Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {events.map((ev, i) => <NewsletterEventCard key={i} event={ev} index={i} editable={false} />)}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Highlights */}
          {highlights.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#C9A227]" />Community Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {highlights.map((h, i) => <NewsletterHighlightCard key={i} highlight={h} index={i} editable={false} />)}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Announcements */}
          {announcements.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2">
                    <Bell className="w-5 h-5 text-[#C9A227]" />Announcements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {announcements.map((a, i) => <NewsletterAnnouncementCard key={i} announcement={a} index={i} editable={false} />)}
                </CardContent>
              </Card>
            </motion.div>
          )}
          </div>

          {/* Column 2: Reflection */}
          <div className="space-y-8">
          {nl.reflection_body && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              <Card className="border-none shadow-lg overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#C9A227] via-[#2D1B4E] to-[#C9A227]" />
                <CardHeader>
                  <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#C9A227]" />Monthly Reflection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <h3 className="text-xl font-serif text-[#2D1B4E] mb-1">{nl.reflection_title}</h3>
                    <p className="text-sm text-[#C9A227] italic mb-4">— {nl.reflection_author}</p>
                    {nl.reflection_image_url && <img src={nl.reflection_image_url} alt="" className="w-full h-40 object-cover rounded-lg mb-4" />}
                    <div className="text-[#4A4A4A] leading-relaxed whitespace-pre-wrap">{nl.reflection_body}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
          </div>
        </div>

        {/* Calendar — full width, auto-populated */}
        <div className="mt-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#C9A227]" />Calendar & Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {calendarEvents.filter(ev => {
                  const evDate = ev.event_date?.split('T')[0];
                  return evDate >= (nl.lunar_cycle_start || '') && evDate < (nl.lunar_cycle_end || '9999');
                }).length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {calendarEvents.filter(ev => {
                      const evDate = ev.event_date?.split('T')[0];
                      return evDate >= (nl.lunar_cycle_start || '') && evDate < (nl.lunar_cycle_end || '9999');
                    }).map((ev) => (
                      <div key={ev.id} className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-lg">
                        <div className="w-10 h-10 bg-[#2D1B4E] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-[#C9A227]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#2D1B4E] text-sm">{ev.title}</p>
                          <p className="text-xs text-[#4A4A4A]">
                            {new Date(ev.event_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                            {' · '}
                            {new Date(ev.event_date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-[10px] flex-shrink-0">{ev.event_type}</Badge>
                      </div>
                    ))}
                  </div>
                )}
                {nl.calendar_notes && (
                  <div className="text-[#4A4A4A] leading-relaxed whitespace-pre-wrap bg-[#FAF8F5] p-4 rounded-lg text-sm">{nl.calendar_notes}</div>
                )}
                {!nl.calendar_notes && calendarEvents.filter(ev => {
                  const evDate = ev.event_date?.split('T')[0];
                  return evDate >= (nl.lunar_cycle_start || '') && evDate < (nl.lunar_cycle_end || '9999');
                }).length === 0 && (
                  <p className="text-center text-[#4A4A4A]/60 py-4 italic text-sm">No calendar entries for this lunar cycle</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="space-y-8">
          {/* Footer */}
          <div className="text-center py-8">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto mb-4" />
            <p className="text-sm text-[#4A4A4A]">© {nl.year} The Adept's College of Magicians</p>
            <p className="text-xs text-[#4A4A4A]/50 mt-1">A modern institution for an ancient tradition</p>
          </div>
        </div>
      </div>
    </div>
  );
}