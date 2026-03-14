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

export default function InitiationEventEditDialog({ event, open, onClose }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    title: '', description: '', event_date: '', zoom_link: '', zoom_passcode: '',
    event_type: 'ritual', cycle: 'nigredo', is_active: true
  });

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title || '',
        description: event.description || '',
        event_date: event.event_date ? event.event_date.slice(0, 16) : '',
        zoom_link: event.zoom_link || '',
        zoom_passcode: event.zoom_passcode || '',
        event_type: event.event_type || 'ritual',
        cycle: event.cycle || 'nigredo',
        is_active: event.is_active !== false
      });
    }
  }, [event]);

  const updateMutation = useMutation({
    mutationFn: (data) => base44.entities.InitiationEvent.update(event.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-events'] });
      queryClient.invalidateQueries({ queryKey: ['initiation-events'] });
      onClose();
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(form);
  };

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Initiation Event</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title *</Label>
            <Input value={form.title} onChange={(e) => set('title', e.target.value)} required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Date & Time (PST) *</Label>
              <Input type="datetime-local" value={form.event_date} onChange={(e) => set('event_date', e.target.value)} required />
            </div>
            <div>
              <Label>Event Type</Label>
              <Select value={form.event_type} onValueChange={(v) => set('event_type', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ritual">Ritual</SelectItem>
                  <SelectItem value="lecture">Lecture</SelectItem>
                  <SelectItem value="meditation">Meditation</SelectItem>
                  <SelectItem value="ceremony">Ceremony</SelectItem>
                  <SelectItem value="meeting">Meeting</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Initiation Cycle</Label>
            <Select value={form.cycle} onValueChange={(v) => set('cycle', v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="nigredo">Nigredo</SelectItem>
                <SelectItem value="albedo">Albedo</SelectItem>
                <SelectItem value="citrinitas">Citrinitas</SelectItem>
                <SelectItem value="rubedo">Rubedo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Zoom Link</Label>
            <Input value={form.zoom_link} onChange={(e) => set('zoom_link', e.target.value)} placeholder="https://zoom.us/j/..." />
          </div>
          <div>
            <Label>Zoom Passcode</Label>
            <Input value={form.zoom_passcode} onChange={(e) => set('zoom_passcode', e.target.value)} />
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