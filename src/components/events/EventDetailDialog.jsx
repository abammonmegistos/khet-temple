import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Video, Users, CheckCircle, XCircle, Pencil } from 'lucide-react';
import { formatEventDate, formatEventTime } from '../utils/formatEventDate';

const eventTypeColors = {
  workshop: 'bg-blue-100 text-blue-800',
  lecture: 'bg-purple-100 text-purple-800',
  ritual: 'bg-[#C9A227]/20 text-[#C9A227]',
  ceremony: 'bg-[#2D1B4E]/20 text-[#2D1B4E]',
  gathering: 'bg-green-100 text-green-800'
};

export default function EventDetailDialog({ 
  event, open, onClose, isAdmin, onEdit, hasRSVPd, onRSVP, onCancelRSVP, rsvpLoading 
}) {
  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge className={eventTypeColors[event.event_type]}>
              {event.event_type}
            </Badge>
            <Badge variant="outline">{event.event_format}</Badge>
            {hasRSVPd && (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="w-3 h-3 mr-1" />RSVP'd
              </Badge>
            )}
          </div>
          <DialogTitle className="text-2xl font-serif text-[#2D1B4E]">
            {event.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {event.image_url && (
            <img src={event.image_url} alt={event.title} className="w-full h-48 object-cover rounded-lg" />
          )}

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-[#4A4A4A]">
              <Calendar className="w-4 h-4 text-[#C9A227]" />
              {formatEventDate(event.event_date, 'MMMM d, yyyy')}
            </div>
            <div className="flex items-center gap-2 text-[#4A4A4A]">
              <Clock className="w-4 h-4 text-[#C9A227]" />
              {formatEventTime(event.event_date)}
            </div>
          </div>

          {event.location && (
            <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
              <MapPin className="w-4 h-4 text-[#C9A227]" />
              {event.location}
            </div>
          )}

          {event.event_format !== 'in-person' && (
            <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
              <Video className="w-4 h-4 text-[#C9A227]" />
              {event.event_format === 'hybrid' ? 'In-Person & Online' : 'Online Event'}
            </div>
          )}

          {event.capacity && (
            <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
              <Users className="w-4 h-4 text-[#C9A227]" />
              Capacity: {event.capacity}
            </div>
          )}

          {event.description && (
            <p className="text-sm text-[#4A4A4A] leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          )}

          {event.meeting_link && (
            <a href={event.meeting_link} target="_blank" rel="noopener noreferrer" className="block">
              <Button className="w-full bg-[#2D1B4E]">
                <Video className="w-4 h-4 mr-2" />Join Online
              </Button>
            </a>
          )}

          <div className="flex gap-2">
            {hasRSVPd ? (
              <Button
                variant="outline"
                className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                onClick={() => onCancelRSVP(event.id)}
                disabled={rsvpLoading}
              >
                <XCircle className="w-4 h-4 mr-2" />Cancel RSVP
              </Button>
            ) : (
              <Button
                className="flex-1 bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
                onClick={() => onRSVP(event.id)}
                disabled={rsvpLoading}
              >
                <CheckCircle className="w-4 h-4 mr-2" />RSVP
              </Button>
            )}
            {isAdmin && (
              <Button variant="outline" onClick={() => onEdit(event)}>
                <Pencil className="w-4 h-4 mr-2" />Edit
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}