import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MobileFooter from '../components/mobile/MobileFooter';
import { 
  Skull, Calendar, Download, Video, Lock, Clock, 
  FileText, Flame, BookOpen, Eye, Sparkles
} from 'lucide-react';
import { isPast, isFuture } from 'date-fns';
import { parseEventDate, formatEventDateTime } from '../components/utils/formatEventDate';
import { isInitiated } from '../components/utils/initiationStatus';

const eventTypeIcons = {
  ritual: Flame, lecture: BookOpen, meditation: Eye, ceremony: Skull, meeting: Calendar
};

const docTypeLabels = {
  ritual_instruction: 'Ritual Instructions', reading: 'Required Reading',
  meditation_guide: 'Meditation Guide', reference: 'Reference'
};

export default function MobileInitiation() {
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
    queryKey: ['mobile-init-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user,
  });

  const { data: events = [] } = useQuery({
    queryKey: ['mobile-initiation-events'],
    queryFn: () => base44.entities.InitiationEvent.filter({ cycle: 'nigredo', is_active: true }, 'event_date'),
    enabled: !!membership && isInitiated(membership),
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['mobile-initiation-docs'],
    queryFn: () => base44.entities.InitiationDocument.filter({ cycle: 'nigredo', is_active: true }, 'sort_order'),
    enabled: !!membership && isInitiated(membership),
  });

  const upcomingEvents = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const pastEvents = events.filter(e => isPast(parseEventDate(e.event_date)));

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  if (!isInitiated(membership)) {
    return (
      <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <Skull className="w-12 h-12 text-gray-300 mb-4" />
          <p className="text-[var(--text-light)] text-sm text-center">
            You are not currently enrolled in an initiation cycle.
          </p>
        </div>
        <MobileFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-6 safe-area-top">
        <div className="flex items-center gap-3 mb-4">
          <Skull className="w-6 h-6 text-[#d4a044]" />
          <div>
            <h1 className="text-white font-serif text-xl">Nigredo</h1>
            <p className="text-white/50 text-xs">Initiation Cycle</p>
          </div>
        </div>

        {/* Cycle card */}
        <Card className="bg-gradient-to-r from-[#2D1B4E] to-[#1a3f8f] border-white/10">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <Skull className="w-8 h-8 text-white flex-shrink-0" />
              <div>
                <h2 className="text-white text-lg font-serif">The Blackening</h2>
                <p className="text-white/50 text-xs mt-0.5">First Stage of the Great Work</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 px-5 py-5 space-y-6">
        {/* Upcoming Events */}
        <div>
          <h3 className="text-[var(--text-light)] text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#d4a044]" />
            Upcoming Schedule
          </h3>
          {upcomingEvents.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                <p className="text-[var(--text-light)] text-sm">No upcoming events</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {upcomingEvents.map((event) => {
                const Icon = eventTypeIcons[event.event_type] || Calendar;
                return (
                  <Card key={event.id} className="border-l-2 border-l-[#1a3f8f]">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-[var(--mobile-header)]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[var(--primary-blue)]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[var(--text-dark)] font-medium text-sm">{event.title}</h4>
                          {event.description && (
                            <p className="text-[var(--text-light)] text-xs mt-1 line-clamp-2">{event.description}</p>
                          )}
                          <Badge variant="outline" className="text-[10px] mt-2">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatEventDateTime(event.event_date, 'EEE, MMM d · h:mm a')}
                          </Badge>
                          {event.zoom_link && (
                            <Button
                              size="sm"
                              className="bg-[var(--mobile-header)] hover:bg-[var(--mobile-header)]/90 mt-3 w-full"
                              onClick={() => window.open(event.zoom_link, '_blank')}
                            >
                              <Video className="w-4 h-4 mr-1" />Join Zoom
                            </Button>
                          )}
                          {event.zoom_passcode && (
                            <p className="text-[var(--text-light)] text-[10px] mt-1 flex items-center gap-1">
                              <Lock className="w-3 h-3" />
                              Passcode: <code className="bg-gray-100 px-1 rounded">{event.zoom_passcode}</code>
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <div>
            <h3 className="text-[var(--text-light)]/60 text-xs tracking-widest uppercase mb-2">Past Events</h3>
            <div className="space-y-1.5">
              {pastEvents.map((event) => (
                <Card key={event.id} className="bg-gray-50">
                  <CardContent className="p-3 flex items-center justify-between">
                    <div>
                      <p className="text-[var(--text-dark)] text-sm">{event.title}</p>
                      <p className="text-[var(--text-light)] text-[10px]">
                        {formatEventDateTime(event.event_date, 'MMM d, yyyy')}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-[10px] text-gray-400">Done</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Documents */}
        <div>
          <h3 className="text-[var(--text-light)] text-xs tracking-widest uppercase mb-3 flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-[#d4a044]" />
            Ritual Materials
          </h3>
          {documents.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <FileText className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                <p className="text-[var(--text-light)] text-sm">No documents published yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <Card key={doc.id}>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#d4a044]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-[#d4a044]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[var(--text-dark)] font-medium text-sm">{doc.title}</h4>
                      <Badge variant="outline" className="text-[10px] mt-1">
                        {docTypeLabels[doc.doc_type] || doc.doc_type}
                      </Badge>
                    </div>
                    <button
                      onClick={() => window.open(doc.file_url, '_blank')}
                      className="p-2 text-[var(--text-light)] hover:text-[var(--primary-blue)] transition-colors flex-shrink-0"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <MobileFooter />
    </div>
  );
}