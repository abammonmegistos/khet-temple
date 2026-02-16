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
  IdCard, Heart, GraduationCap
} from 'lucide-react';
import SeminaryApplicationForm from '../student/SeminaryApplicationForm';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export default function AcolyteContent({ user, membership }) {
  const [copied, setCopied] = useState(false);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);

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

  return (
    <div className="tk-page">
      {/* Seminary / Student Portal — HIDDEN UNTIL LAUNCH
      {membership.is_student && membership.student_status === 'active' && (
        <div className="mb-6">
          <Card className="tk-gradient text-white">
            <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8" />
                <div>
                  <h3 className="tk-heading text-lg">Student Portal</h3>
                  <p className="text-white/70 text-sm">{membership.program} • ID: {membership.student_id}</p>
                </div>
              </div>
              <Button asChild className="bg-white text-[var(--tk-blue)] hover:bg-white/90">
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
          <Card className="border-[var(--tk-yellow)]/40 bg-[var(--tk-yellow)]/10">
            <CardContent className="p-6 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-[var(--tk-blue)]" />
              <div>
                <h3 className="font-medium text-[var(--tk-blue)]">Seminary Application Pending</h3>
                <p className="text-sm text-gray-600">Your application for {membership.program} is under review.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {!membership.is_student && (
        <div className="mb-6">
          <Card className="border-[var(--tk-blue)]/20">
            <CardContent className="p-6 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-[var(--tk-blue)]" />
                <div>
                  <h3 className="font-medium text-[var(--tk-blue)]">College Seminary</h3>
                  <p className="text-sm text-gray-600">Pursue theological and esoteric studies</p>
                </div>
              </div>
              <Dialog open={applyDialogOpen} onOpenChange={setApplyDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)]">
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

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className="border-[var(--tk-blue)]/10">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tk-subheading">
              <IdCard className="w-5 h-5 text-[var(--tk-yellow)]" />
              Membership ID
            </CardTitle>
          </CardHeader>
          <CardContent>
            <code className="block bg-[var(--tk-blue)]/5 px-3 py-2 rounded text-sm font-mono mb-3">
              {membership.membership_id || 'Pending approval'}
            </code>
            <p className="text-xs text-gray-500 mb-3 tk-body">
              Your certificate of indoctrination and Temple Khet ID will be mailed upon completion of indoctrination.
            </p>
            <Badge variant="outline" className={
              user.indoctrination_status === 'completed' 
                ? 'border-[var(--tk-green)] text-green-700' 
                : 'border-[var(--tk-yellow)] text-yellow-700'
            }>
              {user.indoctrination_status === 'completed' ? 'Completed' : 
               user.indoctrination_status === 'in_progress' ? 'In Progress' : 'Not Started'}
            </Badge>
          </CardContent>
        </Card>

        <Card className="border-[var(--tk-blue)]/10">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tk-subheading">
              <Gift className="w-5 h-5 text-[var(--tk-yellow)]" />
              Bazaar Discount
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-3 tk-body">Your 5% discount code:</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-[var(--tk-blue)]/5 px-3 py-2 rounded text-sm font-mono">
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

        <Card className="border-[var(--tk-yellow)]/40">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 tk-subheading">
              <Heart className="w-5 h-5 text-[var(--tk-yellow)]" />
              Monthly Patronage
            </CardTitle>
          </CardHeader>
          <CardContent>
            {membership.patron_tier && membership.patron_tier !== 'none' ? (
              <div>
                <Badge className="bg-[var(--tk-yellow)]/20 text-[var(--tk-blue)] border-[var(--tk-yellow)]/40 mb-3">
                  {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)} Patron
                </Badge>
                <p className="text-sm text-gray-500 mb-3 tk-body">
                  ${membership.patron_amount}/month — Thank you for your support!
                </p>
                <Button className="w-full" variant="outline" asChild>
                  <Link to={createPageUrl('Patrons')}>Manage Patronage</Link>
                </Button>
              </div>
            ) : (
              <div>
                <p className="text-sm text-gray-500 mb-4 tk-body">
                  Support our mission with a monthly donation and earn special perks
                </p>
                <Button className="w-full bg-[var(--tk-yellow)] hover:bg-[#e8e670] text-[#1a1a1a] font-semibold" asChild>
                  <Link to={createPageUrl('Patrons')}>Become a Monthly Patron</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="indoctrination" className="space-y-6">
        <TabsList className="bg-white">
          <TabsTrigger value="indoctrination" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><BookOpen className="w-4 h-4 mr-2" />Indoctrination</TabsTrigger>
          <TabsTrigger value="newsletters" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><Mail className="w-4 h-4 mr-2" />Newsletters</TabsTrigger>
          <TabsTrigger value="rituals" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><Sparkles className="w-4 h-4 mr-2" />Rituals</TabsTrigger>
          <TabsTrigger value="library" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><BookOpen className="w-4 h-4 mr-2" />Library</TabsTrigger>
          <TabsTrigger value="events" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><Calendar className="w-4 h-4 mr-2" />Events</TabsTrigger>
        </TabsList>

        <TabsContent value="indoctrination">
          <Card>
            <CardHeader>
              <CardTitle className="tk-heading">Indoctrination Materials</CardTitle>
              <CardDescription className="tk-body">Complete these documents to finish your indoctrination process</CardDescription>
            </CardHeader>
            <CardContent>
              {indoctrination.length === 0 ? (
                <p className="text-center text-gray-500 py-8 tk-body">No documents available yet</p>
              ) : (
                <div className="space-y-3">
                  {indoctrination.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border border-[var(--tk-blue)]/10 rounded-lg hover:bg-[var(--tk-blue)]/5 transition-colors">
                      <div>
                        <h3 className="font-medium text-[var(--tk-blue)] tk-subheading">{doc.title}</h3>
                        <p className="text-sm text-gray-500 tk-body">{doc.description}</p>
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
          <div className="space-y-4">
            {newsletters.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Mail className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-gray-500 tk-body">No newsletters available yet</p></CardContent></Card>
            ) : newsletters.map((n) => (
              <Card key={n.id} className="hover:shadow-md transition-shadow"><CardContent className="p-6"><div className="flex items-center justify-between"><div><h3 className="text-[var(--tk-blue)] mb-1 tk-heading">{n.title}</h3><p className="text-sm text-gray-500 tk-body">{n.publish_date}</p></div><Button variant="outline" onClick={() => window.open(n.file_url, '_blank')}><Download className="w-4 h-4 mr-2" />Download</Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rituals">
          <div className="grid md:grid-cols-2 gap-4">
            {rituals.length === 0 ? (
              <Card className="md:col-span-2"><CardContent className="p-8 text-center"><Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-gray-500 tk-body">No rituals available yet</p></CardContent></Card>
            ) : rituals.map((r) => (
              <Card key={r.id} className="hover:shadow-md transition-shadow"><CardContent className="p-6"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-[var(--tk-blue)]/10 rounded-lg flex items-center justify-center"><Sparkles className="w-5 h-5 text-[var(--tk-blue)]" /></div><div><h3 className="font-medium text-[var(--tk-blue)] tk-subheading">{r.title}</h3><p className="text-xs text-gray-400">PDF</p></div></div><Button size="sm" variant="outline" onClick={() => window.open(r.file_url, '_blank')}><Download className="w-4 h-4" /></Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="library">
          <div className="grid md:grid-cols-2 gap-4">
            {library.length === 0 ? (
              <Card className="md:col-span-2"><CardContent className="p-8 text-center"><BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-gray-500 tk-body">No library documents available yet</p></CardContent></Card>
            ) : library.map((doc) => (
              <Card key={doc.id} className="hover:shadow-md transition-shadow"><CardContent className="p-6"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-[var(--tk-blue)]/10 rounded-lg flex items-center justify-center"><BookOpen className="w-5 h-5 text-[var(--tk-blue)]" /></div><div><h3 className="font-medium text-[var(--tk-blue)] tk-subheading">{doc.title}</h3><p className="text-xs text-gray-400">PDF</p></div></div><Button size="sm" variant="outline" onClick={() => window.open(doc.file_url, '_blank')}><Download className="w-4 h-4" /></Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events">
          <div className="space-y-4">
            {events.length === 0 ? (
              <Card><CardContent className="p-8 text-center"><Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-gray-500 tk-body">No upcoming events</p></CardContent></Card>
            ) : events.map((event) => (
              <Card key={event.id} className="hover:shadow-md transition-shadow"><CardContent className="p-6"><div className="flex items-center justify-between"><div><h3 className="text-[var(--tk-blue)] mb-1 tk-heading">{event.title}</h3><p className="text-sm text-gray-500 mb-2 tk-body">{event.description}</p><div className="flex items-center gap-4 text-sm"><span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(event.event_date).toLocaleDateString()}</span><Badge variant="outline">{event.event_format}</Badge></div></div><Button asChild><Link to={createPageUrl('Events')}>View Details</Link></Button></div></CardContent></Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}