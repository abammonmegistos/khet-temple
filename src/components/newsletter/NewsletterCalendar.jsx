import React from 'react';
import { Textarea } from "@/components/ui/textarea";
import { motion } from 'framer-motion';

export default function NewsletterCalendar({ data, onChange, editing }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.5 }}
      className="py-10 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[var(--tk-blue)] tk-subheading text-sm tracking-widest mb-1">CALENDAR</p>
          <h2 className="text-3xl text-[var(--tk-blue)] tk-heading">This Month's Schedule</h2>
          <div className="h-1 w-16 mx-auto tk-accent-gradient rounded-full mt-3" />
        </div>

        {editing ? (
          <div className="tk-no-print">
            <Textarea
              placeholder="Add calendar notes, special dates, and scheduling info..."
              value={data.calendar_notes || ''}
              onChange={(e) => onChange({ ...data, calendar_notes: e.target.value })}
              className="min-h-[150px] tk-body"
            />
          </div>
        ) : (
          <div className="bg-[var(--tk-blue)]/5 rounded-xl p-6">
            <p className="text-gray-700 tk-body whitespace-pre-wrap leading-relaxed">
              {data.calendar_notes || 'No calendar notes for this month.'}
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
}