import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, 
  Calendar,
  Download,
  Mail,
  BookOpen,
  Gift,
  Copy,
  Check,
  ExternalLink,
  IdCard,
  Video,
  Crown,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import TierUpgradeDialog from '../components/TierUpgradeDialog';

export default function AcolyteDashboard() {
  const [user, setUser] = useState(null);
  const [copied, setCopied] = useState(false);
  const [upgradeDialogOpen, setUpgradeDialogOpen] = useState(false);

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

  const { data: documents = [] } = useQuery({
    queryKey: ['documents'],
    queryFn: () => base44.entities.Document.list('-publish_date'),
    enabled: !!membership,
  });

  const { data: events = [] } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list('-event_date', 10),
    enabled: !!membership,
  });

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>No Active Membership</CardTitle>
            <CardDescription>
              You need an active membership to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.href = '/'} className="w-full">
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const tier = membership.tier;
  const tierConfig = {
    acolyte: { name: 'Acolyte', color: 'bg-green-100 text-green-800', icon: Sparkles, discount: '5%', code: membership.discount_code },
    neophyte: { name: 'Neophyte', color: 'bg-blue-100 text-blue-800', icon: Sparkles, discount: 'WASPSH144', code: 'WASPSH144' },
    initiate: { name: 'Initiate', color: 'bg-purple-100 text-purple-800', icon: BookOpen, discount: 'DEHARAYUZ416 (10%)', code: 'DEHARAYUZ416' },
    adeptus: { name: 'Adeptus', color: 'bg-amber-100 text-amber-800', icon: Crown, discount: 'DEHYDEZ441 (20%)', code: 'DEHYDEZ441' }
  };
  const currentTier = tierConfig[tier] || tierConfig.acolyte;

  const newsletters = documents.filter(d => d.type === 'newsletter');
  const rituals = documents.filter(d => d.type === 'ritual');
  const library = documents.filter(d => d.type === 'library');
  const indoctrination = documents.filter(d => d.type === 'indoctrination');

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <Badge className={currentTier.color + " mb-3"}>
            <currentTier.icon className="w-4 h-4 mr-2" />
            {currentTier.name} Member
          </Badge>
          <h1 className="text-3xl md:text-4xl font-serif mb-2">
            Welcome, {user.username || user.full_name}
          </h1>
          <p className="text-white/70 mb-4">
            {user.location || `${currentTier.name} of The Adept's College of Magicians`}
          </p>
          <div className="flex items-center gap-2">
            <IdCard className="w-4 h-4" />
            <span className="text-sm">Membership ID: {user.membership_id || membership.id.substring(0, 8).toUpperCase()}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Membership ID Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <IdCard className="w-5 h-5 text-[#C9A227]" />
                Membership ID
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="block bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono mb-3">
                {user.membership_id}
              </code>
              <p className="text-xs text-[#4A4A4A] mb-3">
                Your certificate of indoctrination and church ID will be mailed upon completion of indoctrination.
              </p>
              <Badge variant="outline" className={
                user.indoctrination_status === 'completed' 
                  ? 'border-green-500 text-green-700' 
                  : 'border-yellow-500 text-yellow-700'
              }>
                {user.indoctrination_status === 'completed' ? 'Completed' : 
                 user.indoctrination_status === 'in_progress' ? 'In Progress' : 'Not Started'}
              </Badge>
            </CardContent>
          </Card>

          {/* Bazaar Discount */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Gift className="w-5 h-5 text-[#C9A227]" />
                Bazaar Discount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#4A4A4A] mb-3">Your {currentTier.discount} discount code:</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono">
                  {currentTier.code}
                </code>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => copyToClipboard(currentTier.code)}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              <Button 
                className="w-full mt-4" 
                variant="outline"
                onClick={() => window.location.href = '/bazaar'}
              >
                Visit Bazaar
              </Button>
            </CardContent>
          </Card>

          {/* Discord Server (Neophyte+) */}
          {['neophyte', 'initiate', 'adeptus'].includes(tier) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#5865F2]" />
                  Discord Server
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Join our exclusive member community
                </p>
                <Button 
                  className="w-full bg-[#5865F2] hover:bg-[#4752C4]"
                  onClick={() => window.open('https://discord.gg/your-server', '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Join Discord
                </Button>
              </CardContent>
            </Card>
          )}

          {/* LiveGrimoire Code (Neophyte+) */}
          {['neophyte', 'initiate', 'adeptus'].includes(tier) && (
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
                    {membership.livegrimoire_code || 'Generating...'}
                  </code>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => copyToClipboard(membership.livegrimoire_code)}
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upgrade */}
          {tier === 'acolyte' && (
            <Card className="border-[#C9A227]">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#C9A227]" />
                  Upgrade Membership
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Unlock premium benefits with a paid membership tier
                </p>
                <Button 
                  className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
                  onClick={() => setUpgradeDialogOpen(true)}
                >
                  View Tiers
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="indoctrination" className="space-y-6">
          <TabsList className="bg-white">
            <TabsTrigger value="indoctrination">
              <BookOpen className="w-4 h-4 mr-2" />
              Indoctrination
            </TabsTrigger>
            <TabsTrigger value="newsletters">
              <Mail className="w-4 h-4 mr-2" />
              Newsletters
            </TabsTrigger>
            <TabsTrigger value="rituals">
              <Sparkles className="w-4 h-4 mr-2" />
              Rituals
            </TabsTrigger>
            <TabsTrigger value="library">
              <BookOpen className="w-4 h-4 mr-2" />
              Library
            </TabsTrigger>
            <TabsTrigger value="events">
              <Calendar className="w-4 h-4 mr-2" />
              Events
            </TabsTrigger>
            {['initiate', 'adeptus'].includes(tier) && (
              <TabsTrigger value="livestream">
                <Video className="w-4 h-4 mr-2" />
                Private Livestream
              </TabsTrigger>
            )}
            {tier === 'adeptus' && (
              <>
                <TabsTrigger value="exclusive">
                  <Crown className="w-4 h-4 mr-2" />
                  Exclusive Content
                </TabsTrigger>
                <TabsTrigger value="sessions">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book a Session
                </TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="indoctrination">
            <Card>
              <CardHeader>
                <CardTitle>Indoctrination Materials</CardTitle>
                <CardDescription>
                  Complete these documents to finish your indoctrination process
                </CardDescription>
              </CardHeader>
              <CardContent>
                {indoctrination.length === 0 ? (
                  <p className="text-center text-[#4A4A4A] py-8">No documents available yet</p>
                ) : (
                  <div className="space-y-3">
                    {indoctrination.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium text-[#2D1B4E]">{doc.title}</h3>
                          <p className="text-sm text-[#4A4A4A]">{doc.description}</p>
                        </div>
                        <Button variant="outline" onClick={() => window.open(doc.file_url, '_blank')}>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="newsletters">
            <div className="space-y-4">
              {newsletters.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Mail className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
                    <p className="text-[#4A4A4A]">No newsletters available yet</p>
                  </CardContent>
                </Card>
              ) : (
                newsletters.map((newsletter) => (
                  <Card key={newsletter.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-serif text-[#2D1B4E] mb-1">{newsletter.title}</h3>
                          <p className="text-sm text-[#4A4A4A]">{newsletter.publish_date}</p>
                        </div>
                        <Button variant="outline" onClick={() => window.open(newsletter.file_url, '_blank')}>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="rituals">
            <div className="grid md:grid-cols-2 gap-4">
              {rituals.length === 0 ? (
                <Card className="md:col-span-2">
                  <CardContent className="p-8 text-center">
                    <Sparkles className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
                    <p className="text-[#4A4A4A]">No rituals available yet</p>
                  </CardContent>
                </Card>
              ) : (
                rituals.map((ritual) => (
                  <Card key={ritual.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-[#2D1B4E]" />
                          </div>
                          <div>
                            <h3 className="font-medium text-[#2D1B4E]">{ritual.title}</h3>
                            <p className="text-xs text-[#4A4A4A]">PDF</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => window.open(ritual.file_url, '_blank')}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="library">
            <div className="grid md:grid-cols-2 gap-4">
              {library.length === 0 ? (
                <Card className="md:col-span-2">
                  <CardContent className="p-8 text-center">
                    <BookOpen className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
                    <p className="text-[#4A4A4A]">No library documents available yet</p>
                  </CardContent>
                </Card>
              ) : (
                library.map((doc) => (
                  <Card key={doc.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-[#2D1B4E]" />
                          </div>
                          <div>
                            <h3 className="font-medium text-[#2D1B4E]">{doc.title}</h3>
                            <p className="text-xs text-[#4A4A4A]">PDF</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => window.open(doc.file_url, '_blank')}>
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="events">
            <div className="space-y-4">
              {events.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Calendar className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
                    <p className="text-[#4A4A4A]">No upcoming events</p>
                  </CardContent>
                </Card>
              ) : (
                events.map((event) => (
                  <Card key={event.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-serif text-[#2D1B4E] mb-1">{event.title}</h3>
                          <p className="text-sm text-[#4A4A4A] mb-2">{event.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(event.event_date).toLocaleDateString()}
                            </span>
                            <Badge variant="outline">{event.event_format}</Badge>
                          </div>
                        </div>
                        <Button asChild>
                          <Link to={createPageUrl('Events')}>
                            View Details
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Private Livestream (Initiate+) */}
          {['initiate', 'adeptus'].includes(tier) && (
            <TabsContent value="livestream">
              <Card>
                <CardHeader>
                  <CardTitle>Private Livestreams</CardTitle>
                  <CardDescription>Exclusive conjuration events for Initiate and Adeptus members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-[#4A4A4A] py-8">No upcoming private streams scheduled</p>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Exclusive Content (Adeptus only) */}
          {tier === 'adeptus' && (
            <TabsContent value="exclusive">
              <Card>
                <CardHeader>
                  <CardTitle>Exclusive YouTube Content</CardTitle>
                  <CardDescription>Private videos from our archive</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-[#4A4A4A] py-8">Exclusive content coming soon</p>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Book Sessions (Adeptus only) */}
          {tier === 'adeptus' && (
            <TabsContent value="sessions">
              <Card>
                <CardHeader>
                  <CardTitle>Book a Private Session</CardTitle>
                  <CardDescription>1 credit per 3 months • Book with Dr. Stone or Abammon</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-amber-900 mb-1">Session Credits</p>
                      <p className="text-2xl font-bold text-amber-700">1 Available</p>
                      <p className="text-xs text-amber-600 mt-1">Next credit: {new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                    </div>
                    <Button className="w-full" disabled>
                      Book Session (Coming Soon)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>

      <TierUpgradeDialog 
        open={upgradeDialogOpen} 
        onOpenChange={setUpgradeDialogOpen}
        userEmail={user.email}
      />
    </div>
  );
}