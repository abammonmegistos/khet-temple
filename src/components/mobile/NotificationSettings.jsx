import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Bell, FileText, Mail, Calendar, Clock } from 'lucide-react';
import { toast } from "sonner";

const OPTIONS = [
  { key: 'new_documents', label: 'New rituals & documents', desc: 'Library additions', icon: FileText },
  { key: 'new_newsletters', label: 'New newsletters', desc: 'Monthly lunar newsletters', icon: Mail },
  { key: 'new_events', label: 'New events & services', desc: 'When events are published', icon: Calendar },
  { key: 'event_reminders', label: 'Event reminders', desc: 'Before events & services start', icon: Clock },
];

const DEFAULTS = {
  enabled: false,
  new_documents: true,
  new_newsletters: true,
  new_events: true,
  event_reminders: true,
};

export default function NotificationSettings({ user }) {
  const [prefs, setPrefs] = useState(DEFAULTS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.notification_prefs) {
      setPrefs({ ...DEFAULTS, ...user.notification_prefs });
    }
  }, [user]);

  const update = async (next) => {
    setPrefs(next);
    setSaving(true);
    try {
      await base44.auth.updateMe({ notification_prefs: next });
    } catch (e) {
      toast.error('Failed to save preferences');
      setPrefs(prefs);
    } finally {
      setSaving(false);
    }
  };

  const toggleMaster = async (val) => {
    if (val && 'Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch { /* ignore */ }
    }
    update({ ...prefs, enabled: val });
  };

  const toggleOption = (key, val) => update({ ...prefs, [key]: val });

  return (
    <Card>
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-[var(--temple-gold)]" />
            <div>
              <p className="text-sm font-medium text-[var(--mobile-text-primary)]">Push Notifications</p>
              <p className="text-xs text-[var(--mobile-text-muted)]">
                {prefs.enabled ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>
          <Switch checked={prefs.enabled} onCheckedChange={toggleMaster} disabled={saving} />
        </div>

        {prefs.enabled && (
          <div className="pt-2 border-t border-[var(--mobile-border)] space-y-3">
            {OPTIONS.map(({ key, label, desc, icon: Icon }) => (
              <div key={key} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Icon className="w-4 h-4 text-[var(--mobile-text-muted)] flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-[var(--mobile-text-primary)]">{label}</p>
                    <p className="text-xs text-[var(--mobile-text-muted)] truncate">{desc}</p>
                  </div>
                </div>
                <Switch
                  checked={!!prefs[key]}
                  onCheckedChange={(v) => toggleOption(key, v)}
                  disabled={saving}
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}