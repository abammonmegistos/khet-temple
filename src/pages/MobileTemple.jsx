import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import MobileHeader from '../components/mobile/MobileHeader';
import { 
  Calendar, Clock, Video, Landmark, Sparkles, Moon, Users, Heart
} from 'lucide-react';

const schedule = [
  { name: 'Weekly Mass', when: 'Every Sunday', time: '12:30 PM PST', icon: Landmark },
  { name: 'Full Moon Ritual', when: 'Monthly', time: 'First Nocturnal Lunar Hour', icon: Moon },
  { name: 'Pagan Holidays', when: '8 times yearly', time: 'Varies', icon: Sparkles },
  { name: 'Initiation Cycles', when: 'Annually', time: 'Spring Equinox', icon: Users },
];

export default function MobileTemple() {
  return (
    <>
      <MobileHeader title="Temple Khet" subtitle="Services & Schedule" />

      <div className="p-4 space-y-4">
        {/* Live Mass Card */}
        <Card className="bg-gradient-to-br from-[var(--temple-purple)] to-[var(--temple-purple-soft)] text-white overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-400 text-xs font-medium">Currently Offline</span>
            </div>
            <h3 className="text-xl font-serif mb-2">Weekly Magical Mass</h3>
            <p className="text-white/60 text-sm mb-4">
              Join us every Sunday for our traditional magical mass.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/70 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-[var(--temple-gold)]" />Every Sunday
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-[var(--temple-gold)]" />12:30 PM PST
              </span>
            </div>
            <Button className="w-full bg-[var(--temple-gold)] hover:bg-[var(--temple-gold-hover)] text-[var(--temple-purple)]">
              <Video className="w-4 h-4 mr-2" />Join Live When Available
            </Button>
          </CardContent>
        </Card>

        {/* Schedule */}
        <div>
          <h3 className="font-serif text-[var(--mobile-text-primary)] mb-3">Temple Schedule</h3>
          <div className="space-y-2">
            {schedule.map(({ name, when, time, icon: Icon }) => (
              <Card key={name}>
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--temple-purple)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[var(--temple-purple)] dark:text-[var(--mobile-text-primary)]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[var(--mobile-text-primary)]">{name}</p>
                    <p className="text-xs text-[var(--mobile-text-muted)]">{when}</p>
                  </div>
                  <span className="text-xs text-[var(--temple-gold)] font-medium">{time}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* About */}
        <Card>
          <CardContent className="p-5">
            <h3 className="font-serif text-[var(--mobile-text-primary)] mb-2">About Temple Khet</h3>
            <p className="text-sm text-[var(--mobile-text-muted)] leading-relaxed">
              Temple Khet serves as the living heart of The Adept's College of Magicians. 
              All ministerial duties, religious services, ritual work, and initiatory cycles 
              are conducted under its authority.
            </p>
          </CardContent>
        </Card>

        {/* Pillars */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: Landmark, name: 'Ministry', desc: 'Pastoral care' },
            { icon: Sparkles, name: 'Ritual', desc: 'Magical rites' },
            { icon: Moon, name: 'Initiation', desc: 'Transformation' },
            { icon: Heart, name: 'Community', desc: 'Fellowship' },
          ].map(({ icon: Icon, name, desc }) => (
            <Card key={name}>
              <CardContent className="p-3 text-center">
                <Icon className="w-5 h-5 text-[var(--temple-purple)] dark:text-[var(--mobile-text-primary)] mx-auto mb-1" />
                <p className="text-xs font-medium text-[var(--mobile-text-primary)]">{name}</p>
                <p className="text-[10px] text-[var(--mobile-text-muted)]">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}