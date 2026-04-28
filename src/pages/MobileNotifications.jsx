import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MobileHeader from '../components/mobile/MobileHeader';
import { Bell, Calendar, FileText, Megaphone, Clock } from 'lucide-react';
import { format } from 'date-fns';

const typeConfig = {
  announcement: { icon: Megaphone, label: 'Announcement', color: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200' },
  event_reminder: { icon: Calendar, label: 'Event', color: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200' },
  new_document: { icon: FileText, label: 'New Material', color: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200' },
  schedule_change: { icon: Clock, label: 'Schedule', color: 'bg-[var(--temple-gold)]/20 text-[var(--temple-gold)]' },
};

const NOTIF_KEY = ['mobile-notifications'];

export default function MobileNotifications() {
  const { user, notifications } = useOutletContext();
  const queryClient = useQueryClient();

  const applyOptimisticRead = (emails) => {
    const previous = queryClient.getQueryData(NOTIF_KEY) || notifications;
    const next = previous.map(n => {
      if (emails.includes(n.id) && !n.read_by?.includes(user.email)) {
        return { ...n, read_by: [...(n.read_by || []), user.email] };
      }
      return n;
    });
    queryClient.setQueryData(NOTIF_KEY, next);
    return previous;
  };

  const markReadMutation = useMutation({
    mutationFn: async (notif) => {
      const updatedReadBy = [...(notif.read_by || []), user.email];
      return base44.entities.Notification.update(notif.id, { read_by: updatedReadBy });
    },
    onMutate: async (notif) => {
      await queryClient.cancelQueries({ queryKey: NOTIF_KEY });
      const previous = applyOptimisticRead([notif.id]);
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(NOTIF_KEY, ctx.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTIF_KEY })
  });

  const markAllMutation = useMutation({
    mutationFn: async (unread) => {
      await Promise.all(unread.map(n =>
        base44.entities.Notification.update(n.id, { read_by: [...(n.read_by || []), user.email] })
      ));
    },
    onMutate: async (unread) => {
      await queryClient.cancelQueries({ queryKey: NOTIF_KEY });
      const previous = applyOptimisticRead(unread.map(n => n.id));
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(NOTIF_KEY, ctx.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTIF_KEY })
  });

  const markAsRead = (notif) => {
    if (notif.read_by?.includes(user.email)) return;
    markReadMutation.mutate(notif);
  };

  const markAllRead = () => {
    const unread = notifications.filter(n => !n.read_by?.includes(user.email));
    if (unread.length === 0) return;
    markAllMutation.mutate(unread);
  };

  const unreadCount = notifications.filter(n => !n.read_by?.includes(user?.email)).length;

  return (
    <>
      <MobileHeader title="Notifications" subtitle={`${unreadCount} unread`} />

      <div className="p-4">
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs text-[var(--temple-gold)] font-medium mb-3 block ml-auto"
          >
            Mark all as read
          </button>
        )}

        {notifications.length === 0 ? (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-sm text-[var(--mobile-text-muted)]">No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map(notif => {
              const isRead = notif.read_by?.includes(user?.email);
              const cfg = typeConfig[notif.type] || typeConfig.announcement;
              const Icon = cfg.icon;

              return (
                <Card
                  key={notif.id}
                  className={`transition-colors ${!isRead ? 'border-[var(--temple-gold)]/40 bg-[var(--temple-gold)]/5' : ''}`}
                  onClick={() => markAsRead(notif)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        !isRead ? 'bg-[var(--temple-gold)]/20' : 'bg-muted'
                      }`}>
                        <Icon className={`w-4 h-4 ${!isRead ? 'text-[var(--temple-gold)]' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Badge className={`text-[10px] ${cfg.color}`}>{cfg.label}</Badge>
                          {!isRead && <div className="w-1.5 h-1.5 bg-[var(--temple-gold)] rounded-full" />}
                        </div>
                        <p className={`text-sm ${!isRead ? 'font-medium text-[var(--mobile-text-primary)]' : 'text-[var(--mobile-text-muted)]'}`}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-[var(--mobile-text-muted)] mt-0.5 line-clamp-2">{notif.body}</p>
                        <p className="text-[10px] text-[var(--mobile-text-muted)]/60 mt-1">
                          {format(new Date(notif.created_date), 'MMM d · h:mm a')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}