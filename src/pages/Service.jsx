import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Users, 
  Scroll, 
  FileText, 
  Mail, 
  Video,
  ChevronRight,
  Download,
  Bell,
  Heart,
  Star,
  Moon,
  Sun,
  BookOpen,
  Landmark,
  Sparkles
} from 'lucide-react';
import { format, isFuture } from 'date-fns';

export default function Service() {
  const [email, setEmail] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const { data: allEvents = [] } = useQuery({
    queryKey: ['events-service'],
    queryFn: () => base44.entities.Event.list('-event_date')
  });

  const { data: publishedNewsletters = [] } = useQuery({
    queryKey: ['published-newsletters'],
    queryFn: () => base44.entities.Newsletter.filter({ status: 'published' }, '-published_date')
  });

  const upcomingEvents = allEvents
    .filter(event => isFuture(new Date(event.event_date)))
    .sort((a, b) => new Date(a.event_date) - new Date(b.event_date));

  const eventTypeIcons = {
    workshop: BookOpen,
    lecture: Sparkles,
    ritual: Landmark,
    ceremony: Landmark,
    gathering: Users
  };

  const resources = [];

  const newsletters = [];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/e25d2e6b1_stockphoto_censer.png')`
          }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <div className="bg-[#0047AB]/40 backdrop-blur-sm px-12 py-16 rounded-lg">
            <Badge className="bg-[#C9A227]/20 text-[#C9A227] border-[#C9A227]/30 mb-6 px-4 py-2">
              <Landmark className="w-4 h-4 mr-2" />
              Temple Khet
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              Temple Khet
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              The Ministerial, Ritual & Initiatory Arm of the College
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto mb-10">
              Temple Khet is the religious and ceremonial body of The Adept's College of Magicians — 
              overseeing all services, rituals, initiations, and community ministry.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-8 py-6 text-lg"
              >
                <Video className="mr-2 w-5 h-5" />
                Next Service: Sunday 12:30 PM PST
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('Events')}>
                  <Calendar className="mr-2 w-5 h-5" />
                  View All Events
                </Link>
              </Button>
            </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Temple Khet */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">About Temple Khet</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto mb-6" />
            <p className="text-[#4A4A4A] max-w-3xl mx-auto leading-relaxed">
              Temple Khet serves as the living heart of The Adept's College of Magicians. 
              All ministerial duties, religious services, ritual work, and initiatory cycles are conducted under its authority. 
              As the temple community, Temple Khet provides a sacred container for collective magical practice, 
              spiritual development, and the transmission of esoteric tradition.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <Card className="text-center border-none shadow-md">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#2D1B4E]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Landmark className="w-6 h-6 text-[#2D1B4E]" />
                </div>
                <h4 className="font-serif text-[#2D1B4E] mb-1">Ministry</h4>
                <p className="text-sm text-[#4A4A4A]">Pastoral care and spiritual guidance</p>
              </CardContent>
            </Card>
            <Card className="text-center border-none shadow-md">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#2D1B4E]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="w-6 h-6 text-[#2D1B4E]" />
                </div>
                <h4 className="font-serif text-[#2D1B4E] mb-1">Ritual</h4>
                <p className="text-sm text-[#4A4A4A]">Ceremonial services and magical rites</p>
              </CardContent>
            </Card>
            <Card className="text-center border-none shadow-md">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#2D1B4E]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Moon className="w-6 h-6 text-[#2D1B4E]" />
                </div>
                <h4 className="font-serif text-[#2D1B4E] mb-1">Initiation</h4>
                <p className="text-sm text-[#4A4A4A]">Sacred cycles of transformation</p>
              </CardContent>
            </Card>
            <Card className="text-center border-none shadow-md">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#2D1B4E]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-[#2D1B4E]" />
                </div>
                <h4 className="font-serif text-[#2D1B4E] mb-1">Community</h4>
                <p className="text-sm text-[#4A4A4A]">Fellowship of sincere seekers</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-[#C9A227]/30 bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] text-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 font-medium">Currently Offline</span>
                </div>
                <h3 className="text-2xl font-serif mb-4">Weekly Magical Mass</h3>
                <p className="text-white/70 mb-6">
                  Join Temple Khet every Sunday for our traditional magical mass, combining ceremonial 
                  ritual with community worship and magical instruction.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-white/80">
                    <Calendar className="w-5 h-5 text-[#C9A227]" />
                    <span>Every Sunday</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Clock className="w-5 h-5 text-[#C9A227]" />
                    <span>12:30 PM PST</span>
                  </div>
                </div>
                <Button className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]">
                  <Video className="mr-2 w-5 h-5" />
                  Join Live When Available
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif text-[#2D1B4E] mb-4">Temple Khet Schedule</h3>
                <p className="text-[#4A4A4A] mb-6">
                  Regular services and special rituals conducted by Temple Khet
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Weekly Mass</p>
                      <p className="text-sm text-[#4A4A4A]">Every Sunday</p>
                    </div>
                    <span className="text-[#C9A227]">12:30 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Full Moon Ritual</p>
                      <p className="text-sm text-[#4A4A4A]">Monthly (First Nocturnal Lunar Hour PST)</p>
                    </div>
                    <span className="text-[#C9A227]">Monthly</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Pagan Holidays</p>
                      <p className="text-sm text-[#4A4A4A]">8 times yearly</p>
                    </div>
                    <span className="text-[#C9A227]">Varies</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Initiation Cycles</p>
                      <p className="text-sm text-[#4A4A4A]">Annually (Starts Every Spring Equinox)</p>
                    </div>
                    <span className="text-[#C9A227]">Annually</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Resources Tabs */}
      <section className="py-16 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Community Resources
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <Tabs defaultValue="events" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto mb-8 bg-white">
              <TabsTrigger value="events" className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white">
                Upcoming Events
              </TabsTrigger>
              <TabsTrigger value="rituals" className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white">
                Published Rituals
              </TabsTrigger>
              <TabsTrigger value="newsletters" className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white">
                Newsletters
              </TabsTrigger>
            </TabsList>

            <TabsContent value="events">
              <div className="grid md:grid-cols-2 gap-6">
                {upcomingEvents.length === 0 ? (
                  <div className="col-span-2 text-center py-12">
                    <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-[#4A4A4A]">No upcoming events scheduled</p>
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
                        <Card 
                          className="border-none shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 bg-[#2D1B4E] rounded-xl flex items-center justify-center flex-shrink-0">
                                <EventIcon className="w-6 h-6 text-[#C9A227]" />
                              </div>
                              <div className="flex-1">
                                <Badge className="bg-[#C9A227]/10 text-[#C9A227] mb-2">{event.event_type}</Badge>
                                <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">{event.title}</h3>
                                <div className="flex items-center gap-4 text-[#4A4A4A] text-sm">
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
                <p className="text-[#4A4A4A]">No published rituals available yet</p>
                <p className="text-sm text-[#4A4A4A]/60 mt-2">Check back soon for new ritual publications</p>
              </div>
            </TabsContent>

            <TabsContent value="newsletters">
              {publishedNewsletters.length === 0 ? (
                <div className="text-center py-12">
                  <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-[#4A4A4A]">No newsletters available yet</p>
                  <p className="text-sm text-[#4A4A4A]/60 mt-2">Newsletters are published every New Moon</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {publishedNewsletters.map((nl, index) => (
                    <motion.div
                      key={nl.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link to={createPageUrl(`NewsletterView?id=${nl.id}`)}>
                        <Card className="border-none shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer">
                          <div className="h-32 bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] relative flex items-center justify-center">
                            {nl.cover_image_url && <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />}
                            <div className="relative z-10 text-center">
                              <p className="text-[#C9A227] text-xs tracking-widest uppercase">{nl.month} {nl.year}</p>
                              <h3 className="text-lg font-serif text-white mt-1">{nl.title || `${nl.month} ${nl.year} Newsletter`}</h3>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-[#4A4A4A]">{nl.month} Lunar Cycle</p>
                              <Badge className="bg-[#C9A227]/10 text-[#C9A227]">Read</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Event Detail Dialog */}
          <Dialog open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
            <DialogContent className="sm:max-w-lg">
              {selectedEvent && (() => {
                const EventIcon = eventTypeIcons[selectedEvent.event_type] || Sparkles;
                return (
                  <>
                    <DialogHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-[#2D1B4E] rounded-xl flex items-center justify-center">
                          <EventIcon className="w-5 h-5 text-[#C9A227]" />
                        </div>
                        <Badge className="bg-[#C9A227]/10 text-[#C9A227]">{selectedEvent.event_type}</Badge>
                        <Badge variant="outline">{selectedEvent.event_format}</Badge>
                      </div>
                      <DialogTitle className="text-2xl font-serif text-[#2D1B4E]">{selectedEvent.title}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-2">
                      {selectedEvent.image_url && (
                        <img src={selectedEvent.image_url} alt="" className="w-full h-48 object-cover rounded-lg" />
                      )}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                          <Calendar className="w-4 h-4 text-[#C9A227]" />
                          {format(new Date(selectedEvent.event_date), 'EEEE, MMMM d, yyyy')}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                          <Clock className="w-4 h-4 text-[#C9A227]" />
                          {format(new Date(selectedEvent.event_date), 'h:mm a')}
                        </div>
                      </div>
                      {selectedEvent.location && (
                        <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                          <Landmark className="w-4 h-4 text-[#C9A227]" />
                          {selectedEvent.location}
                        </div>
                      )}
                      {selectedEvent.description && (
                        <p className="text-[#4A4A4A] leading-relaxed whitespace-pre-wrap">{selectedEvent.description}</p>
                      )}
                      {selectedEvent.capacity && (
                        <p className="text-sm text-[#4A4A4A]/70">Capacity: {selectedEvent.capacity} attendees</p>
                      )}
                      {selectedEvent.meeting_link && (
                        <Button asChild className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]">
                          <a href={selectedEvent.meeting_link} target="_blank" rel="noopener noreferrer">
                            <Video className="w-4 h-4 mr-2" />
                            Join Online
                          </a>
                        </Button>
                      )}
                    </div>
                  </>
                );
              })()}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[#C9A227]/30 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F]">
                  <Heart className="w-12 h-12 text-[#C9A227] mb-6" />
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-4">
                   Join Temple Khet
                  </h3>
                  <p className="text-white/70 mb-6">
                   Become a recognized member of Temple Khet and receive:
                  </p>
                  <ul className="space-y-3 text-white/80">
                    <li className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#C9A227]" />
                      Official membership certificate
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#C9A227]" />
                      Access to members-only rituals
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#C9A227]" />
                      Private community forums
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#C9A227]" />
                      Discounts in the Bazaar
                    </li>
                  </ul>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h4 className="text-xl font-serif text-[#2D1B4E] mb-4">
                    Subscribe to Our Newsletter
                  </h4>
                  <p className="text-[#4A4A4A] mb-6">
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
                    <Button className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]">
                      Subscribe
                    </Button>
                  </div>
                  <div className="mt-8 pt-8 border-t">
                    <Button 
                      asChild
                      className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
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

      {/* Community Guidelines */}
      <section className="py-16 px-6 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif text-[#2D1B4E] mb-4">
            Temple Khet Values
          </h2>
          <p className="text-[#4A4A4A] leading-relaxed">
            Temple Khet welcomes all sincere seekers regardless of background, 
            tradition, or experience level. Our temple community is built on mutual respect, scholarly inquiry, 
            and the shared pursuit of magical knowledge. We maintain a sacred, inclusive space for 
            ritual practice, spiritual growth, and the continuation of the esoteric tradition.
          </p>
        </div>
      </section>
    </div>
  );
}