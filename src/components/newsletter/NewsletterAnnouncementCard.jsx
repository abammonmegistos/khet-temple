import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Bell, X } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function NewsletterAnnouncementCard({ announcement, index, onUpdate, onRemove, editable }) {
  if (!editable) {
    return (
      <div className="flex items-start gap-4 p-4 bg-[#FAF8F5] rounded-lg">
        <div className="w-8 h-8 bg-[#C9A227]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
          <Bell className="w-4 h-4 text-[#C9A227]" />
        </div>
        <div>
          <h4 className="font-semibold text-[#2D1B4E] mb-1">{announcement.title}</h4>
          <p className="text-sm text-[#4A4A4A] leading-relaxed">{announcement.body}</p>
        </div>
      </div>
    );
  }

  return (
    <Card className="border border-dashed border-[#C9A227]/40 bg-white">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <span className="text-xs font-medium text-[#C9A227]">Announcement {index + 1}</span>
          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => onRemove(index)}>
            <X className="w-4 h-4 text-red-400" />
          </Button>
        </div>
        <Input placeholder="Announcement title" value={announcement.title || ''} onChange={(e) => onUpdate(index, { ...announcement, title: e.target.value })} />
        <Textarea placeholder="Details" value={announcement.body || ''} onChange={(e) => onUpdate(index, { ...announcement, body: e.target.value })} className="h-20" />
      </CardContent>
    </Card>
  );
}