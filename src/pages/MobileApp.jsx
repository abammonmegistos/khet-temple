import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MobileHeader from '../components/mobile/MobileHeader';
import { 
  IdCard, Gift, Copy, Check, Heart, Skull, Sparkles,
  Calendar, FileText, Bell, ChevronRight
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { isFuture } from 'date-fns';
import { parseEventDate, formatEventDateTime } from '../components/utils/formatEventDate';

function useSafeOutletContext() {
  try {
    return useOutletContext();
  } catch {
    return null;
  }
}

export default function MobileApp() {
  const outletContext = useSafeOutletContext();
  const [selfUser, setSelfUser] = useState(null);

  useEffect(() => {
    if (!outletContext) {
      base44.auth.me().then(u => setSelfUser(u)).catch(() => {});
    }
  }, [outletContext]);

  const user = outletContext?.user || selfUser;

  const { data: selfMembership } = useQuery({
    queryKey: ['mobile-membership-self', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user && !outletContext,
  });

  const { data: selfNotifications = [] } = useQuery({
    queryKey: ['mobile-notifs-self'],
    queryFn: () => base44.entities.Notification.list('-created_date', 50),
    enabled: !!user && !outletContext,
  });

  const membership = outletContext?.membership || selfMembership;
  const notifications = outletContext?.notifications || selfNotifications;

  const [copied, setCopied] = useState(null);

  const { data: events = [] } = useQuery({
    queryKey: ['mobile-upcoming-events'],
    queryFn: () => base44.entities.Event.list('-event_date', 5),
  });

  const upcomingEvents = events.filter(e => isFuture(parseEventDate(e.event_date)));
  const unreadNotifs = notifications?.filter(n => !n.read_by?.includes(user?.email)) || [];

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!membership || membership.status !== 'active') {
    return (
      <>
        <MobileHeader title="Temple Khet" subtitle="Member Portal" />
        <div className="p-4 flex items-center justify-center min-h-[60vh]">
          <Card>
            <CardContent className="p-6 text-center">
              <Sparkles className="w-10 h-10 text-[#C9A227] mx-auto mb-3" />
              <h2 className="text-xl font-serif text-[#2D1B4E] mb-2">
                {!membership ? 'No Membership Found' : 'Application Under Review'}
              </h2>
              <p className="text-sm text-[#4A4A4A]">
                {!membership 
                  ? 'Apply for membership to access the Temple Khet portal.'
                  : 'Your membership application is currently under review.'}
              </p>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader 
        title={`Welcome, ${membership.username || user?.full_name}`} 
        subtitle={membership.location || 'Temple Khet Member'} 
      />

      <div className="p-4 space-y-4">
        {/* Status badges */}
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-purple-100 text-purple-800">
            <Sparkles className="w-3 h-3 mr-1" />Acolyte
          </Badge>
          {membership.nigredo_status === 'approved' && (
            <Badge className="bg-[#2D1B4E] text-white">
              <Skull className="w-3 h-3 mr-1" />Nigredo
            </Badge>
          )}
          {membership.patron_tier && membership.patron_tier !== 'none' && (
            <Badge className="bg-[#C9A227] text-white">
              <Heart className="w-3 h-3 mr-1" />
              {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)}
            </Badge>
          )}
        </div>

        {/* Quick alerts */}
        {unreadNotifs.length > 0 && (
          <Link to="/MobileNotifications">
            <Card className="border-[#C9A227]/40 bg-[#C9A227]/5">
              <CardContent className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#C9A227]" />
                  <span className="text-sm font-medium text-[#2D1B4E]">
                    {unreadNotifs.length} new notification{unreadNotifs.length > 1 ? 's' : ''}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#4A4A4A]" />
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Membership Card */}
        <Card className="bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] text-white overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <IdCard className="w-6 h-6 text-[#C9A227]" />
              <span className="text-sm text-white/70">Membership ID</span>
            </div>
            <p className="text-xl font-mono tracking-wider mb-4">
              {membership.membership_id || 'Pending'}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <p className="text-xs text-white/50 mb-1">Discount Code</p>
                <div className="flex items-center gap-2">
                  <code className="bg-white/10 px-2 py-1 rounded text-sm font-mono">
                    {membership.discount_code}
                  </code>
                  <button onClick={() => copyText(membership.discount_code, 'discount')}>
                    {copied === 'discount' 
                      ? <Check className="w-4 h-4 text-green-400" /> 
                      : <Copy className="w-4 h-4 text-white/50" />}
                  </button>
                </div>
              </div>
              {membership.livegrimoire_code && (
                <div className="flex-1">
                  <p className="text-xs text-white/50 mb-1">LiveGrimoire</p>
                  <div className="flex items-center gap-2">
                    <code className="bg-white/10 px-2 py-1 rounded text-sm font-mono">
                      {membership.livegrimoire_code}
                    </code>
                    <button onClick={() => copyText(membership.livegrimoire_code, 'grimoire')}>
                      {copied === 'grimoire' 
                        ? <Check className="w-4 h-4 text-green-400" /> 
                        : <Copy className="w-4 h-4 text-white/50" />}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events preview */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-[#2D1B4E] text-base">Upcoming Events</h3>
            <Link to="/MobileEvents" className="text-xs text-[#C9A227] font-medium">
              View All
            </Link>
          </div>
          {upcomingEvents.length === 0 ? (
            <Card>
              <CardContent className="p-4 text-center text-sm text-[#4A4A4A]">
                No upcoming events
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {upcomingEvents.slice(0, 3).map(event => (
                <Link to="/MobileEvents" key={event.id}>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-3 flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-[#2D1B4E]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#2D1B4E] truncate">{event.title}</p>
                        <p className="text-xs text-[#4A4A4A]">
                          {formatEventDateTime(event.event_date, 'MMM d · h:mm a')}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-[10px] flex-shrink-0">{event.event_format}</Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3">
          <Link to="/MobileDocuments">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 text-center">
                <FileText className="w-6 h-6 text-[#2D1B4E] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#2D1B4E]">Library</p>
                <p className="text-[10px] text-[#4A4A4A]">Rituals & Documents</p>
              </CardContent>
            </Card>
          </Link>
          <Link to="/MobileTemple">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 text-center">
                <Sparkles className="w-6 h-6 text-[#C9A227] mx-auto mb-2" />
                <p className="text-sm font-medium text-[#2D1B4E]">Temple Khet</p>
                <p className="text-[10px] text-[#4A4A4A]">Services & Schedule</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </>
  );
}