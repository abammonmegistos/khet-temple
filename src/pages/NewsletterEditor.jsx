import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit, Eye, Save, Plus, FileText, Printer } from 'lucide-react';
import NewsletterHeader from '../components/newsletter/NewsletterHeader';
import NewsletterReflection from '../components/newsletter/NewsletterReflection';
import NewsletterEvents from '../components/newsletter/NewsletterEvents';
import NewsletterAnnouncements from '../components/newsletter/NewsletterAnnouncements';
import NewsletterHighlights from '../components/newsletter/NewsletterHighlights';
import NewsletterCalendar from '../components/newsletter/NewsletterCalendar';

const currentMonth = new Date().toLocaleString('default', { month: 'long' });
const currentYear = new Date().getFullYear();

const emptyNewsletter = {
  month: currentMonth,
  year: currentYear,
  reflection_title: '',
  reflection_body: '',
  reflection_image_url: '',
  announcements: [],
  community_highlights: [],
  calendar_notes: '',
  status: 'draft'
};

export default function NewsletterEditor() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(true);
  const [selectedId, setSelectedId] = useState('new');
  const [formData, setFormData] = useState(emptyNewsletter);
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => { window.location.href = '/'; });
  }, []);

  const { data: newsletters = [] } = useQuery({
    queryKey: ['newsletters-admin'],
    queryFn: () => base44.entities.Newsletter.list('-created_date'),
    enabled: !!user,
  });

  const { data: events = [] } = useQuery({
    queryKey: ['events-newsletter'],
    queryFn: () => base44.entities.Event.list('-event_date'),
    enabled: !!user,
  });

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      if (selectedId === 'new') {
        const created = await base44.entities.Newsletter.create(data);
        setSelectedId(created.id);
        return created;
      }
      return base44.entities.Newsletter.update(selectedId, data);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['newsletters-admin'] }),
  });

  const handleSelectNewsletter = (id) => {
    setSelectedId(id);
    if (id === 'new') {
      setFormData(emptyNewsletter);
    } else {
      const nl = newsletters.find(n => n.id === id);
      if (nl) setFormData(nl);
    }
  };

  if (!user || (user && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center tk-page bg-[#f1eee7]">
        <p className="text-[#3a3a3a] tk-body">Admin access required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1eee7] tk-page">
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-[#f1eee7] border-b border-[#d4cfc5] shadow-sm tk-no-print">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <Select value={selectedId} onValueChange={handleSelectNewsletter}>
            <SelectTrigger className="w-56 bg-[#f1eee7] border-[#d4cfc5]">
              <SelectValue placeholder="Select newsletter..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">
                <span className="flex items-center gap-2"><Plus className="w-4 h-4" /> New Newsletter</span>
              </SelectItem>
              {newsletters.map(nl => (
                <SelectItem key={nl.id} value={nl.id}>
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {nl.month} {nl.year}
                    {nl.status === 'published' && <Badge className="ml-1 text-xs bg-green-100 text-green-700">Published</Badge>}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2 ml-auto">
            <Button
              variant={editing ? "default" : "outline"}
              size="sm"
              onClick={() => setEditing(true)}
              className={editing ? "bg-[#2697ff] text-white" : ""}
            >
              <Edit className="w-4 h-4 mr-1" /> Edit
            </Button>
            <Button
              variant={!editing ? "default" : "outline"}
              size="sm"
              onClick={() => setEditing(false)}
              className={!editing ? "bg-[#2697ff] text-white" : ""}
            >
              <Eye className="w-4 h-4 mr-1" /> Preview
            </Button>
            <Button
              size="sm"
              onClick={() => saveMutation.mutate(formData)}
              disabled={saveMutation.isPending}
              className="bg-[#fffd7e] hover:bg-[#e8e670] text-[#1a1a1a]"
            >
              <Save className="w-4 h-4 mr-1" /> {saveMutation.isPending ? 'Saving...' : 'Save'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setEditing(false);
                setTimeout(() => window.print(), 300);
              }}
            >
              <Printer className="w-4 h-4 mr-1" /> Print
            </Button>
            {formData.status === 'draft' && selectedId !== 'new' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const updated = { ...formData, status: 'published', published_date: new Date().toISOString().split('T')[0] };
                  setFormData(updated);
                  saveMutation.mutate(updated);
                }}
                className="border-green-500 text-green-700 hover:bg-green-50"
              >
                Publish
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Newsletter Header Banner */}
      <NewsletterHeader data={formData} onChange={setFormData} editing={editing} />

      {/* Two-Column Body */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column: Reflection + Announcements */}
          <div className="space-y-8">
            <NewsletterReflection data={formData} onChange={setFormData} editing={editing} />
            <NewsletterAnnouncements data={formData} onChange={setFormData} editing={editing} />
          </div>
          {/* Right Column: Events + Calendar + Highlights */}
          <div className="space-y-8">
            <NewsletterEvents events={events} />
            <NewsletterCalendar data={formData} onChange={setFormData} editing={editing} />
            <NewsletterHighlights data={formData} onChange={setFormData} editing={editing} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="py-8 px-6 tk-gradient text-center">
        <p className="text-[#fffd7e] tk-subheading text-sm tracking-widest mb-1">TEMPLE KHET</p>
        <p className="text-white/70 tk-body text-sm">The Adept's College of Magicians</p>
        <div className="h-0.5 w-12 mx-auto tk-accent-gradient rounded-full mt-3" />
      </div>
    </div>
  );
}