import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NewsletterAnnouncements({ data, onChange, editing }) {
  const announcements = data.announcements || [];

  const addAnnouncement = () => {
    onChange({ ...data, announcements: [...announcements, { title: '', body: '' }] });
  };

  const updateAnnouncement = (index, field, value) => {
    const updated = [...announcements];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, announcements: updated });
  };

  const removeAnnouncement = (index) => {
    onChange({ ...data, announcements: announcements.filter((_, i) => i !== index) });
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.3 }}
      className="py-10 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[var(--tk-blue)] tk-subheading text-sm tracking-widest mb-1">NEWS</p>
          <h2 className="text-3xl text-[var(--tk-blue)] tk-heading">Announcements</h2>
          <div className="h-1 w-16 mx-auto tk-accent-gradient rounded-full mt-3" />
        </div>

        {editing ? (
          <div className="space-y-4 tk-no-print">
            {announcements.map((a, i) => (
              <div key={i} className="p-4 border border-[var(--tk-blue)]/20 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Announcement title"
                    value={a.title}
                    onChange={(e) => updateAnnouncement(i, 'title', e.target.value)}
                    className="tk-subheading"
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeAnnouncement(i)} className="text-red-500 hover:text-red-700 flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Announcement details..."
                  value={a.body}
                  onChange={(e) => updateAnnouncement(i, 'body', e.target.value)}
                  className="tk-body"
                />
              </div>
            ))}
            <Button variant="outline" onClick={addAnnouncement} className="w-full border-dashed border-[var(--tk-blue)]/30">
              <Plus className="w-4 h-4 mr-2" /> Add Announcement
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {announcements.length === 0 ? (
              <p className="text-center text-gray-500 tk-body">No announcements this month.</p>
            ) : announcements.map((a, i) => (
              <div key={i} className="border-l-4 border-[var(--tk-yellow)] pl-5 py-2">
                <h3 className="text-lg text-[var(--tk-blue)] tk-subheading font-semibold">{a.title}</h3>
                <p className="text-gray-700 tk-body mt-1 whitespace-pre-wrap">{a.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}