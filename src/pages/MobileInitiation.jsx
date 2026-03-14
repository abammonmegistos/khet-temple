import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MobileHeader from '../components/mobile/MobileHeader';
import { 
  Skull, Calendar, Download, Video, Lock, Clock, 
  FileText, Flame, BookOpen, Eye
} from 'lucide-react';
import { isPast, isFuture } from 'date-fns';
import { parseEventDate, formatEventDateTime } from '../components/utils/formatEventDate';

const eventTypeIcons = {
  ritual: Flame,
  lecture: BookOpen,
  meditation: Eye,
  ceremony: Skull,
  meeting: Calendar
};

const docTypeLabels = {
  ritual_instruction: 'Ritual Instructions',
  reading: 'Required Reading',
  meditation_guide: 'Meditation Guide',
  reference: 'Reference'
};

export default function MobileInitiation() {
  const { user, membership } = useOutletContext();

  const { data: events = [] } = useQuery({
    queryKey: ['mobile-initiation-events'],
    queryFn: () => base44.entities.InitiationEvent.filter({ cycle: 'nigredo', is_active: true }, 'event_date'),
    enabled: !!membership && membership.nigredo_status === 'approved',
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['mobile-initiation-docs'],
    queryFn: () => base44.entities.InitiationDocument.filter({ cycle: 'nigredo', is_active: true }, 'sort_order'),
    enabled: !!membership && membership.nigredo_status === 'approved',
  });

  const upcomingEvents = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const pastEvents = events.filter(e => isPast(parseEventDate(e.event_date)));

  if (!membership || membership.nigredo_status !== 'approved') {
    return (
      <>
        <MobileHeader title="Initiation" subtitle="Nigredo Cycle" />
        <div className="p-4 flex items-center justify-center min-h-[60vh]">
          <Card>
            <CardContent className="p-6 text-center">
              <Skull className="w-10 h-10 text-[#4A4A4A] mx-auto mb-3" />
              <p className="text-sm text-[#4A4A4A]">You are not currently enrolled in an initiation cycle.</p>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title="Nigredo" subtitle="Initiation Cycle" />

      <div className="p-4 space-y-5">
        {/* Cycle Header */}
        <Card className="bg-gradient-to-r from-[#1a1a2e] to-[#2D1B4E] text-white overflow-hidden">
          <CardContent className="p-5 relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-center gap-3 relative">
              <Skull className="w-8 h-8 flex-shrink-0" />
              <div>
                <h2 className="text-lg font-serif">The Blackening</h2>
                <p className="text-white/60 text-xs mt-0.5">First Stage of the Great Work</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <div>
          <h3 className="font-serif text-[#2D1B4E] text-base mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#C9A227]" />
            Upcoming Schedule
          </h3>
          {upcomingEvents.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-[#4A4A4A]">No upcoming events</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {upcomingEvents.map((event) => {
                const Icon = eventTypeIcons[event.event_type] || Calendar;
                return (
                  <Card key={event.id} className="border-l-4 border-l-[#2D1B4E]">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[#2D1B4E]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-[#2D1B4E] text-sm">{event.title}</h4>
                          {event.description && (
                            <p className="text-xs text-[#4A4A4A] mt-1 line-clamp-2">{event.description}</p>
                          )}
                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <Badge variant="outline" className="text-[10px]">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatEventDateTime(event.event_date, 'EEE, MMM d · h:mm a')}
                            </Badge>
                            <Badge className="bg-[#2D1B4E]/10 text-[#2D1B4E] text-[10px]">
                              {event.event_type}
                            </Badge>
                          </div>
                          {event.zoom_link && (
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 mt-3 w-full"
                              onClick={() => window.open(event.zoom_link, '_blank')}
                            >
                              <Video className="w-4 h-4 mr-1" />
                              Join Zoom Meeting
                            </Button>
                          )}
                          {event.zoom_passcode && (
                            <p className="text-[10px] text-[#4A4A4A] mt-1 flex items-center gap-1">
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
            <h3 className="font-serif text-[#4A4A4A] text-sm mb-2 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              Past Events
            </h3>
            <div className="space-y-1.5 opacity-70">
              {pastEvents.map((event) => (
                <Card key={event.id} className="bg-gray-50">
                  <CardContent className="p-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#2D1B4E]">{event.title}</p>
                      <p className="text-[10px] text-[#4A4A4A]">
                        {formatEventDateTime(event.event_date, 'MMM d, yyyy · h:mm a')}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-[10px] text-gray-500">Done</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Ritual Documents */}
        <div>
          <h3 className="font-serif text-[#2D1B4E] text-base mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#C9A227]" />
            Ritual Instructions & Materials
          </h3>
          {documents.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <FileText className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-[#4A4A4A]">No documents published yet</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <Card key={doc.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-[#C9A227]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-[#2D1B4E] text-sm">{doc.title}</h4>
                        {doc.description && (
                          <p className="text-xs text-[#4A4A4A] mt-0.5 line-clamp-1">{doc.description}</p>
                        )}
                        <Badge variant="outline" className="text-[10px] mt-1">
                          {docTypeLabels[doc.doc_type] || doc.doc_type}
                        </Badge>
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        className="flex-shrink-0"
                        onClick={() => window.open(doc.file_url, '_blank')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}