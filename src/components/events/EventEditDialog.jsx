import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function EventEditDialog({ event, open, onClose }) {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    title: '', description: '', event_type: 'lecture', event_format: 'online',
    event_date: '', location: '', meeting_link: '', capacity: '', image_url: ''
  });

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || '',
        description: event.description || '',
        event_type: event.event_type || 'lecture',
        event_format: event.event_format || 'online',
        event_date: event.event_date ? event.event_date.slice(0, 16) : '',
        location: event.location || '',
        meeting_link: event.meeting_link || '',
        capacity: event.capacity || '',
        image_url: event.image_url || ''
      });
    }
  }, [event]);

  const updateMutation = useMutation({
    mutationFn: (data) => base44.entities.Event.update(event.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      onClose();
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (data.capacity) data.capacity = parseInt(data.capacity);
    else delete data.capacity;
    updateMutation.mutate(data);
  };

  const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Event</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title *</Label>
            <Input value={formData.title} onChange={(e) => set('title', e.target.value)} required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={formData.description} onChange={(e) => set('description', e.target.value)} rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Event Type *</Label>
              <Select value={formData.event_type} onValueChange={(v) => set('event_type', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="workshop">Workshop</SelectItem>
                  <SelectItem value="lecture">Lecture</SelectItem>
                  <SelectItem value="ritual">Ritual</SelectItem>
                  <SelectItem value="ceremony">Ceremony</SelectItem>
                  <SelectItem value="gathering">Gathering</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Format *</Label>
              <Select value={formData.event_format} onValueChange={(v) => set('event_format', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="in-person">In-Person</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Date & Time (PST) *</Label>
            <Input type="datetime-local" value={formData.event_date} onChange={(e) => set('event_date', e.target.value)} required />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={formData.location} onChange={(e) => set('location', e.target.value)} placeholder="Physical address" />
          </div>
          <div>
            <Label>Meeting Link</Label>
            <Input value={formData.meeting_link} onChange={(e) => set('meeting_link', e.target.value)} placeholder="Zoom, Google Meet, etc." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Capacity</Label>
              <Input type="number" value={formData.capacity} onChange={(e) => set('capacity', e.target.value)} />
            </div>
            <div>
              <Label>Image URL</Label>
              <Input value={formData.image_url} onChange={(e) => set('image_url', e.target.value)} />
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]" disabled={updateMutation.isPending}>
              <Save className="w-4 h-4 mr-2" />Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}