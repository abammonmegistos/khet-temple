import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Sparkles, 
  Calendar, 
  BookOpen, 
  Video,
  Gift,
  Mail,
  MessageSquare,
  Download,
  Crown,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';

export default function MemberDashboard() {
  const [user, setUser] = useState(null);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (error) {
        window.location.href = '/';
      }
    };
    fetchUser();
  }, []);

  const { data: membership } = useQuery({
    queryKey: ['membership', user?.email],
    queryFn: async () => {
      const memberships = await base44.entities.Membership.filter({ 
        user_email: user.email,
        status: 'active'
      });
      return memberships[0] || null;
    },
    enabled: !!user,
  });

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-[#C9A227] mx-auto mb-4 animate-pulse" />
          <p className="text-[#2D1B4E]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Crown className="w-12 h-12 text-[#C9A227] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">No Active Membership</h2>
            <p className="text-[#4A4A4A] mb-6">
              You don't have an active membership yet. Join us to unlock exclusive benefits!
            </p>
            <Button 
              className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
              onClick={() => window.location.href = '/patrons'}
            >
              View Membership Options
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const tierConfig = {
    acolyte: {
      name: 'Acolyte',
      color: 'bg-green-100 text-green-800',
      icon: Sparkles,
      discount: '5%'
    },
    neophyte: {
      name: 'Neophyte',
      color: 'bg-blue-100 text-blue-800',
      icon: Sparkles,
      discount: 'WASPSH144'
    },
    initiate: {
      name: 'Initiate',
      color: 'bg-purple-100 text-purple-800',
      icon: BookOpen,
      discount: '10%'
    },
    adeptus: {
      name: 'Adeptus',
      color: 'bg-amber-100 text-amber-800',
      icon: Crown,
      discount: '20%'
    }
  };

  const currentTier = tierConfig[membership.tier] || tierConfig.acolyte;
  const TierIcon = currentTier.icon;

  const upcomingStreams = [
    { title: "Weekly Magical Mass", date: "Every Sunday at 7 PM EST", live: true },
    { title: "Full Moon Ritual", date: "February 12, 2026 at 8 PM EST" },
    { title: "Monthly Conjuration", date: "February 20, 2026 at 7 PM EST" }
  ];

  const newsletters = [
    { title: "January 2026 - New Moon Workings", date: "2026-01-15" },
    { title: "December 2025 - Winter Solstice Edition", date: "2025-12-21" },
    { title: "November 2025 - Scorpio Season Insights", date: "2025-11-01" }
  ];

  const downloads = [
    { title: "Beginner's Guide to Ritual Magic", type: "PDF" },
    { title: "Planetary Hours Calculator", type: "XLSX" },
    { title: "Sacred Geometry Templates", type: "PDF" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start justify-between">
            <div>
              <Badge className={`${currentTier.color} mb-3`}>
                <TierIcon className="w-4 h-4 mr-2" />
                {currentTier.name} Member
              </Badge>
              <h1 className="text-3xl md:text-4xl font-serif mb-2">
                Welcome back, {user.full_name}
              </h1>
              <p className="text-white/70">
                Your magical journey continues here
              </p>
            </div>
            <Button 
              variant="outline" 
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              onClick={() => window.location.href = '/patrons'}
            >
              Manage Membership
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* LiveGrimoire Access */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#C9A227]" />
                LiveGrimoire Premium
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#4A4A4A] mb-3">Your premium access code:</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono">
                  {membership.livegrimoire_code || 'LG-' + user.id.slice(0, 8).toUpperCase()}
                </code>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => copyToClipboard(membership.livegrimoire_code || 'LG-' + user.id.slice(0, 8).toUpperCase(), 'grimoire')}
                >
                  {copied === 'grimoire' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Discount Code */}
          {currentTier.discount && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Gift className="w-5 h-5 text-[#C9A227]" />
                  Bazaar Discount
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#4A4A4A] mb-3">Your discount code:</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono">
                    {membership.tier === 'neophyte' || membership.tier === 'acolyte' ? 'WASPSH144' : (membership.discount_code || `${membership.tier.toUpperCase()}-${user.id.slice(0, 6).toUpperCase()}`)}
                  </code>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => copyToClipboard(membership.tier === 'neophyte' || membership.tier === 'acolyte' ? 'WASPSH144' : (membership.discount_code || `${membership.tier.toUpperCase()}-${user.id.slice(0, 6).toUpperCase()}`), 'discount')}
                  >
                    {copied === 'discount' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Discord Access */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#C9A227]" />
                Community
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#4A4A4A] mb-3">Join our private Discord server</p>
              <Button 
                className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white"
                onClick={() => window.open('https://discord.gg/yourserver', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Join Discord
              </Button>
            </CardContent>
          </Card>

          {/* Adeptus: Quarterly Session Booking */}
          {membership.tier === 'adeptus' && (
            <Card className="md:col-span-3 border-2 border-[#C9A227]">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#C9A227]" />
                  Book Your Quarterly Consultation
                </CardTitle>
                <CardDescription>
                  As an Adeptus member, you get a 1-on-1 session with our clergy each quarter
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
                  onClick={() => window.open('https://calendly.com/yourlink?coupon=ADEPTUS', '_blank')}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Your Session
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue={membership.tier === 'neophyte' ? 'events' : 'livestreams'} className="space-y-6">
          <TabsList className="bg-white">
            {membership.tier !== 'neophyte' && (
              <TabsTrigger value="livestreams">
                <Video className="w-4 h-4 mr-2" />
                Livestreams
              </TabsTrigger>
            )}
            {membership.tier === 'neophyte' && (
              <TabsTrigger value="events">
                <Calendar className="w-4 h-4 mr-2" />
                Events Calendar
              </TabsTrigger>
            )}
            <TabsTrigger value="newsletters">
              <Mail className="w-4 h-4 mr-2" />
              Newsletters
            </TabsTrigger>
            <TabsTrigger value="downloads">
              <Download className="w-4 h-4 mr-2" />
              Downloads
            </TabsTrigger>
            {membership.tier === 'adeptus' && (
              <TabsTrigger value="courses">
                <BookOpen className="w-4 h-4 mr-2" />
                Courses
              </TabsTrigger>
            )}
          </TabsList>

          {membership.tier === 'neophyte' && (
            <TabsContent value="events">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#C9A227]" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>
                    View our calendar of community gatherings, rituals, and ceremonies
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingStreams.map((stream, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                        <div>
                          <h4 className="font-medium text-[#2D1B4E]">{stream.title}</h4>
                          <p className="text-sm text-[#4A4A4A]">{stream.date}</p>
                        </div>
                        {stream.live && (
                          <Badge className="bg-red-500 text-white">
                            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                            LIVE NOW
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.location.href = '/events'}
                  >
                    View Full Calendar
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          <TabsContent value="livestreams">
            <div className="space-y-4">
              {upcomingStreams.map((stream, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-serif text-[#2D1B4E] text-lg">{stream.title}</h3>
                          {stream.live && (
                            <Badge className="bg-red-500 text-white">
                              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                              LIVE
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-[#4A4A4A]">{stream.date}</p>
                      </div>
                      <Button 
                        className={stream.live ? "bg-red-500 hover:bg-red-600 text-white" : ""}
                        onClick={() => window.open('https://youtube.com/discovrse', '_blank')}
                      >
                        {stream.live ? 'Watch Now' : 'Set Reminder'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {(membership.tier === 'initiate' || membership.tier === 'adeptus') && (
                <>
                  <Separator className="my-6" />
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Video className="w-5 h-5 text-[#C9A227]" />
                        Livestream Archive
                      </CardTitle>
                      <CardDescription>
                        Access past rituals and conjuration recordings
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        variant="outline"
                        onClick={() => window.open('https://youtube.com/discovrse/members', '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Archive
                      </Button>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </TabsContent>

          <TabsContent value="newsletters">
            <div className="space-y-4">
              {newsletters.map((newsletter, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-serif text-[#2D1B4E] mb-1">{newsletter.title}</h3>
                        <p className="text-sm text-[#4A4A4A]">{newsletter.date}</p>
                      </div>
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="downloads">
            <div className="grid md:grid-cols-2 gap-4">
              {downloads.map((download, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center">
                          <Download className="w-5 h-5 text-[#2D1B4E]" />
                        </div>
                        <div>
                          <h3 className="font-medium text-[#2D1B4E]">{download.title}</h3>
                          <p className="text-xs text-[#4A4A4A]">{download.type}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {membership.tier === 'adeptus' && (
            <TabsContent value="courses">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-[#C9A227]" />
                    Exclusive Course Library
                  </CardTitle>
                  <CardDescription>
                    Advanced techniques and esoteric teachings for Adeptus members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Card className="border-[#C9A227]/20">
                      <CardContent className="p-4">
                        <h4 className="font-serif text-[#2D1B4E] mb-2">Advanced Planetary Magic</h4>
                        <p className="text-sm text-[#4A4A4A] mb-3">12 lessons • 6 hours</p>
                        <Button size="sm" className="bg-[#2D1B4E] hover:bg-[#1E3A5F]">
                          Start Course
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-[#C9A227]/20">
                      <CardContent className="p-4">
                        <h4 className="font-serif text-[#2D1B4E] mb-2">Ceremonial Invocations Masterclass</h4>
                        <p className="text-sm text-[#4A4A4A] mb-3">8 lessons • 4 hours</p>
                        <Button size="sm" className="bg-[#2D1B4E] hover:bg-[#1E3A5F]">
                          Start Course
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>

        {/* Credits Notice */}
        {membership.tier === 'neophyte' && (
          <Card className="mt-6 border-[#C9A227]/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#C9A227] mt-1" />
                <div>
                  <h3 className="font-serif text-[#2D1B4E] mb-1">Video Credits</h3>
                  <p className="text-sm text-[#4A4A4A]">
                    Your name will appear in the credits of our next DISCOVRSE video releasing on February 15, 2026
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}