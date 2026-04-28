import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import MobileFooter from '../components/mobile/MobileFooter';
import { 
  Calendar, Clock, Video, Landmark, Sparkles, Moon, Users, Heart,
  MapPin, CheckCircle, XCircle, BookOpen
} from 'lucide-react';
import { isFuture } from 'date-fns';
import { parseEventDate, formatEventDate, formatEventTime, formatEventDateTime } from '../components/utils/formatEventDate';

const schedule = [
  { name: 'Weekly Mass', when: 'Every Sunday', time: '12:30 PM PST', icon: Landmark },
  { name: 'Full Moon Ritual', when: 'Monthly', time: 'First Nocturnal Lunar Hour', icon: Moon },
  { name: 'Pagan Holidays', when: '8 times yearly', time: 'Varies', icon: Sparkles },
  { name: 'Initiation Cycles', when: 'Annually', time: 'Spring Equinox', icon: Users },
];

const eventTypeIcons = {
  workshop: BookOpen, lecture: Sparkles, ritual: Landmark,
  ceremony: Landmark, gathering: Users
};

export default function MobileServices() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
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

  const { data: events = [] } = useQuery({
    queryKey: ['mobile-services-events'],
    queryFn: () => base44.entities.Event.list('-event_date', 20),
    enabled: !!user,
  });

  const { data: rsvps = [] } = useQuery({
    queryKey: ['mobile-services-rsvps', user?.email],
    queryFn: () => base44.entities.RSVP.filter({ user_email: user.email, status: 'attending' }),
    enabled: !!user,
  });

  const upcomingEvents = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const hasRSVP = (eid) => rsvps.some(r => r.event_id === eid);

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
      <div className="bg-gradient-to-b from-[#1a1230] to-[#0f0a1a] px-6 pt-6 pb-6 safe-area-top">
        <div className="flex items-center gap-3 mb-6">
          <Landmark className="w-6 h-6 text-[#C9A227]" />
          <div>
            <h1 className="text-white font-serif text-xl">Temple Khet</h1>
            <p className="text-white/40 text-xs">Services & Event Schedule</p>
          </div>
        </div>

        {/* Live Mass Card */}
        <Card className="bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] border-[#C9A227]/20">
          <CardContent className="p-5">
            <h3 className="text-white text-lg font-serif mb-2">Weekly Magical Mass</h3>
            <p className="text-white/50 text-sm mb-3">
              Join us every Sunday for our traditional magical mass.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-[#C9A227]" />Every Sunday
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#C9A227]" />12:30 PM PST
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 px-5 pb-6 space-y-6">
        {/* Schedule */}
        <div>
          <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3">Temple Schedule</h3>
          <div className="space-y-2">
            {schedule.map(({ name, when, time, icon: Icon }) => (
              <Card key={name} className="bg-[#1a1230] border-[#C9A227]/10">
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#C9A227]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{name}</p>
                    <p className="text-white/30 text-xs">{when}</p>
                  </div>
                  <span className="text-[#C9A227]/50 text-xs">{time}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 && (
          <div>
            <h3 className="text-white/60 text-xs tracking-widest uppercase mb-3">Upcoming Events</h3>
            <div className="space-y-2">
              {upcomingEvents.map(event => {
                const Icon = eventTypeIcons[event.event_type] || Sparkles;
                const isRSVPd = hasRSVP(event.id);
                return (
                  <Card 
                    key={event.id} 
                    className="bg-[#1a1230] border-[#C9A227]/10 cursor-pointer hover:border-[#C9A227]/25 transition-all"
                    onClick={() => setSelected(event)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-[#C9A227]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <Badge className="bg-white/5 text-white/50 text-[10px]">{event.event_type}</Badge>
                            {isRSVPd && (
                              <Badge className="bg-[#C9A227]/10 text-[#C9A227] text-[10px]">
                                <CheckCircle className="w-2.5 h-2.5 mr-0.5" />RSVP'd
                              </Badge>
                            )}
                          </div>
                          <h4 className="text-white font-serif">{event.title}</h4>
                          <p className="text-white/30 text-xs mt-1">
                            {formatEventDateTime(event.event_date, 'MMM d · h:mm a')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* About */}
        <Card className="bg-[#1a1230] border-[#C9A227]/10">
          <CardContent className="p-5">
            <h3 className="text-white font-serif mb-2">About Temple Khet</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Temple Khet serves as the living heart of The Adept's College of Magicians. 
              All ministerial duties, religious services, ritual work, and initiatory cycles 
              are conducted under its authority.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-[95vw] max-h-[85vh] overflow-y-auto rounded-xl bg-[#1a1230] border-[#C9A227]/20 text-white">
          {selected && (
            <>
              <DialogHeader>
                <Badge className="bg-white/5 text-white/50 w-fit mb-2">{selected.event_type}</Badge>
                <DialogTitle className="text-xl font-serif text-white">{selected.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-3 mt-2">
                <div className="flex items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C9A227]" />
                    {formatEventDate(selected.event_date, 'MMM d, yyyy')}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C9A227]" />
                    {formatEventTime(selected.event_date)}
                  </span>
                </div>
                {selected.location && (
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <MapPin className="w-4 h-4 text-[#C9A227]" />
                    {selected.location}
                  </div>
                )}
                {selected.description && (
                  <p className="text-white/40 text-sm leading-relaxed">{selected.description}</p>
                )}
                {selected.meeting_link && (
                  <Button asChild className="w-full bg-[#C9A227] text-[#0f0a1a] hover:bg-[#B8922A]">
                    <a href={selected.meeting_link} target="_blank" rel="noopener noreferrer">
                      <Video className="w-4 h-4 mr-2" />Join Online
                    </a>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <MobileFooter />
    </div>
  );
}