import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from 'sonner';

export default function InitiationDocEditDialog({ doc, open, onClose }) {
  const [form, setForm] = useState({
    title: '', description: '', doc_type: 'ritual_instruction', cycle: 'nigredo', sort_order: 0
  });
  const [newFile, setNewFile] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (doc) {
      setForm({
        title: doc.title || '',
        description: doc.description || '',
        doc_type: doc.doc_type || 'ritual_instruction',
        cycle: doc.cycle || 'nigredo',
        sort_order: doc.sort_order || 0,
      });
      setNewFile(null);
    }
  }, [doc]);

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      let updateData = { ...data };
      if (newFile) {
        const { file_url } = await base44.integrations.Core.UploadFile({ file: newFile });
        updateData.file_url = file_url;
      }
      await base44.entities.InitiationDocument.update(doc.id, updateData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-initiation-docs'] });
      queryClient.invalidateQueries({ queryKey: ['initiation-documents'] });
      toast.success('Document updated');
      onClose();
    },
    onError: () => toast.error('Failed to update document'),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(form);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader><DialogTitle>Edit Document</DialogTitle></DialogHeader>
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
          <div><Label>Replace File (optional)</Label><Input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setNewFile(e.target.files?.[0] || null)} /></div>
          <Button type="submit" className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F]" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}