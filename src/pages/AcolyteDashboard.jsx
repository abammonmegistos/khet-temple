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
  LogOut,
  Heart
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';

export default function AcolyteDashboard() {
  const [user, setUser] = useState(null);
  const [copied, setCopied] = useState(false);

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
        user_email: user.email
      });
      return memberships[0] || null;
    },
    enabled: !!user,
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['documents'],
    queryFn: () => base44.entities.Document.filter({
      access_level: 'acolyte'
    }, '-publish_date'),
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
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Sparkles className="w-12 h-12 text-[#C9A227] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">No Membership Found</h2>
            <p className="text-[#4A4A4A] mb-6">You don't have an active membership yet.</p>
            <Button asChild className="bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white">
              <Link to={createPageUrl('AcolyteApplication')}>Apply for Membership</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (membership.status === 'pending_verification' || membership.status === 'pending') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-[#C9A227]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-[#C9A227]" />
            </div>
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Under Review</h2>
            <p className="text-[#4A4A4A] mb-6">
              {membership.status === 'pending_verification' 
                ? 'Please verify your email to complete your application. Check your inbox for a verification code.'
                : 'Your membership application is currently under review. You\'ll receive an email once an administrator has made a decision.'
              }
            </p>
            <Button asChild variant="outline" className="border-[#2D1B4E] text-[#2D1B4E]">
              <Link to={createPageUrl('Home')}>Return Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const newsletters = documents.filter(d => d.type === 'newsletter');
  const rituals = documents.filter(d => d.type === 'ritual');
  const library = documents.filter(d => d.type === 'library');
  const indoctrination = documents.filter(d => d.type === 'indoctrination');

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <Badge className="bg-purple-100 text-purple-800 mb-3">
                <Sparkles className="w-4 h-4 mr-2" />
                Acolyte Member
              </Badge>
            </div>
            <Button
              onClick={() => base44.auth.logout()}
              variant="outline"
              className="text-white border-white/50 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl md:text-4xl font-serif">
              Welcome, {user.username || user.full_name}
            </h1>
            {membership.patron_tier && membership.patron_tier !== 'none' && (
              <Badge className="bg-[#C9A227] text-white">
                <Heart className="w-3 h-3 mr-1" />
                {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)} Patron
              </Badge>
            )}
          </div>
          <p className="text-white/70 mb-4">
            {user.location || 'Member of The Adept\'s College of Magicians'}
          </p>
          {membership.membership_id && (
            <div className="flex items-center gap-2">
              <IdCard className="w-4 h-4" />
              <span className="text-sm">Membership ID: {membership.membership_id}</span>
            </div>
          )}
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
                {membership.membership_id || 'Pending approval'}
              </code>
              <p className="text-xs text-[#4A4A4A] mb-3">
                Your certificate of indoctrination and Esoteric Temple ID will be mailed upon completion of indoctrination.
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
              <p className="text-sm text-[#4A4A4A] mb-3">Your 5% discount code:</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono">
                  {membership.discount_code}
                </code>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => copyToClipboard(membership.discount_code)}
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

          {/* Patron Status */}
          <Card className="border-[#C9A227]">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#C9A227]" />
                Monthly Patronage
              </CardTitle>
            </CardHeader>
            <CardContent>
              {membership.patron_tier && membership.patron_tier !== 'none' ? (
                <div>
                  <Badge className="bg-[#C9A227]/10 text-[#C9A227] border-[#C9A227]/30 mb-3">
                    {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)} Patron
                  </Badge>
                  <p className="text-sm text-[#4A4A4A] mb-3">
                    ${membership.patron_amount}/month — Thank you for your support!
                  </p>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    asChild
                  >
                    <Link to={createPageUrl('Patrons')}>Manage Patronage</Link>
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-[#4A4A4A] mb-4">
                    Support our mission with a monthly donation and earn special perks
                  </p>
                  <Button 
                    className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]"
                    asChild
                  >
                    <Link to={createPageUrl('Patrons')}>Become a Monthly Patron</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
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
        </Tabs>
      </div>
    </div>
  );
}