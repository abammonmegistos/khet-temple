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
import { parseEventDate, formatEventDate, formatEventTime } from '../components/utils/formatEventDate';

const eventTypeIcons = {
  workshop: BookOpen, lecture: Sparkles, ritual: Landmark,
  ceremony: Landmark, gathering: Users
};

const eventTypeColors = {
  workshop: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200',
  lecture: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200',
  ritual: 'bg-[var(--temple-gold)]/20 text-[var(--temple-gold)]',
  ceremony: 'bg-[var(--temple-purple)]/20 text-[var(--temple-purple)] dark:text-[var(--mobile-text-primary)]',
  gathering: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200'
};

export default function MobileEvents() {
  const { user } = useOutletContext();
  const [selected, setSelected] = useState(null);
  const queryClient = useQueryClient();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['mobile-events'],
    queryFn: () => base44.entities.Event.list('-event_date')
  });

  const rsvpsKey = ['mobile-rsvps', user?.email];

  const { data: rsvps = [] } = useQuery({
    queryKey: rsvpsKey,
    queryFn: () => base44.entities.RSVP.filter({ user_email: user.email, status: 'attending' }),
    enabled: !!user
  });

  const rsvpMutation = useMutation({
    mutationFn: (eventId) => base44.entities.RSVP.create({
      event_id: eventId, user_email: user.email, status: 'attending'
    }),
    onMutate: async (eventId) => {
      await queryClient.cancelQueries({ queryKey: rsvpsKey });
      const previous = queryClient.getQueryData(rsvpsKey) || [];
      const optimistic = [
        ...previous,
        { id: `optimistic-${eventId}`, event_id: eventId, user_email: user.email, status: 'attending' }
      ];
      queryClient.setQueryData(rsvpsKey, optimistic);
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(rsvpsKey, ctx.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: rsvpsKey })
  });

  const cancelMutation = useMutation({
    mutationFn: (rsvpId) => base44.entities.RSVP.update(rsvpId, { status: 'cancelled' }),
    onMutate: async (rsvpId) => {
      await queryClient.cancelQueries({ queryKey: rsvpsKey });
      const previous = queryClient.getQueryData(rsvpsKey) || [];
      queryClient.setQueryData(rsvpsKey, previous.filter(r => r.id !== rsvpId));
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(rsvpsKey, ctx.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: rsvpsKey })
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
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--temple-purple)] mx-auto" />
          </div>
        ) : upcoming.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-[var(--mobile-text-muted)] text-sm">No upcoming events</p>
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
                  <div className="w-10 h-10 bg-[var(--temple-purple)] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[var(--temple-gold)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge className={`text-[10px] ${eventTypeColors[event.event_type]}`}>
                        {event.event_type}
                      </Badge>
                      {isRSVPd && (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200 text-[10px]">
                          <CheckCircle className="w-2.5 h-2.5 mr-0.5" />RSVP'd
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-serif text-[var(--mobile-text-primary)] text-base">{event.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-[var(--mobile-text-muted)]">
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
                  <DialogTitle className="text-xl font-serif text-[var(--mobile-text-primary)]">
                    {selected.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-3 mt-2">
                  {selected.image_url && (
                    <img src={selected.image_url} alt="" className="w-full h-40 object-cover rounded-lg" />
                  )}
                  <div className="grid grid-cols-2 gap-2 text-sm text-[var(--mobile-text-muted)]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[var(--temple-gold)]" />
                      {formatEventDate(selected.event_date, 'MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[var(--temple-gold)]" />
                      {formatEventTime(selected.event_date)}
                    </div>
                  </div>
                  {selected.location && (
                    <div className="flex items-center gap-2 text-sm text-[var(--mobile-text-muted)]">
                      <MapPin className="w-4 h-4 text-[var(--temple-gold)]" />
                      {selected.location}
                    </div>
                  )}
                  {selected.description && (
                    <p className="text-sm text-[var(--mobile-text-muted)] leading-relaxed">{selected.description}</p>
                  )}
                  {selected.meeting_link && (
                    <Button asChild className="w-full bg-[var(--temple-purple)] hover:bg-[var(--temple-purple-soft)]">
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
                      className="w-full bg-[var(--temple-gold)] hover:bg-[var(--temple-gold-hover)] text-[var(--temple-purple)]"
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