import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function SendNotification() {
  const [form, setForm] = useState({
    title: '',
    body: '',
    type: 'announcement',
    target_audience: 'all_members'
  });
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!form.title || !form.body) return;
    setSending(true);
    await base44.entities.Notification.create(form);
    setForm({ title: '', body: '', type: 'announcement', target_audience: 'all_members' });
    setSending(false);
    toast.success('Notification sent to all members');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#C9A227]" />
          Send Notification
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="announcement">Announcement</SelectItem>
            <SelectItem value="event_reminder">Event Reminder</SelectItem>
            <SelectItem value="new_document">New Document</SelectItem>
            <SelectItem value="schedule_change">Schedule Change</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Notification title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <Textarea
          placeholder="Notification message..."
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          rows={3}
        />
        <Button
          onClick={handleSend}
          disabled={sending || !form.title || !form.body}
          className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
        >
          <Send className="w-4 h-4 mr-2" />
          {sending ? 'Sending...' : 'Send to All Members'}
        </Button>
      </CardContent>
    </Card>
  );
}