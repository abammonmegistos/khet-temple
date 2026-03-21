import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, FileText, Plus, Trash2, Video, Skull, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import InitiationEventDetailDialog from '../events/InitiationEventDetailDialog';
import InitiationEventEditDialog from '../events/InitiationEventEditDialog';
import InitiationDocEditDialog from './InitiationDocEditDialog';

function EventForm({ onSuccess }) {
  const [form, setForm] = useState({
    title: '', description: '', event_date: '', zoom_link: '', zoom_passcode: '',
    event_type: 'ritual', cycle: 'nigredo'
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (data) => base44.entities.InitiationEvent.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-events'] });
      toast.success('Event created');
      onSuccess?.();
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({ ...form, is_active: true });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} /></div>
      <div className="grid grid-cols-2 gap-4">
        <div><Label>Date & Time</Label><Input type="datetime-local" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} required /></div>
        <div>
          <Label>Event Type</Label>
          <Select value={form.event_type} onValueChange={(v) => setForm({ ...form, event_type: v })}>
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
        <Select value={form.cycle} onValueChange={(v) => setForm({ ...form, cycle: v })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="nigredo">Nigredo</SelectItem>
            <SelectItem value="albedo">Albedo</SelectItem>
            <SelectItem value="citrinitas">Citrinitas</SelectItem>
            <SelectItem value="rubedo">Rubedo</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div><Label>Zoom Link</Label><Input value={form.zoom_link} onChange={(e) => setForm({ ...form, zoom_link: e.target.value })} placeholder="https://zoom.us/j/..." /></div>
      <div><Label>Zoom Passcode</Label><Input value={form.zoom_passcode} onChange={(e) => setForm({ ...form, zoom_passcode: e.target.value })} /></div>
      <Button type="submit" className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F]" disabled={mutation.isPending}>
        {mutation.isPending ? 'Creating...' : 'Create Event'}
      </Button>
    </form>
  );
}

