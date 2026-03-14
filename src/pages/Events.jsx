import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from 'framer-motion';
import { 
  Calendar,
  Clock,
  MapPin,
  Video,
  Users,
  Filter,
  CheckCircle,
  XCircle,
  Sparkles,
  BookOpen,
  Church
} from 'lucide-react';
import { isPast, isFuture } from 'date-fns';
import { parseEventDate, formatEventDate, formatEventTime } from '../components/utils/formatEventDate';
import EventDetailDialog from '../components/events/EventDetailDialog';
import EventEditDialog from '../components/events/EventEditDialog';

export default function Events() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await base44.auth.me();
        setCurrentUser(user);
      } catch (error) {
        setCurrentUser(null);
      }
    };
    loadUser();
  }, []);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list('-event_date')
  });

  const { data: rsvps = [] } = useQuery({
    queryKey: ['rsvps', currentUser?.email],
    queryFn: () => currentUser ? base44.entities.RSVP.filter({ user_email: currentUser.email, status: 'attending' }) : [],
    enabled: !!currentUser
  });

  const createRSVPMutation = useMutation({
    mutationFn: (eventId) => base44.entities.RSVP.create({
      event_id: eventId,
      user_email: currentUser.email,
      status: 'attending'
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rsvps'] });
    }
  });

  const cancelRSVPMutation = useMutation({
    mutationFn: (rsvpId) => base44.entities.RSVP.update(rsvpId, { status: 'cancelled' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rsvps'] });
    }
  });

  const handleRSVP = (eventId) => {
    if (!currentUser) {
      base44.auth.redirectToLogin();
      return;
    }
    createRSVPMutation.mutate(eventId);
  };

  const handleCancelRSVP = (eventId) => {
    const rsvp = rsvps.find(r => r.event_id === eventId && r.status === 'attending');
    if (rsvp) {
      cancelRSVPMutation.mutate(rsvp.id);
    }
  };

  const hasRSVPd = (eventId) => {
    return rsvps.some(r => r.event_id === eventId && r.status === 'attending');
  };

  const filteredEvents = events.filter(event => {
    const typeMatch = selectedType === 'all' || event.event_type === selectedType;
    const formatMatch = selectedFormat === 'all' || event.event_format === selectedFormat;
    const isFutureEvent = isFuture(parseEventDate(event.event_date));
    return typeMatch && formatMatch && isFutureEvent;
  });

  const eventTypeIcons = {
    workshop: BookOpen,
    lecture: Sparkles,
    ritual: Church,
    ceremony: Church,
    gathering: Users
  };

  const eventTypeColors = {
    workshop: 'bg-blue-100 text-blue-800',
    lecture: 'bg-purple-100 text-purple-800',
    ritual: 'bg-[#C9A227]/20 text-[#C9A227]',
    ceremony: 'bg-[#2D1B4E]/20 text-[#2D1B4E]',
    gathering: 'bg-green-100 text-green-800'
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Calendar className="w-16 h-16 text-[#C9A227] mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
              Upcoming Events
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Join us for workshops, lectures, rituals, and community gatherings
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 bg-white border-b">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center gap-4">
            <Filter className="w-5 h-5 text-[#4A4A4A]" />
            
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-[#4A4A4A] mr-2">Type:</span>
              {['all', 'workshop', 'lecture', 'ritual', 'ceremony', 'gathering'].map(type => (
                <Button
                  key={type}
                  size="sm"
                  variant={selectedType === type ? 'default' : 'outline'}
                  className={selectedType === type ? 'bg-[#2D1B4E]' : ''}
                  onClick={() => setSelectedType(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-[#4A4A4A] mr-2">Format:</span>
              {['all', 'online', 'in-person', 'hybrid'].map(format => (
                <Button
                  key={format}
                  size="sm"
                  variant={selectedFormat === format ? 'default' : 'outline'}
                  className={selectedFormat === format ? 'bg-[#C9A227] text-[#2D1B4E]' : ''}
                  onClick={() => setSelectedFormat(format)}
                >
                  {format.charAt(0).toUpperCase() + format.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D1B4E] mx-auto"></div>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-[#4A4A4A]">No upcoming events match your filters</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => {
                const TypeIcon = eventTypeIcons[event.event_type] || Sparkles;
                const hasUserRSVPd = hasRSVPd(event.id);

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedEvent(event)}>
                      {event.image_url && (
                        <div 
                          className="h-48 bg-cover bg-center rounded-t-xl"
                          style={{ backgroundImage: `url(${event.image_url})` }}
                        />
                      )}
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <Badge className={eventTypeColors[event.event_type]}>
                            <TypeIcon className="w-3 h-3 mr-1" />
                            {event.event_type}
                          </Badge>
                          {hasUserRSVPd && (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              RSVP'd
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl text-[#2D1B4E]">
                          {event.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-[#4A4A4A] line-clamp-3">
                          {event.description}
                        </p>

                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-[#4A4A4A]">
                            <Calendar className="w-4 h-4" />
                            {formatEventDate(event.event_date, 'MMMM d, yyyy')}
                          </div>
                          <div className="flex items-center gap-2 text-[#4A4A4A]">
                            <Clock className="w-4 h-4" />
                            {formatEventTime(event.event_date)}
                          </div>
                          {event.event_format === 'online' && event.meeting_link && (
                            <div className="flex items-center gap-2 text-[#4A4A4A]">
                              <Video className="w-4 h-4" />
                              Online Event
                            </div>
                          )}
                          {event.event_format === 'in-person' && event.location && (
                            <div className="flex items-center gap-2 text-[#4A4A4A]">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </div>
                          )}
                          {event.event_format === 'hybrid' && (
                            <div className="flex items-center gap-2 text-[#4A4A4A]">
                              <Users className="w-4 h-4" />
                              In-Person & Online
                            </div>
                          )}
                        </div>

                        {hasUserRSVPd ? (
                          <Button
                            variant="outline"
                            className="w-full border-red-300 text-red-600 hover:bg-red-50"
                            onClick={(e) => { e.stopPropagation(); handleCancelRSVP(event.id); }}
                            disabled={cancelRSVPMutation.isPending}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Cancel RSVP
                          </Button>
                        ) : (
                          <Button
                            className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
                            onClick={(e) => { e.stopPropagation(); handleRSVP(event.id); }}
                            disabled={createRSVPMutation.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            RSVP
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <EventDetailDialog
        event={selectedEvent}
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        isAdmin={currentUser?.role === 'admin'}
        onEdit={(evt) => { setSelectedEvent(null); setEditingEvent(evt); }}
        hasRSVPd={selectedEvent ? hasRSVPd(selectedEvent.id) : false}
        onRSVP={(id) => { handleRSVP(id); setSelectedEvent(null); }}
        onCancelRSVP={(id) => { handleCancelRSVP(id); setSelectedEvent(null); }}
        rsvpLoading={createRSVPMutation.isPending || cancelRSVPMutation.isPending}
      />

      <EventEditDialog
        event={editingEvent}
        open={!!editingEvent}
        onClose={() => setEditingEvent(null)}
      />
    </div>
  );
}