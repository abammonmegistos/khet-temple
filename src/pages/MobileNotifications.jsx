import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MobileHeader from '../components/mobile/MobileHeader';
import { Bell, Calendar, FileText, Megaphone, Clock } from 'lucide-react';
import { format } from 'date-fns';

const typeConfig = {
  announcement: { icon: Megaphone, label: 'Announcement', color: 'bg-blue-100 text-blue-800' },
  event_reminder: { icon: Calendar, label: 'Event', color: 'bg-purple-100 text-purple-800' },
  new_document: { icon: FileText, label: 'New Material', color: 'bg-green-100 text-green-800' },
  schedule_change: { icon: Clock, label: 'Schedule', color: 'bg-[#C9A227]/20 text-[#C9A227]' },
};

export default function MobileNotifications() {
  const { user, notifications } = useOutletContext();
  const queryClient = useQueryClient();

  const markAsRead = async (notif) => {
    if (notif.read_by?.includes(user.email)) return;
    const updatedReadBy = [...(notif.read_by || []), user.email];
    await base44.entities.Notification.update(notif.id, { read_by: updatedReadBy });
    queryClient.invalidateQueries({ queryKey: ['mobile-notifications'] });
  };

  const markAllRead = async () => {
    const unread = notifications.filter(n => !n.read_by?.includes(user.email));
    for (const n of unread) {
      const updatedReadBy = [...(n.read_by || []), user.email];
      await base44.entities.Notification.update(n.id, { read_by: updatedReadBy });
    }
    queryClient.invalidateQueries({ queryKey: ['mobile-notifications'] });
  };

  const unreadCount = notifications.filter(n => !n.read_by?.includes(user?.email)).length;

  return (
    <>
      <MobileHeader title="Notifications" subtitle={`${unreadCount} unread`} />

      <div className="p-4">
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs text-[#C9A227] font-medium mb-3 block ml-auto"
          >
            Mark all as read
          </button>
        )}

        {notifications.length === 0 ? (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-[#4A4A4A]">No notifications yet</p>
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
                  className={`transition-colors ${!isRead ? 'border-[#C9A227]/40 bg-[#C9A227]/5' : ''}`}
                  onClick={() => markAsRead(notif)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        !isRead ? 'bg-[#C9A227]/20' : 'bg-gray-100'
                      }`}>
                        <Icon className={`w-4 h-4 ${!isRead ? 'text-[#C9A227]' : 'text-gray-400'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Badge className={`text-[10px] ${cfg.color}`}>{cfg.label}</Badge>
                          {!isRead && <div className="w-1.5 h-1.5 bg-[#C9A227] rounded-full" />}
                        </div>
                        <p className={`text-sm ${!isRead ? 'font-medium text-[#2D1B4E]' : 'text-[#4A4A4A]'}`}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-[#4A4A4A] mt-0.5 line-clamp-2">{notif.body}</p>
                        <p className="text-[10px] text-[#4A4A4A]/60 mt-1">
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