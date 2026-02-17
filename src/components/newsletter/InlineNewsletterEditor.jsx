import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Save, Send, Eye, Plus, ImagePlus, X, ArrowLeft,
  Calendar, Bell, Sparkles, BookOpen, Loader2
} from 'lucide-react';
import NewsletterEventCard from './NewsletterEventCard';
import NewsletterHighlightCard from './NewsletterHighlightCard';
import NewsletterAnnouncementCard from './NewsletterAnnouncementCard';
import { MOON_NAMES, getLunarCycle, formatLunarDate, getCurrentLunarCycle } from './lunarData';

export default function InlineNewsletterEditor({ editId, onBack }) {
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [preview, setPreview] = useState(false);
  const [currentId, setCurrentId] = useState(editId);

  const currentCycle = getCurrentLunarCycle();

  const [newsletter, setNewsletter] = useState({
    title: '',
    month: currentCycle?.moon || 'Snow Moon',
    year: currentCycle?.year || new Date().getFullYear(),
    lunar_cycle_start: currentCycle?.newMoonStart || '',
    lunar_cycle_end: currentCycle?.newMoonEnd || '',
    full_moon_date: currentCycle?.fullMoon || '',
    status: 'draft',
    reflection_title: '',
    reflection_author: 'Dr. Stone',
    reflection_body: '',
    reflection_image_url: '',
    announcements: [],
    events: [],
    highlights: [],
    calendar_notes: '',
    cover_image_url: '',
  });

  const { data: existing } = useQuery({
    queryKey: ['newsletter', currentId],
    queryFn: () => base44.entities.Newsletter.filter({ id: currentId }),
    enabled: !!currentId,
  });

  const { data: calendarEvents = [] } = useQuery({
    queryKey: ['calendar-events-editor'],
    queryFn: () => base44.entities.Event.list('event_date'),
  });

  useEffect(() => {
    if (existing && existing.length > 0) {
      const nl = existing[0];
      setNewsletter({
        ...nl,
        announcements: nl.announcements || [],
        events: nl.events || [],
        highlights: nl.highlights || [],
      });
    }
  }, [existing]);

  const update = (field, value) => setNewsletter(prev => ({ ...prev, [field]: value }));

  const handleCoverUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('cover_image_url', file_url);
  };

  const handleReflectionImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    update('reflection_image_url', file_url);
  };

  const addItem = (field) => {
    const empty = field === 'announcements' ? { title: '', body: '' }
      : field === 'events' ? { title: '', date: '', description: '', image_url: '' }
      : { title: '', body: '', image_url: '' };
    update(field, [...newsletter[field], empty]);
  };

  const updateItem = (field, index, value) => {
    const items = [...newsletter[field]];
    items[index] = value;
    update(field, items);
  };

  const removeItem = (field, index) => {
    update(field, newsletter[field].filter((_, i) => i !== index));
  };

  const handleMoonChange = (moonName) => {
    const cycle = getLunarCycle(moonName, newsletter.year);
    setNewsletter(prev => ({
      ...prev,
      month: moonName,
      lunar_cycle_start: cycle?.newMoonStart || '',
      lunar_cycle_end: cycle?.newMoonEnd || '',
      full_moon_date: cycle?.fullMoon || '',
    }));
  };

  const handleYearChange = (newYear) => {
    const cycle = getLunarCycle(newsletter.month, newYear);
    setNewsletter(prev => ({
      ...prev,
      year: newYear,
      lunar_cycle_start: cycle?.newMoonStart || '',
      lunar_cycle_end: cycle?.newMoonEnd || '',
      full_moon_date: cycle?.fullMoon || '',
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    const data = {
      ...newsletter,
      title: newsletter.title || `${newsletter.month} ${newsletter.year} Newsletter`,
    };
    delete data.id;
    delete data.created_date;
    delete data.updated_date;
    delete data.created_by;

    if (currentId) {
      await base44.entities.Newsletter.update(currentId, data);
    } else {
      const created = await base44.entities.Newsletter.create(data);
      setCurrentId(created.id);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-newsletters'] });
    toast.success('Newsletter saved!');
    setSaving(false);
  };

  const handlePublish = async () => {
    setPublishing(true);
    const data = {
      ...newsletter,
      status: 'published',
      published_date: new Date().toISOString(),
      title: newsletter.title || `${newsletter.month} ${newsletter.year} Newsletter`,
    };
    delete data.id;
    delete data.created_date;
    delete data.updated_date;
    delete data.created_by;

    if (currentId) {
      await base44.entities.Newsletter.update(currentId, data);
    } else {
      const created = await base44.entities.Newsletter.create(data);
      setCurrentId(created.id);
    }
    queryClient.invalidateQueries({ queryKey: ['admin-newsletters'] });
    toast.success('Newsletter published!');
    setPublishing(false);
    update('status', 'published');
  };

  const editable = !preview;

  const cycleEvents = calendarEvents.filter(ev => {
    const evDate = ev.event_date?.split('T')[0];
    return evDate >= (newsletter.lunar_cycle_start || '') && evDate < (newsletter.lunar_cycle_end || '9999');
  });

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-3 bg-white rounded-xl p-4 shadow-sm border">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to List
          </Button>
          <Badge className={newsletter.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
            {newsletter.status === 'published' ? 'Published' : 'Draft'}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPreview(!preview)}>
            <Eye className="w-4 h-4 mr-1" />{preview ? 'Edit' : 'Preview'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Save className="w-4 h-4 mr-1" />}Save
          </Button>
          <Button size="sm" className="bg-[#C9A227] hover:bg-[#B8922A] text-white" onClick={handlePublish} disabled={publishing}>
            {publishing ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Send className="w-4 h-4 mr-1" />}Publish
          </Button>
        </div>
      </div>

      {/* Lunar Cycle Settings (compact) */}
      <div className="grid sm:grid-cols-3 gap-4 bg-white rounded-xl p-4 shadow-sm border">
        <div>
          <label className="text-xs text-[#4A4A4A] mb-1 block">Moon Name</label>
          <Select value={newsletter.month} onValueChange={handleMoonChange}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {MOON_NAMES.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-xs text-[#4A4A4A] mb-1 block">Year</label>
          <Input type="number" value={newsletter.year} onChange={(e) => handleYearChange(parseInt(e.target.value) || 2026)} />
        </div>
        {newsletter.lunar_cycle_start && (
          <div className="bg-[#2D1B4E]/5 rounded-lg p-3 space-y-1">
            <p className="text-xs text-[#4A4A4A]">🌑 {formatLunarDate(newsletter.lunar_cycle_start)} → 🌕 {formatLunarDate(newsletter.full_moon_date)} → 🌑 {formatLunarDate(newsletter.lunar_cycle_end)}</p>
          </div>
        )}
      </div>

      {/* Cover / Header */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] min-h-[220px] flex items-center justify-center">
        {newsletter.cover_image_url && (
          <img src={newsletter.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        )}
        <div className="relative z-10 text-center p-8 w-full">
          {editable && (
            <label className="absolute top-4 right-4 cursor-pointer bg-white/20 hover:bg-white/30 rounded-lg p-2 transition-colors">
              <ImagePlus className="w-5 h-5 text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
            </label>
          )}
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
            alt="Seal" className="w-14 h-14 mx-auto mb-3 opacity-80"
          />
          <p className="text-[#C9A227] text-xs tracking-widest uppercase mb-2">The Adept's College of Magicians</p>
          {editable ? (
            <Input
              value={newsletter.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder={`${newsletter.month} ${newsletter.year} Newsletter`}
              className="bg-transparent border-none text-center text-2xl font-serif text-white placeholder:text-white/40 focus-visible:ring-0 h-auto"
            />
          ) : (
            <h1 className="text-2xl md:text-3xl font-serif text-white">{newsletter.title || `${newsletter.month} ${newsletter.year} Newsletter`}</h1>
          )}
          {newsletter.lunar_cycle_start && newsletter.lunar_cycle_end && (
            <p className="text-white/60 text-xs mt-3">
              Lunar Cycle: {formatLunarDate(newsletter.lunar_cycle_start)} — {formatLunarDate(newsletter.lunar_cycle_end)}, {newsletter.year}
            </p>
          )}
        </div>
      </div>

      {/* Two-column sections */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Column 1: Events, Highlights, Announcements */}
        <div className="space-y-6">
          {/* Newsletter Events */}
          <Card className="border-none shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2 text-base">
                <Calendar className="w-5 h-5 text-[#C9A227]" /> Newsletter Events
              </CardTitle>
              {editable && (
                <Button variant="outline" size="sm" onClick={() => addItem('events')}>
                  <Plus className="w-4 h-4 mr-1" />Add
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {newsletter.events.length === 0 ? (
                <p className="text-center text-[#4A4A4A]/60 py-3 italic text-sm">No events added yet</p>
              ) : (
                <div className="space-y-3">
                  {newsletter.events.map((ev, i) => (
                    <NewsletterEventCard key={i} event={ev} index={i} editable={editable} onUpdate={(idx, val) => updateItem('events', idx, val)} onRemove={(idx) => removeItem('events', idx)} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Highlights */}
          <Card className="border-none shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2 text-base">
                <Sparkles className="w-5 h-5 text-[#C9A227]" /> Community Highlights
              </CardTitle>
              {editable && (
                <Button variant="outline" size="sm" onClick={() => addItem('highlights')}>
                  <Plus className="w-4 h-4 mr-1" />Add
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {newsletter.highlights.length === 0 ? (
                <p className="text-center text-[#4A4A4A]/60 py-3 italic text-sm">No highlights yet</p>
              ) : (
                <div className="space-y-3">
                  {newsletter.highlights.map((h, i) => (
                    <NewsletterHighlightCard key={i} highlight={h} index={i} editable={editable} onUpdate={(idx, val) => updateItem('highlights', idx, val)} onRemove={(idx) => removeItem('highlights', idx)} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card className="border-none shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2 text-base">
                <Bell className="w-5 h-5 text-[#C9A227]" /> Announcements
              </CardTitle>
              {editable && (
                <Button variant="outline" size="sm" onClick={() => addItem('announcements')}>
                  <Plus className="w-4 h-4 mr-1" />Add
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {newsletter.announcements.length === 0 ? (
                <p className="text-center text-[#4A4A4A]/60 py-3 italic text-sm">No announcements yet</p>
              ) : (
                <div className="space-y-3">
                  {newsletter.announcements.map((a, i) => (
                    <NewsletterAnnouncementCard key={i} announcement={a} index={i} editable={editable} onUpdate={(idx, val) => updateItem('announcements', idx, val)} onRemove={(idx) => removeItem('announcements', idx)} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Reflection */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#C9A227] via-[#2D1B4E] to-[#C9A227]" />
            <CardHeader>
              <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2 text-base">
                <BookOpen className="w-5 h-5 text-[#C9A227]" /> Monthly Reflection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {editable ? (
                <>
                  <Input placeholder="Reflection title" value={newsletter.reflection_title} onChange={(e) => update('reflection_title', e.target.value)} />
                  <Input placeholder="Author" value={newsletter.reflection_author} onChange={(e) => update('reflection_author', e.target.value)} />
                  <Textarea placeholder="Write the monthly reflection..." value={newsletter.reflection_body} onChange={(e) => update('reflection_body', e.target.value)} className="min-h-[150px]" />
                  <div>
                    {newsletter.reflection_image_url ? (
                      <div className="relative">
                        <img src={newsletter.reflection_image_url} alt="" className="w-full h-32 object-cover rounded-lg" />
                        <Button size="icon" variant="destructive" className="absolute top-1 right-1 h-6 w-6" onClick={() => update('reflection_image_url', '')}>
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ) : (
                      <label className="h-24 border-2 border-dashed border-[#C9A227]/30 rounded-lg flex items-center justify-center cursor-pointer hover:border-[#C9A227] transition-colors">
                        <ImagePlus className="w-5 h-5 text-[#C9A227]/50 mr-2" />
                        <span className="text-xs text-[#4A4A4A]">Add image</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleReflectionImageUpload} />
                      </label>
                    )}
                  </div>
                </>
              ) : (
                <div>
                  <h3 className="text-lg font-serif text-[#2D1B4E] mb-1">{newsletter.reflection_title}</h3>
                  <p className="text-sm text-[#C9A227] italic mb-3">— {newsletter.reflection_author}</p>
                  {newsletter.reflection_image_url && <img src={newsletter.reflection_image_url} alt="" className="w-full h-32 object-cover rounded-lg mb-3" />}
                  <div className="text-[#4A4A4A] leading-relaxed whitespace-pre-wrap text-sm">{newsletter.reflection_body}</div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Calendar — full width, auto-populated */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="font-serif text-[#2D1B4E] flex items-center gap-2 text-base">
            <Calendar className="w-5 h-5 text-[#C9A227]" /> Calendar & Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {cycleEvents.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#C9A227] uppercase tracking-wide">Events This Lunar Cycle</p>
              {cycleEvents.map((ev) => (
                <div key={ev.id} className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-lg">
                  <div className="w-9 h-9 bg-[#2D1B4E] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-[#C9A227]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#2D1B4E] text-sm">{ev.title}</p>
                    <p className="text-xs text-[#4A4A4A]">
                      {new Date(ev.event_date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                      {' · '}
                      {new Date(ev.event_date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px] flex-shrink-0">{ev.event_type}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-[#4A4A4A]/60 py-2 italic text-sm">No events scheduled for this lunar cycle</p>
          )}
          <div>
            <p className="text-xs font-medium text-[#4A4A4A] mb-2">Additional Notes</p>
            {editable ? (
              <Textarea placeholder="Add additional calendar notes..." value={newsletter.calendar_notes} onChange={(e) => update('calendar_notes', e.target.value)} className="min-h-[80px]" />
            ) : (
              newsletter.calendar_notes ? (
                <div className="text-[#4A4A4A] leading-relaxed whitespace-pre-wrap bg-[#FAF8F5] p-4 rounded-lg text-sm">{newsletter.calendar_notes}</div>
              ) : (
                <p className="text-[#4A4A4A]/60 italic text-sm">No additional notes</p>
              )
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}