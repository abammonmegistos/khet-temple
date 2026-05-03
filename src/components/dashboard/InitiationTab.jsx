import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Skull, Calendar, Download, Video, Lock, Clock, 
  BookOpen, FileText, Flame, Eye
} from 'lucide-react';
import { isPast, isFuture } from 'date-fns';
import { parseEventDate, formatEventDateTime } from '../utils/formatEventDate';
import InitiationEventDetailDialog from '../events/InitiationEventDetailDialog';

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
  reference: 'Reference Material'
};

const cycleInfo = {
  nigredo: {
    name: 'Nigredo',
    subtitle: 'The Blackening — First Stage of the Great Work',
    description: 'You are in the First Stage of the Initiation Cycle. Below you will find the calendar of upcoming rites and ceremonies, along with all required ritual instructions and reading materials.',
    gradient: 'from-[#1a1a2e] to-[#2D1B4E]',
    textColor: 'text-white',
    subTextColor: 'text-white/60',
    bodyTextColor: 'text-white/70',
    iconBg: 'bg-white/10',
  },
  albedo: {
    name: 'Albedo',
    subtitle: 'The Whitening — Second Stage of the Great Work',
    description: 'You are in the Second Stage of the Initiation Cycle. Below you will find the calendar of upcoming rites and ceremonies, along with all required ritual instructions and reading materials.',
    gradient: 'from-[#E8E4F0] to-[#C9BEDC]',
    textColor: 'text-[#2D1B4E]',
    subTextColor: 'text-[#2D1B4E]/60',
    bodyTextColor: 'text-[#2D1B4E]/75',
    iconBg: 'bg-[#2D1B4E]/10',
  },
  citrinitas: {
    name: 'Citrinitas',
    subtitle: 'The Yellowing — Third Stage of the Great Work',
    description: 'You are in the Third Stage of the Initiation Cycle. Below you will find the calendar of upcoming rites and ceremonies, along with all required ritual instructions and reading materials.',
    gradient: 'from-[#F4E5A1] to-[#E8C547]',
    textColor: 'text-[#2D1B4E]',
    subTextColor: 'text-[#2D1B4E]/60',
    bodyTextColor: 'text-[#2D1B4E]/75',
    iconBg: 'bg-[#2D1B4E]/10',
  },
  rubedo: {
    name: 'Rubedo',
    subtitle: 'The Reddening — Final Stage of the Great Work',
    description: 'You are in the Final Stage of the Initiation Cycle. Below you will find the calendar of upcoming rites and ceremonies, along with all required ritual instructions and reading materials.',
    gradient: 'from-[#8B1A1A] to-[#C9302C]',
    textColor: 'text-white',
    subTextColor: 'text-white/60',
    bodyTextColor: 'text-white/70',
    iconBg: 'bg-white/10',
  },
};

export default function InitiationTab({ membership }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const statusKey = membership?.nigredo_status === 'approved' ? 'nigredo' : membership?.nigredo_status;
  const info = cycleInfo[statusKey] || cycleInfo.nigredo;
  const cycle = 'nigredo';

  const { data: events = [] } = useQuery({
    queryKey: ['initiation-events', cycle],
    queryFn: () => base44.entities.InitiationEvent.filter({ cycle, is_active: true }, 'event_date'),
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['initiation-documents', cycle],
    queryFn: () => base44.entities.InitiationDocument.filter({ cycle, is_active: true }, 'sort_order'),
  });

  const upcomingEvents = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const pastEvents = events.filter(e => isPast(parseEventDate(e.event_date)));

  return (
    <div className="space-y-8">
      {/* Initiation Header */}
      <Card className={`bg-gradient-to-r ${info.gradient} ${info.textColor} overflow-hidden border-0`}>
        <CardContent className="p-8 relative">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-12 h-12 ${info.iconBg} rounded-xl flex items-center justify-center`}>
                <Skull className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-serif">{info.name}</h2>
                <p className={`${info.subTextColor} text-sm`}>{info.subtitle}</p>
              </div>
            </div>
            <p className={`${info.bodyTextColor} text-sm max-w-xl mt-4`}>
              {info.description}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Events Calendar */}
      <div>
        <h3 className="text-xl font-serif text-[#2D1B4E] mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#C9A227]" />
          Upcoming Schedule
        </h3>
        {upcomingEvents.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-[#4A4A4A]">No upcoming events scheduled</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {upcomingEvents.map((event) => {
              const Icon = eventTypeIcons[event.event_type] || Calendar;
              return (
                <Card key={event.id} className="border-l-4 border-l-[#2D1B4E] cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-5 h-5 text-[#2D1B4E]" />
                        </div>
                        <div>
                          <h4 className="font-medium text-[#2D1B4E]">{event.title}</h4>
                          {event.description && (
                            <p className="text-sm text-[#4A4A4A] mt-1">{event.description}</p>
                          )}
                          <div className="flex items-center gap-3 mt-2 flex-wrap">
                            <Badge variant="outline" className="text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {formatEventDateTime(event.event_date, 'EEEE, MMM d, yyyy — h:mm a')}
                            </Badge>
                            <Badge className="bg-[#2D1B4E]/10 text-[#2D1B4E] text-xs">
                              {event.event_type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {event.zoom_link && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 flex-shrink-0" onClick={(e) => { e.stopPropagation(); window.open(event.zoom_link, '_blank'); }}>
                          <Video className="w-4 h-4 mr-1" />
                          Join Meeting
                        </Button>
                      )}
                    </div>
                    {event.zoom_passcode && (
                      <div className="mt-3 ml-14 text-xs text-[#4A4A4A] flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        Passcode: <code className="bg-gray-100 px-1.5 py-0.5 rounded">{event.zoom_passcode}</code>
                      </div>
                    )}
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
          <h3 className="text-lg font-serif text-[#4A4A4A] mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Past Events
          </h3>
          <div className="space-y-2 opacity-70">
            {pastEvents.map((event) => (
              <Card key={event.id} className="bg-gray-50 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-[#2D1B4E] text-sm">{event.title}</h4>
                    <p className="text-xs text-[#4A4A4A]">
                      {formatEventDateTime(event.event_date, 'MMM d, yyyy — h:mm a')}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs text-gray-500">Completed</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Ritual Instructions & Documents */}
      <div>
        <h3 className="text-xl font-serif text-[#2D1B4E] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#C9A227]" />
          Ritual Instructions & Materials
        </h3>
        {documents.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-[#4A4A4A]">No documents published yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {documents.map((doc) => (
              <Card key={doc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-[#C9A227]" />
                      </div>
                      <div>
                        <h4 className="font-medium text-[#2D1B4E]">{doc.title}</h4>
                        {doc.description && (
                          <p className="text-sm text-[#4A4A4A] mt-1">{doc.description}</p>
                        )}
                        <Badge variant="outline" className="text-xs mt-2">
                          {docTypeLabels[doc.doc_type] || doc.doc_type}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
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

      <InitiationEventDetailDialog
        event={selectedEvent}
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}