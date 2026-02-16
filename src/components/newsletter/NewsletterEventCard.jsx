import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ImagePlus, X } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';

export default function NewsletterEventCard({ event, index, onUpdate, onRemove, editable }) {
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onUpdate(index, { ...event, image_url: file_url });
  };

  if (!editable) {
    return (
      <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
        {event.image_url && (
          <div className="h-48 overflow-hidden">
            <img src={event.image_url} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-[#C9A227] text-sm mb-2">
            <Calendar className="w-4 h-4" />
            <span>{event.date}</span>
          </div>
          <h4 className="text-lg font-serif text-[#2D1B4E] mb-2">{event.title}</h4>
          <p className="text-sm text-[#4A4A4A] leading-relaxed">{event.description}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-dashed border-[#C9A227]/40 bg-white">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <span className="text-xs font-medium text-[#C9A227]">Event {index + 1}</span>
          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => onRemove(index)}>
            <X className="w-4 h-4 text-red-400" />
          </Button>
        </div>
        <Input placeholder="Event title" value={event.title || ''} onChange={(e) => onUpdate(index, { ...event, title: e.target.value })} />
        <Input placeholder="Date (e.g. March 15, 2026)" value={event.date || ''} onChange={(e) => onUpdate(index, { ...event, date: e.target.value })} />
        <Textarea placeholder="Event description" value={event.description || ''} onChange={(e) => onUpdate(index, { ...event, description: e.target.value })} className="h-20" />
        <div>
          {event.image_url ? (
            <div className="relative">
              <img src={event.image_url} alt="" className="w-full h-32 object-cover rounded-lg" />
              <Button size="icon" variant="destructive" className="absolute top-1 right-1 h-6 w-6" onClick={() => onUpdate(index, { ...event, image_url: '' })}>
                <X className="w-3 h-3" />
              </Button>
            </div>
          ) : (
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[#4A4A4A] hover:text-[#C9A227] transition-colors">
              <ImagePlus className="w-4 h-4" />
              Upload event image
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          )}
        </div>
      </CardContent>
    </Card>
  );
}