import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from 'lucide-react';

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
    <div>
      <div className="mb-6">
        <p className="text-[#2697ff] tk-subheading text-xs tracking-widest mb-1 uppercase">News</p>
        <h2 className="text-2xl text-[#1a1a1a] tk-heading">Announcements</h2>
        <div className="h-1 w-12 tk-accent-gradient rounded-full mt-2" />
      </div>

      {editing ? (
        <div className="space-y-4 tk-no-print">
          {announcements.map((a, i) => (
            <div key={i} className="p-4 border border-[#d4cfc5] rounded-lg space-y-2 bg-[#e8e4dc]">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Announcement title"
                  value={a.title}
                  onChange={(e) => updateAnnouncement(i, 'title', e.target.value)}
                  className="tk-subheading bg-[#f1eee7] border-[#d4cfc5]"
                />
                <Button variant="ghost" size="icon" onClick={() => removeAnnouncement(i)} className="text-red-500 hover:text-red-700 flex-shrink-0">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Textarea
                placeholder="Announcement details..."
                value={a.body}
                onChange={(e) => updateAnnouncement(i, 'body', e.target.value)}
                className="tk-body bg-[#f1eee7] border-[#d4cfc5]"
              />
            </div>
          ))}
          <Button variant="outline" onClick={addAnnouncement} className="w-full border-dashed border-[#d4cfc5]">
            <Plus className="w-4 h-4 mr-2" /> Add Announcement
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {announcements.length === 0 ? (
            <p className="text-[#6b6b6b] tk-body">No announcements this month.</p>
          ) : announcements.map((a, i) => (
            <div key={i} className="border-l-4 border-[#fffd7e] pl-4 py-1">
              <h3 className="text-base text-[#2697ff] tk-subheading font-semibold">{a.title}</h3>
              <p className="text-[#2a2a2a] tk-body mt-1 whitespace-pre-wrap text-sm">{a.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}