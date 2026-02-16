import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Sparkles, BookOpen, Landmark, Users } from 'lucide-react';
import { format, isFuture } from 'date-fns';

const eventTypeIcons = {
  workshop: BookOpen,
  lecture: Sparkles,
  ritual: Landmark,
  ceremony: Landmark,
  gathering: Users
};

export default function NewsletterEvents({ events = [] }) {
  const upcoming = events
    .filter(e => isFuture(new Date(e.event_date)))
    .slice(0, 6);

  return (
    <div>
      <div className="mb-6">
        <p className="text-[#2697ff] tk-subheading text-xs tracking-widest mb-1 uppercase">Upcoming</p>
        <h2 className="text-2xl text-[#1a1a1a] tk-heading">Events & Gatherings</h2>
        <div className="h-1 w-12 tk-accent-gradient rounded-full mt-2" />
      </div>

      {upcoming.length === 0 ? (
        <p className="text-[#6b6b6b] tk-body py-4">No upcoming events at this time.</p>
      ) : (
        <div className="space-y-3">
          {upcoming.map((event) => {
            const Icon = eventTypeIcons[event.event_type] || Sparkles;
            return (
              <div key={event.id} className="flex items-start gap-3 p-3 bg-[#2697ff]/8 rounded-lg border border-[#2697ff]/15">
                <div className="w-9 h-9 bg-[#2697ff] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#fffd7e]" />
                </div>
                <div className="flex-1 min-w-0">
                  <Badge className="bg-[#fffd7e]/20 text-[#2697ff] text-[10px] mb-1 border-[#fffd7e]/30">{event.event_type}</Badge>
                  <h3 className="text-sm text-[#1a1a1a] tk-heading leading-tight">{event.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-[#6b6b6b] text-xs mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(event.event_date), 'MMM d, yyyy')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {format(new Date(event.event_date), 'h:mm a')}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}