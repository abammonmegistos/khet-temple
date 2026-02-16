import React from 'react';
import { Textarea } from "@/components/ui/textarea";

export default function NewsletterCalendar({ data, onChange, editing }) {
  return (
    <div>
      <div className="mb-6">
        <p className="text-[#2697ff] tk-subheading text-xs tracking-widest mb-1 uppercase">Calendar</p>
        <h2 className="text-2xl text-[#1a1a1a] tk-heading">This Month's Schedule</h2>
        <div className="h-1 w-12 tk-accent-gradient rounded-full mt-2" />
      </div>

      {editing ? (
        <div className="tk-no-print">
          <Textarea
            placeholder="Add calendar notes, special dates, and scheduling info..."
            value={data.calendar_notes || ''}
            onChange={(e) => onChange({ ...data, calendar_notes: e.target.value })}
            className="min-h-[150px] tk-body bg-[#f1eee7] border-[#d4cfc5]"
          />
        </div>
      ) : (
        <div className="bg-[#e8e4dc] rounded-lg p-5 border border-[#d4cfc5]">
          <p className="text-[#2a2a2a] tk-body whitespace-pre-wrap leading-relaxed text-sm">
            {data.calendar_notes || 'No calendar notes for this month.'}
          </p>
        </div>
      )}
    </div>
  );
}