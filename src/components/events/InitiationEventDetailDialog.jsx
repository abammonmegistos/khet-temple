import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, Lock, Flame, BookOpen, Eye, Skull, Pencil } from 'lucide-react';
import { formatEventDateTime } from '../utils/formatEventDate';

const eventTypeIcons = {
  ritual: Flame,
  lecture: BookOpen,
  meditation: Eye,
  ceremony: Skull,
  meeting: Calendar
};

const cycleColors = {
  nigredo: 'bg-gray-900 text-white',
  albedo: 'bg-white text-gray-900 border',
  citrinitas: 'bg-yellow-100 text-yellow-800',
  rubedo: 'bg-red-100 text-red-800'
};

export default function InitiationEventDetailDialog({ event, open, onClose, isAdmin, onEdit }) {
  if (!event) return null;
  const Icon = eventTypeIcons[event.event_type] || Calendar;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge className="bg-[#2D1B4E]/10 text-[#2D1B4E]">
              <Icon className="w-3 h-3 mr-1" />{event.event_type}
            </Badge>
            <Badge className={cycleColors[event.cycle] || 'bg-gray-100'}>
              {event.cycle}
            </Badge>
          </div>
          <DialogTitle className="text-2xl font-serif text-[#2D1B4E]">
            {event.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
            <Clock className="w-4 h-4 text-[#C9A227]" />
            {formatEventDateTime(event.event_date, 'EEEE, MMMM d, yyyy — h:mm a')}
          </div>

          {event.description && (
            <p className="text-sm text-[#4A4A4A] leading-relaxed whitespace-pre-wrap">
              {event.description}
            </p>
          )}

          {event.zoom_link && (
            <div className="space-y-2">
              <a href={event.zoom_link} target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Video className="w-4 h-4 mr-2" />Join Meeting
                </Button>
              </a>
              {event.zoom_passcode && (
                <div className="text-xs text-[#4A4A4A] flex items-center gap-1 justify-center">
                  <Lock className="w-3 h-3" />
                  Passcode: <code className="bg-gray-100 px-1.5 py-0.5 rounded">{event.zoom_passcode}</code>
                </div>
              )}
            </div>
          )}

          {isAdmin && onEdit && (
            <Button variant="outline" className="w-full" onClick={() => onEdit(event)}>
              <Pencil className="w-4 h-4 mr-2" />Edit Event
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}