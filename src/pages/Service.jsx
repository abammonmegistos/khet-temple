import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from 'framer-motion';
import { 
  Calendar, Clock, Users, Scroll, Mail, Video, ChevronRight, 
  Heart, Star, BookOpen, Landmark, Sparkles
} from 'lucide-react';
import { format, isFuture } from 'date-fns';

export default function Service() {
  const [email, setEmail] = useState('');

  const { data: allEvents = [] } = useQuery({
    queryKey: ['events-service'],
    queryFn: () => base44.entities.Event.list('-event_date')
  });

  const upcomingEvents = allEvents
    .filter(event => isFuture(new Date(event.event_date)))
    .slice(0, 4);

  const eventTypeIcons = {
    workshop: BookOpen,
    lecture: Sparkles,
    ritual: Landmark,
    ceremony: Landmark,
    gathering: Users
  };

  return (
    <div className="min-h-screen tk-page">
      {/* Temple Khet Hero */}
      <section className="relative py-24 md:py-32 px-6 overflow-hidden tk-gradient">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-2 border-[var(--tk-yellow)]" />
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border border-[var(--tk-green)]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/20" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6">
              <div className="h-1 w-24 mx-auto tk-accent-gradient rounded-full mb-8" />
            </div>
            
            <h1 className="text-5xl md:text-7xl text-white mb-4 tracking-wide tk-heading">
              Temple Khet
            </h1>
            <p className="text-xl md:text-2xl text-[var(--tk-yellow)] tk-subheading mb-6">
              The Sacred Temple of The Adept's College of Magicians
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed tk-body">
              Temple Khet is the spiritual heart of our community — a sacred space for collective 
              magical practice, ceremonial worship, and the perpetuation of the Western Esoteric Tradition. 
              Join us in service, ritual, and fellowship.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                size="lg"
                className="bg-[var(--tk-yellow)] hover:bg-[#e8e670] text-[#1a1a1a] font-semibold px-8 py-6 text-lg tk-subheading"
              >
                <Link to={createPageUrl('AcolyteApplication')}>
                  <Star className="mr-2 w-5 h-5" />
                  Join Temple Khet
                </Link>
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('Events')}>
                  <Calendar className="mr-2 w-5 h-5" />
                  View All Events
                </Link>
              </Button>
            </div>

            <div className="mt-8">
              <div className="h-1 w-24 mx-auto tk-accent-gradient rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Service Info */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-[var(--tk-yellow)]/40 bg-[var(--tk-blue)] text-white overflow-hidden">
              <CardContent className="p-8 relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--tk-green)]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 bg-gray-400 rounded-full" />
                    <span className="text-white/70 font-medium tk-body">Currently Offline</span>
                  </div>
                  <h3 className="text-2xl mb-4 tk-heading">Weekly Magical Mass</h3>
                  <p className="text-white/70 mb-6 tk-body">
                    Join us every Sunday for our traditional magical mass, combining ceremonial 
                    ritual with community worship and magical instruction.
                  </p>
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-white/80">
                      <Calendar className="w-5 h-5 text-[var(--tk-yellow)]" />
                      <span>Every Sunday</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/80">
                      <Clock className="w-5 h-5 text-[var(--tk-yellow)]" />
                      <span>12:30 PM PST</span>
                    </div>
                  </div>
                  <Button className="w-full bg-[var(--tk-yellow)] hover:bg-[#e8e670] text-[#1a1a1a] font-semibold">
                    <Video className="mr-2 w-5 h-5" />
                    Join Live When Available
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl text-[var(--tk-blue)] mb-4 tk-heading">Service Schedule</h3>
                <p className="text-gray-600 mb-6 tk-body">
                  Regular services and special rituals throughout the month
                </p>
                <div className="space-y-4">
                  {[
                    { name: 'Weekly Mass', sub: 'Every Sunday', time: '12:30 PM' },
                    { name: 'Full Moon Ritual', sub: 'Monthly (First Nocturnal Lunar Hour PST)', time: 'Monthly' },
                    { name: 'Pagan Holidays', sub: '8 times yearly', time: 'Varies' },
                    { name: 'Initiation Cycles', sub: 'Annually (Starts Every Spring Equinox)', time: 'Annually' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-[var(--tk-blue)]/5 rounded-lg">
                      <div>
                        <p className="font-medium text-[var(--tk-blue)] tk-subheading">{item.name}</p>
                        <p className="text-sm text-gray-500 tk-body">{item.sub}</p>
                      </div>
                      <span className="text-[var(--tk-yellow)] font-semibold text-sm bg-[var(--tk-blue)] px-3 py-1 rounded-full">{item.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Tabs */}
      <section className="py-16 px-6 bg-[var(--tk-green)]/15">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[var(--tk-blue)] mb-4 tk-heading">
              Community Resources
            </h2>
            <div className="w-24 h-1 tk-accent-gradient mx-auto rounded-full" />
          </div>

          <Tabs defaultValue="events" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto mb-8 bg-white">
              <TabsTrigger value="events" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white">
                Upcoming Events
              </TabsTrigger>
              <TabsTrigger value="rituals" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white">
                Published Rituals
              </TabsTrigger>
              <TabsTrigger value="newsletters" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white">
                Newsletters
              </TabsTrigger>
            </TabsList>

            <TabsContent value="events">
              <div className="grid md:grid-cols-2 gap-6">
                {upcomingEvents.length === 0 ? (
                  <div className="col-span-2 text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 tk-body">No upcoming events scheduled</p>
                  </div>
                ) : (
                  upcomingEvents.map((event, index) => {
                    const EventIcon = eventTypeIcons[event.event_type] || Sparkles;
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="border-none shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-[var(--tk-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                                <EventIcon className="w-6 h-6 text-[var(--tk-yellow)]" />
                              </div>
                              <div className="flex-1">
                                <Badge className="bg-[var(--tk-yellow)]/20 text-[var(--tk-blue)] border-[var(--tk-yellow)]/40 mb-2">{event.event_type}</Badge>
                                <h3 className="text-xl text-[var(--tk-blue)] mb-2 tk-heading">{event.title}</h3>
                                <div className="flex items-center gap-4 text-gray-500 text-sm">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {format(new Date(event.event_date), 'MMM d, yyyy')}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {format(new Date(event.event_date), 'h:mm a')}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </TabsContent>

            <TabsContent value="rituals">
              <div className="text-center py-12">
                <Scroll className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 tk-body">No published rituals available yet</p>
                <p className="text-sm text-gray-400 mt-2">Check back soon for new ritual publications</p>
              </div>
            </TabsContent>

            <TabsContent value="newsletters">
              <div className="text-center py-12">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 tk-body">No newsletters available yet</p>
                <p className="text-sm text-gray-400 mt-2">Newsletters are published every New Moon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[var(--tk-yellow)]/40 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 tk-gradient relative">
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="relative z-10">
                    <Heart className="w-12 h-12 text-[var(--tk-yellow)] mb-6" />
                    <h3 className="text-2xl md:text-3xl text-white mb-4 tk-heading">
                      Become a Member of Temple Khet
                    </h3>
                    <p className="text-white/80 mb-6 tk-body">
                      Join our sacred temple as a recognized member and receive:
                    </p>
                    <ul className="space-y-3 text-white/90 tk-body">
                      <li className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-[var(--tk-yellow)] flex-shrink-0" />
                        Official membership certificate
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-[var(--tk-yellow)] flex-shrink-0" />
                        Access to members-only rituals
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-[var(--tk-yellow)] flex-shrink-0" />
                        Private community forums
                      </li>
                      <li className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-[var(--tk-yellow)] flex-shrink-0" />
                        Discounts in the Bazaar
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h4 className="text-xl text-[var(--tk-blue)] mb-4 tk-subheading">
                    Subscribe to Our Newsletter
                  </h4>
                  <p className="text-gray-600 mb-6 tk-body">
                    Stay informed about upcoming services, rituals, and community news.
                  </p>
                  <div className="flex gap-3">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1"
                    />
                    <Button className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)] text-white">
                      Subscribe
                    </Button>
                  </div>
                  <div className="mt-8 pt-8 border-t">
                    <Button 
                      asChild
                      className="w-full bg-[var(--tk-yellow)] hover:bg-[#e8e670] text-[#1a1a1a] font-semibold"
                    >
                      <Link to={createPageUrl('AcolyteApplication')}>
                        Apply for Membership
                        <ChevronRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Community Values */}
      <section className="py-16 px-6 bg-[var(--tk-blue)]/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl text-[var(--tk-blue)] mb-4 tk-heading">
            Our Community Values
          </h2>
          <div className="w-16 h-1 tk-accent-gradient mx-auto rounded-full mb-6" />
          <p className="text-gray-600 leading-relaxed tk-body">
            Temple Khet welcomes all sincere seekers regardless of background, 
            tradition, or experience level. Our community is built on mutual respect, scholarly inquiry, 
            and the shared pursuit of magical knowledge. We maintain a safe, inclusive space for 
            learning and spiritual growth.
          </p>
        </div>
      </section>
    </div>
  );
}