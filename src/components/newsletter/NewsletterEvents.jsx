import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Sparkles, BookOpen, Landmark, Users } from 'lucide-react';
import { format, isFuture } from 'date-fns';
import { motion } from 'framer-motion';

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
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.2 }}
      className="py-10 px-6 bg-[var(--tk-blue)]/5"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[var(--tk-blue)] tk-subheading text-sm tracking-widest mb-1">UPCOMING</p>
          <h2 className="text-3xl text-[var(--tk-blue)] tk-heading">Events & Gatherings</h2>
          <div className="h-1 w-16 mx-auto tk-accent-gradient rounded-full mt-3" />
        </div>

        {upcoming.length === 0 ? (
          <p className="text-center text-gray-500 tk-body py-8">No upcoming events at this time.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {upcoming.map((event, i) => {
              const Icon = eventTypeIcons[event.event_type] || Sparkles;
              return (
                <Card key={event.id} className="border-none shadow-md hover:shadow-lg hover:-translate-y-1 transition-all">
                  <CardContent className="p-5">
                    {event.image_url && (
                      <img src={event.image_url} alt="" className="w-full h-32 object-cover rounded-lg mb-3" />
                    )}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[var(--tk-blue)] rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[var(--tk-yellow)]" />
                      </div>
                      <div>
                        <Badge className="bg-[var(--tk-yellow)]/20 text-[var(--tk-blue)] text-xs mb-1">{event.event_type}</Badge>
                        <h3 className="text-lg text-[var(--tk-blue)] tk-heading">{event.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-gray-500 text-sm mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {format(new Date(event.event_date), 'MMM d, yyyy')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {format(new Date(event.event_date), 'h:mm a')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </motion.section>
  );
}