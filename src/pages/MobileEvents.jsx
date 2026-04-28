import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import MobileHeader from '../components/mobile/MobileHeader';
import {
  Calendar, Clock, MapPin, Video, Users, CheckCircle, XCircle,
  BookOpen, Sparkles, Landmark
} from 'lucide-react';
import PullToRefresh from '../components/mobile/PullToRefresh';
import { isFuture } from 'date-fns';
import { parseEventDate, formatEventDate, formatEventTime, formatEventDateTime } from '../components/utils/formatEventDate';

const eventTypeIcons = {
  workshop: BookOpen, lecture: Sparkles, ritual: Landmark,
  ceremony: Landmark, gathering: Users
};

const eventTypeColors = {
  workshop: 'bg-blue-100 text-blue-800',
  lecture: 'bg-purple-100 text-purple-800',
  ritual: 'bg-[#C9A227]/20 text-[#C9A227]',
  ceremony: 'bg-[#2D1B4E]/20 text-[#2D1B4E]',
  gathering: 'bg-green-100 text-green-800'
};

export default function MobileEvents() {
  const { user } = useOutletContext();
  const [selected, setSelected] = useState(null);
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['mobile-events'],
    queryFn: () => base44.entities.Event.list('-event_date')
  });

  const { data: rsvps = [] } = useQuery({
    queryKey: ['mobile-rsvps', user?.email],
    queryFn: () => base44.entities.RSVP.filter({ user_email: user.email, status: 'attending' }),
    enabled: !!user
  });

  const rsvpMutation = useMutation({
    mutationFn: (eventId) => base44.entities.RSVP.create({
      event_id: eventId, user_email: user.email, status: 'attending'
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['mobile-rsvps'] })
  });

  const cancelMutation = useMutation({
    mutationFn: (rsvpId) => base44.entities.RSVP.update(rsvpId, { status: 'cancelled' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['mobile-rsvps'] })
  });

  const upcoming = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const hasRSVP = (eid) => rsvps.some(r => r.event_id === eid);
  const getRSVP = (eid) => rsvps.find(r => r.event_id === eid);

  return (
    <>
      <MobileHeader title="Events" subtitle="Temple Khet Schedule" />
      <PullToRefresh onRefresh={() => queryClient.invalidateQueries({ queryKey: ['mobile-events'] })}>
      <div className="p-4 space-y-3">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2D1B4E] mx-auto" />
          </div>
        ) : upcoming.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-[#4A4A4A] text-sm">No upcoming events</p>
          </div>
        ) : upcoming.map(event => {
          const Icon = eventTypeIcons[event.event_type] || Sparkles;
          const isRSVPd = hasRSVP(event.id);
          return (
            <Card key={event.id} className="overflow-hidden" onClick={() => setSelected(event)}>
              {event.image_url && (
                <div className="h-32 bg-cover bg-center" style={{ backgroundImage: `url(${event.image_url})` }} />
              )}
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#2D1B4E] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge className={`text-[10px] ${eventTypeColors[event.event_type]}`}>
                        {event.event_type}
                      </Badge>
                      {isRSVPd && (
                        <Badge className="bg-green-100 text-green-800 text-[10px]">
                          <CheckCircle className="w-2.5 h-2.5 mr-0.5" />RSVP'd
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-serif text-[#2D1B4E] text-base">{event.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[#4A4A4A]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatEventDate(event.event_date, 'MMM d')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatEventTime(event.event_date)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      </PullToRefresh>

      {/* Event Detail */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-[95vw] max-h-[85vh] overflow-y-auto rounded-xl">
          {selected && (() => {
            const Icon = eventTypeIcons[selected.event_type] || Sparkles;
            const isRSVPd = hasRSVP(selected.id);
            return (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={eventTypeColors[selected.event_type]}>
                      {selected.event_type}
                    </Badge>
                    <Badge variant="outline">{selected.event_format}</Badge>
                  </div>
                  <DialogTitle className="text-xl font-serif text-[#2D1B4E]">
                    {selected.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-3 mt-2">
                  {selected.image_url && (
                    <img src={selected.image_url} alt="" className="w-full h-40 object-cover rounded-lg" />
                  )}
                  <div className="grid grid-cols-2 gap-2 text-sm text-[#4A4A4A]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#C9A227]" />
                      {formatEventDate(selected.event_date, 'MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#C9A227]" />
                      {formatEventTime(selected.event_date)}
                    </div>
                  </div>
                  {selected.location && (
                    <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                      <MapPin className="w-4 h-4 text-[#C9A227]" />
                      {selected.location}
                    </div>
                  )}
                  {selected.description && (
                    <p className="text-sm text-[#4A4A4A] leading-relaxed">{selected.description}</p>
                  )}
                  {selected.meeting_link && (
                    <Button asChild className="w-full bg-[#2D1B4E]">
                      <a href={selected.meeting_link} target="_blank" rel="noopener noreferrer">
                        <Video className="w-4 h-4 mr-2" />Join Online
                      </a>
                    </Button>
                  )}
                  {isRSVPd ? (
                    <Button
                      variant="outline"
                      className="w-full border-red-300 text-red-600"
                      onClick={() => { cancelMutation.mutate(getRSVP(selected.id).id); setSelected(null); }}
                    >
                      <XCircle className="w-4 h-4 mr-2" />Cancel RSVP
                    </Button>
                  ) : (
                    <Button
                      className="w-full bg-[#C9A227] text-[#2D1B4E]"
                      onClick={() => { rsvpMutation.mutate(selected.id); setSelected(null); }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />RSVP
                    </Button>
                  )}
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </>
  );
}