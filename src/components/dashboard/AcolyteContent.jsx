import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { 
  Sparkles, Calendar, Download, Mail, BookOpen, Gift, Copy, Check, 
  IdCard, Heart, GraduationCap, Skull, Crown
} from 'lucide-react';
import SeminaryApplicationForm from '../student/SeminaryApplicationForm';
import NewslettersList from '../newsletter/NewslettersList';
import InitiationTab from './InitiationTab';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import EventDetailDialog from '../events/EventDetailDialog';
import { formatEventDate } from '../utils/formatEventDate';
import { isInitiated } from '../utils/initiationStatus';

export default function AcolyteContent({ user, membership }) {
  const [copied, setCopied] = useState(false);
  const [promoCopied, setPromoCopied] = useState(false);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const { data: documents = [] } = useQuery({
    queryKey: ['documents'],
    queryFn: () => base44.entities.Document.filter({ access_level: 'acolyte' }, '-publish_date'),
    enabled: !!membership && membership.status === 'active',
  });

  const { data: events = [] } = useQuery({
    queryKey: ['events'],
    queryFn: () => base44.entities.Event.list('-event_date', 10),
    enabled: !!membership && membership.status === 'active',
  });

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const newsletters = documents.filter(d => d.type === 'newsletter');
  const rituals = documents.filter(d => d.type === 'ritual');
  const library = documents.filter(d => d.type === 'library');
  const indoctrination = documents.filter(d => d.type === 'indoctrination');

  const copyPromoCode = () => {
    navigator.clipboard.writeText('OSIRIANPRO');
    setPromoCopied(true);
    setTimeout(() => setPromoCopied(false), 2000);
  };

  return (
    <div>
      {/* LiveGrimoire Promo for Magus Patrons */}
      {membership.patron_tier === 'magus' && (
        <div className="mb-6">
          <Card className="bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-white overflow-hidden">
            <CardContent className="p-6 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center">
                    <Crown className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg">LiveGrimoire Premium — Free for Magus Patrons</h3>
                    <p className="text-white/80 text-sm mt-0.5">As a Magus-tier patron, you receive a free premium subscription to LiveGrimoire.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <code className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg text-sm font-mono tracking-wider">
                    OSIRIANPRO
                  </code>
                  <Button size="icon" variant="ghost" className="text-white hover:bg-white/20" onClick={copyPromoCode}>
                    {promoCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Seminary / Student Portal — HIDDEN UNTIL LAUNCH
      {membership.is_student && membership.student_status === 'active' && (
        <div className="mb-6">
          <Card className="bg-gradient-to-r from-[#1a3f8f] to-[#2D1B4E] text-white">
            <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8" />
                <div>
                  <h3 className="font-serif text-lg">Student Portal</h3>
                  <p className="text-white/70 text-sm">{membership.program} • ID: {membership.student_id}</p>
                </div>
              </div>
              <Button asChild className="bg-white text-[#1a3f8f] hover:bg-white/90">
                <Link to={createPageUrl('StudentPortal')}>
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Open Student Portal
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {membership.is_student && membership.student_status === 'applicant' && (
        <div className="mb-6">
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-yellow-600" />
              <div>
                <h3 className="font-medium text-[#2D1B4E]">Seminary Application Pending</h3>
                <p className="text-sm text-[#4A4A4A]">Your application for {membership.program} is under review.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {!membership.is_student && (
        <div className="mb-6">
          <Card className="border-[#1a3f8f]/20">
            <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-[#1a3f8f]" />
                <div>
                  <h3 className="font-medium text-[#2D1B4E]">College Seminary</h3>
                  <p className="text-sm text-[#4A4A4A]">Pursue theological and esoteric studies</p>
                </div>
              </div>
              <Dialog open={applyDialogOpen} onOpenChange={setApplyDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[#1a3f8f] hover:bg-[#153278]">
                    <GraduationCap className="w-4 h-4 mr-2" />
                    Apply for Seminary
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <SeminaryApplicationForm 
                    membership={membership} 
                    onApplicationSubmitted={() => setApplyDialogOpen(false)} 
                  />
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      )}
      END HIDDEN UNTIL LAUNCH */}

      {/* Initiation CTA */}
      {!isInitiated(membership) && (
        <div className="mb-6">
          <Card className="border-[#2D1B4E]/20">
            <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Skull className="w-6 h-6 text-[#2D1B4E]" />
                <div>
                  <h3 className="font-medium text-[#2D1B4E]">Spring Equinox Initiation</h3>
                  <p className="text-sm text-[#4A4A4A]">Apply to enter the Nigredo initiation cycle</p>
                </div>
              </div>
              <Button className="bg-[#2D1B4E] hover:bg-[#1E3A5F]" asChild>
                <Link to={createPageUrl('InitiationApplication')}>
                  <Skull className="w-4 h-4 mr-2" />
                  Apply for the Spring Equinox Initiation
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {isInitiated(membership) && (
        <div className="mb-6">
          <Card className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] text-white">
            <CardContent className="p-6 flex items-center gap-3">
              <Skull className="w-8 h-8" />
              <div>
                <h3 className="font-serif text-lg">{membership.nigredo_status === 'approved' ? 'Nigredo' : membership.nigredo_status.charAt(0).toUpperCase() + membership.nigredo_status.slice(1)}</h3>
                <p className="text-white/70 text-sm">You have been initiated into the Great Work.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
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

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#C9A227]" />
              Bazaar Discount
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[#4A4A4A] mb-3">Your {membership.patron_tier === 'magus' ? '20%' : '5%'} discount code:</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-[#2D1B4E]/5 px-3 py-2 rounded text-sm font-mono">
                {membership.discount_code}
              </code>
              <Button size="icon" variant="outline" onClick={() => copyToClipboard(membership.discount_code)}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <Button className="w-full mt-4" variant="outline" onClick={() => window.location.href = '/bazaar'}>
              Visit Bazaar
            </Button>
          </CardContent>
        </Card>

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
                <Button className="w-full" variant="outline" asChild>
                  <Link to={createPageUrl('Patrons')}>Manage Patronage</Link>
                </Button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Support our mission with a monthly donation and earn special perks
                </p>
                <Button className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]" asChild>
                  <Link to={createPageUrl('Patrons')}>Become a Monthly Patron</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue={isInitiated(membership) ? 'initiation' : 'indoctrination'} className="space-y-6">
        <TabsList className="bg-white flex-wrap h-auto gap-1">
          {isInitiated(membership) && (
            <TabsTrigger value="initiation" className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white">
              <Skull className="w-4 h-4 mr-2" />Initiation
            </TabsTrigger>
          )}
          <TabsTrigger value="indoctrination"><BookOpen className="w-4 h-4 mr-2" />Indoctrination</TabsTrigger>
          <TabsTrigger value="newsletters"><Mail className="w-4 h-4 mr-2" />Newsletters</TabsTrigger>
          <TabsTrigger value="rituals"><Sparkles className="w-4 h-4 mr-2" />Rituals</TabsTrigger>
          <TabsTrigger value="library"><BookOpen className="w-4 h-4 mr-2" />Library</TabsTrigger>
          <TabsTrigger value="events"><Calendar className="w-4 h-4 mr-2" />Events</TabsTrigger>
        </TabsList>

        {isInitiated(membership) && (
          <TabsContent value="initiation">
            <InitiationTab membership={membership} />
          </TabsContent>
        )}

        <TabsContent value="indoctrination">
          <Card>
            <CardHeader>
              <CardTitle>Indoctrination Materials</CardTitle>
              <CardDescription>Complete these documents to finish your indoctrination process</CardDescription>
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
                        <Download className="w-4 h-4 mr-2" />Download
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="newsletters">
          <NewslettersList />
        </TabsContent>

        <TabsContent value="rituals">
          <div className="grid md:grid-cols-2 gap-4">
            {rituals.length === 0 ? (
              <Card className="md:col-span-2"><CardContent className="p-8 text-center"><Sparkles className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" /><p className="text-[#4A4A4A]">No rituals available yet</p></CardContent></Card>
            ) : rituals.map((r) => (
              <Card key={r.id}><CardContent className="p-6"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-[#2D1B4E]" /></div><div><h3 className="font-medium text-[#2D1B4E]">{r.title}</h3><p className="text-xs text-[#4A4A4A]">PDF</p></div></div><Button size="sm" variant="outline" onClick={() => window.open(r.file_url, '_blank')}><Download className="w-4 h-4" /></Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="library">
          <div className="grid md:grid-cols-2 gap-4">
            {library.length === 0 ? (
              <Card className="md:col-span-2"><CardContent className="p-8 text-center"><BookOpen className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" /><p className="text-[#4A4A4A]">No library documents available yet</p></CardContent></Card>
            ) : library.map((doc) => (
              <Card key={doc.id}><CardContent className="p-6"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-[#2D1B4E]/10 rounded-lg flex items-center justify-center"><BookOpen className="w-5 h-5 text-[#2D1B4E]" /></div><div><h3 className="font-medium text-[#2D1B4E]">{doc.title}</h3><p className="text-xs text-[#4A4A4A]">PDF</p></div></div><Button size="sm" variant="outline" onClick={() => window.open(doc.file_url, '_blank')}><Download className="w-4 h-4" /></Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events">
          <div className="space-y-4">
            {events.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Calendar className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" /><p className="text-[#4A4A4A]">No upcoming events</p></CardContent></Card>
            ) : events.map((event) => (
              <Card key={event.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedEvent(event)}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-[#2D1B4E] mb-1">{event.title}</h3>
                      <p className="text-sm text-[#4A4A4A] mb-2 line-clamp-2">{event.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatEventDate(event.event_date, 'MMM d, yyyy')}
                        </span>
                        <Badge variant="outline">{event.event_format}</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <EventDetailDialog
            event={selectedEvent}
            open={!!selectedEvent}
            onClose={() => setSelectedEvent(null)}
            isAdmin={false}
            onEdit={() => {}}
            hasRSVPd={false}
            onRSVP={() => {}}
            onCancelRSVP={() => {}}
            rsvpLoading={false}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}