function DocumentForm({ onSuccess }) {
  const [form, setForm] = useState({
    title: '', description: '', doc_type: 'ritual_instruction', cycle: 'nigredo', sort_order: 0
  });
  const [file, setFile] = useState(null);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (data) => {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await base44.entities.InitiationDocument.create({ ...data, file_url, is_active: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-docs'] });
      toast.success('Document uploaded');
      onSuccess?.();
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) { toast.error('Please select a file'); return; }
    mutation.mutate(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} /></div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Document Type</Label>
          <Select value={form.doc_type} onValueChange={(v) => setForm({ ...form, doc_type: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="ritual_instruction">Ritual Instructions</SelectItem>
              <SelectItem value="reading">Required Reading</SelectItem>
              <SelectItem value="meditation_guide">Meditation Guide</SelectItem>
              <SelectItem value="reference">Reference Material</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Initiation Cycle</Label>
          <Select value={form.cycle} onValueChange={(v) => setForm({ ...form, cycle: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="nigredo">Nigredo</SelectItem>
              <SelectItem value="albedo">Albedo</SelectItem>
              <SelectItem value="citrinitas">Citrinitas</SelectItem>
              <SelectItem value="rubedo">Rubedo</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div><Label>Sort Order</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
      <div><Label>PDF File</Label><Input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files[0])} required /></div>
      <Button type="submit" className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F]" disabled={mutation.isPending}>
        {mutation.isPending ? 'Uploading...' : 'Upload Document'}
      </Button>
    </form>
  );
}

export default function InitiationAdmin() {
  const [eventDialogOpen, setEventDialogOpen] = useState(false);
  const [docDialogOpen, setDocDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingDoc, setEditingDoc] = useState(null);
  const queryClient = useQueryClient();

  const { data: events = [] } = useQuery({
    queryKey: ['admin-initiation-events'],
    queryFn: () => base44.entities.InitiationEvent.list('event_date'),
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['admin-initiation-docs'],
    queryFn: () => base44.entities.InitiationDocument.list('sort_order'),
  });

  const deleteEventMutation = useMutation({
    mutationFn: (id) => base44.entities.InitiationEvent.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-events'] });
      toast.success('Event deleted');
    },
  });

  const deleteDocMutation = useMutation({
    mutationFn: (id) => base44.entities.InitiationDocument.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-docs'] });
      toast.success('Document deleted');
    },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-[#2D1B4E] flex items-center gap-2">
          <Skull className="w-6 h-6" />
          Initiation Management
        </h2>
        <p className="text-[#4A4A4A] text-sm mt-1">Manage the calendar and documents for initiation cycles</p>
      </div>

      <Tabs defaultValue="events" className="space-y-6">
        <TabsList className="bg-white">
          <TabsTrigger value="events"><Calendar className="w-4 h-4 mr-2" />Events ({events.length})</TabsTrigger>
          <TabsTrigger value="documents"><FileText className="w-4 h-4 mr-2" />Documents ({documents.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="events">
          <div className="flex justify-end mb-4">
            <Dialog open={eventDialogOpen} onOpenChange={setEventDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2D1B4E] hover:bg-[#1E3A5F]"><Plus className="w-4 h-4 mr-2" />Add Event</Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader><DialogTitle>Create Initiation Event</DialogTitle></DialogHeader>
                <EventForm onSuccess={() => setEventDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
          <div className="space-y-3">
            {events.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><p className="text-[#4A4A4A]">No initiation events yet</p></CardContent></Card>
            ) : events.map((event) => (
              <Card key={event.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-[#2D1B4E]">{event.title}</h3>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-sm text-[#4A4A4A]">
                          {format(new Date(event.event_date), 'MMM d, yyyy — h:mm a')}
                        </span>
                        <Badge variant="outline">{event.event_type}</Badge>
                        <Badge className="bg-[#2D1B4E]/10 text-[#2D1B4E]">{event.cycle}</Badge>
                        {event.zoom_link && <Badge className="bg-blue-100 text-blue-700"><Video className="w-3 h-3 mr-1" />Zoom</Badge>}
                      </div>
                    </div>
                    <Button variant="destructive" size="icon" onClick={(e) => { e.stopPropagation(); deleteEventMutation.mutate(event.id); }}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <div className="flex justify-end mb-4">
            <Dialog open={docDialogOpen} onOpenChange={setDocDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#2D1B4E] hover:bg-[#1E3A5F]"><Plus className="w-4 h-4 mr-2" />Upload Document</Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader><DialogTitle>Upload Initiation Document</DialogTitle></DialogHeader>
                <DocumentForm onSuccess={() => setDocDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
          <div className="space-y-3">
            {documents.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><p className="text-[#4A4A4A]">No initiation documents yet</p></CardContent></Card>
            ) : documents.map((doc) => (
              <Card key={doc.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-[#2D1B4E]">{doc.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{doc.doc_type}</Badge>
                        <Badge className="bg-[#2D1B4E]/10 text-[#2D1B4E]">{doc.cycle}</Badge>
                        <span className="text-xs text-[#4A4A4A]">Order: {doc.sort_order}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => window.open(doc.file_url, '_blank')}>View</Button>
                      <Button variant="outline" size="icon" onClick={() => setEditingDoc(doc)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => deleteDocMutation.mutate(doc.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <InitiationEventDetailDialog
        event={selectedEvent}
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        isAdmin={true}
        onEdit={(evt) => { setSelectedEvent(null); setEditingEvent(evt); }}
      />
      <InitiationEventEditDialog
        event={editingEvent}
        open={!!editingEvent}
        onClose={() => setEditingEvent(null)}
      />
      <InitiationDocEditDialog
        doc={editingDoc}
        open={!!editingDoc}
        onClose={() => setEditingDoc(null)}
      />
    </div>
  );
}