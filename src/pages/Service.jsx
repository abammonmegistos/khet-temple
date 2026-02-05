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
  Church,
  Sparkles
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
    ritual: Church,
    ceremony: Church,
    gathering: Users
  };

  const resources = [
    {
      title: "Opening Ritual Script",
      type: "PDF Document",
      size: "245 KB",
      icon: Scroll
    },
    {
      title: "Invocation of the Elements",
      type: "PDF Document",
      size: "128 KB",
      icon: Scroll
    },
    {
      title: "Banishing Ritual Guide",
      type: "PDF Document",
      size: "312 KB",
      icon: Scroll
    },
    {
      title: "Meditation Techniques",
      type: "PDF Document",
      size: "189 KB",
      icon: FileText
    }
  ];

  const newsletters = [
    { title: "The Adept's Lamp - February 2026", date: "Feb 1, 2026" },
    { title: "The Adept's Lamp - January 2026", date: "Jan 1, 2026" },
    { title: "The Adept's Lamp - December 2025", date: "Dec 1, 2025" },
    { title: "The Adept's Lamp - November 2025", date: "Nov 1, 2025" }
  ];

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
              <Users className="w-4 h-4 mr-2" />
              Community & Ministry
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              Join Our Magical Community
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              Online Esoteric Services & Occult Mass
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto mb-10">
              Experience the power of collective magical practice through our regular online services, 
              rituals, and community gatherings.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-8 py-6 text-lg"
              >
                <Video className="mr-2 w-5 h-5" />
                Next Service: Sunday 11 AM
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

      {/* Live Service Info */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-[#C9A227]/30 bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F] text-white">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 font-medium">Currently Offline</span>
                </div>
                <h3 className="text-2xl font-serif mb-4">Weekly Magical Mass</h3>
                <p className="text-white/70 mb-6">
                  Join us every Sunday for our traditional magical mass, combining ceremonial 
                  ritual with community worship and magical instruction.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-white/80">
                    <Calendar className="w-5 h-5 text-[#C9A227]" />
                    <span>Every Sunday</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Clock className="w-5 h-5 text-[#C9A227]" />
                    <span>11:00 AM EST / 4:00 PM GMT</span>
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
                <h3 className="text-2xl font-serif text-[#2D1B4E] mb-4">Service Schedule</h3>
                <p className="text-[#4A4A4A] mb-6">
                  Regular services and special rituals throughout the month
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Weekly Mass</p>
                      <p className="text-sm text-[#4A4A4A]">Every Sunday</p>
                    </div>
                    <span className="text-[#C9A227]">11:00 AM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Full Moon Ritual</p>
                      <p className="text-sm text-[#4A4A4A]">Monthly</p>
                    </div>
                    <span className="text-[#C9A227]">8:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">New Moon Working</p>
                      <p className="text-sm text-[#4A4A4A]">Monthly</p>
                    </div>
                    <span className="text-[#C9A227]">9:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-lg">
                    <div>
                      <p className="font-medium text-[#2D1B4E]">Sabbat Celebrations</p>
                      <p className="text-sm text-[#4A4A4A]">8 times yearly</p>
                    </div>
                    <span className="text-[#C9A227]">Varies</span>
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
                        <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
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
              <div className="grid md:grid-cols-2 gap-6">
                {resources.map((resource, index) => (
                  <motion.div
                    key={resource.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-none shadow-md hover:shadow-lg transition-shadow group cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#1E3A5F] rounded-xl flex items-center justify-center group-hover:bg-[#2D1B4E] transition-colors">
                            <resource.icon className="w-6 h-6 text-[#C9A227]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-[#2D1B4E] group-hover:text-[#C9A227] transition-colors">
                              {resource.title}
                            </h3>
                            <p className="text-sm text-[#4A4A4A]">{resource.type} • {resource.size}</p>
                          </div>
                          <Download className="w-5 h-5 text-[#4A4A4A] group-hover:text-[#C9A227] transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="newsletters">
              <div className="grid md:grid-cols-2 gap-6">
                {newsletters.map((newsletter, index) => (
                  <motion.div
                    key={newsletter.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-none shadow-md hover:shadow-lg transition-shadow group cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#C9A227]/10 rounded-xl flex items-center justify-center">
                            <Mail className="w-6 h-6 text-[#C9A227]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-[#2D1B4E] group-hover:text-[#C9A227] transition-colors">
                              {newsletter.title}
                            </h3>
                            <p className="text-sm text-[#4A4A4A]">{newsletter.date}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[#4A4A4A] group-hover:text-[#C9A227] transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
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
                    Become a Recognized Member
                  </h3>
                  <p className="text-white/70 mb-6">
                    Join our congregation as a recognized member and receive:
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
                    <Button asChild className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white">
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
            Our Community Values
          </h2>
          <p className="text-[#4A4A4A] leading-relaxed">
            The Adept's College of Magicians welcomes all sincere seekers regardless of background, 
            tradition, or experience level. Our community is built on mutual respect, scholarly inquiry, 
            and the shared pursuit of magical knowledge. We maintain a safe, inclusive space for 
            learning and spiritual growth.
          </p>
        </div>
      </section>
    </div>
  );
}