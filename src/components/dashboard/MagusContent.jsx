import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, BookOpen, Plus, Trash2, Users, GraduationCap, RefreshCw, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import ApplicationReview from '../admin/ApplicationReview';
import StudentManagement from '../admin/StudentManagement';
import CanvasSync from '../admin/CanvasSync';

export default function MagusContent({ user }) {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadForm, setUploadForm] = useState({
    title: '', description: '', type: 'newsletter', access_level: 'acolyte'
  });

  const queryClient = useQueryClient();

  const { data: documents = [] } = useQuery({
    queryKey: ['all-documents'],
    queryFn: () => base44.entities.Document.list('-publish_date'),
    enabled: !!user,
  });

  const { data: events = [] } = useQuery({
    queryKey: ['all-events'],
    queryFn: () => base44.entities.Event.list('-event_date'),
    enabled: !!user,
  });

  const uploadMutation = useMutation({
    mutationFn: async () => {
      const { file_url } = await base44.integrations.Core.UploadFile({ file: uploadFile });
      await base44.entities.Document.create({
        ...uploadForm, file_url, publish_date: new Date().toISOString().split('T')[0]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-documents'] });
      setUploadDialogOpen(false);
      setUploadFile(null);
      setUploadForm({ title: '', description: '', type: 'newsletter', access_level: 'acolyte' });
      toast.success('Document uploaded successfully');
    },
    onError: () => toast.error('Failed to upload document'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Document.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-documents'] });
      toast.success('Document deleted');
    },
  });

  const handleUpload = (e) => {
    e.preventDefault();
    if (!uploadFile) { toast.error('Please select a file'); return; }
    uploadMutation.mutate();
  };

  const newsletters = documents.filter(d => d.type === 'newsletter');
  const rituals = documents.filter(d => d.type === 'ritual');
  const library = documents.filter(d => d.type === 'library');
  const indoctrination = documents.filter(d => d.type === 'indoctrination');

  return (
    <div className="tk-page">
      {/* Newsletter Editor Quick Link */}
      <div className="mb-6">
        <Card className="border-[var(--tk-yellow)]/30 bg-[var(--tk-blue)]/5">
          <CardContent className="p-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-[var(--tk-blue)]" />
              <div>
                <h3 className="font-medium text-[var(--tk-blue)] tk-subheading">Newsletter Editor</h3>
                <p className="text-sm text-gray-500 tk-body">Create and manage monthly Temple Khet newsletters</p>
              </div>
            </div>
            <Button asChild className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)] text-white">
              <Link to={createPageUrl('NewsletterEditor')}>
                <FileText className="w-4 h-4 mr-2" /> Open Editor
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="applications" className="space-y-6">
        <TabsList className="bg-white">
          <TabsTrigger value="applications" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><Users className="w-4 h-4 mr-2" />Applications</TabsTrigger>
          <TabsTrigger value="students" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><GraduationCap className="w-4 h-4 mr-2" />Students</TabsTrigger>
          <TabsTrigger value="canvas" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><RefreshCw className="w-4 h-4 mr-2" />Canvas Sync</TabsTrigger>
          <TabsTrigger value="documents" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><BookOpen className="w-4 h-4 mr-2" />Documents</TabsTrigger>
          <TabsTrigger value="events" className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white"><Calendar className="w-4 h-4 mr-2" />Events</TabsTrigger>
        </TabsList>

        <TabsContent value="applications">
          <div className="mb-6">
            <h2 className="text-2xl text-[var(--tk-blue)] tk-heading">Membership Applications</h2>
            <p className="text-gray-500 text-sm mt-1 tk-body">Review and approve or deny pending membership applications</p>
          </div>
          <ApplicationReview />
        </TabsContent>

        <TabsContent value="students">
          <StudentManagement />
        </TabsContent>

        <TabsContent value="canvas">
          <CanvasSync user={user} />
        </TabsContent>

        <TabsContent value="documents">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl text-[var(--tk-blue)] tk-heading">Document Library</h2>
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)]"><Plus className="w-4 h-4 mr-2" />Upload Document</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Upload New Document</DialogTitle></DialogHeader>
                <form onSubmit={handleUpload} className="space-y-4">
                  <div>
                    <Label>Document Type</Label>
                    <Select value={uploadForm.type} onValueChange={(v) => setUploadForm({ ...uploadForm, type: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newsletter">Newsletter</SelectItem>
                        <SelectItem value="ritual">Ritual</SelectItem>
                        <SelectItem value="library">Library</SelectItem>
                        <SelectItem value="indoctrination">Indoctrination</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Access Level</Label>
                    <Select value={uploadForm.access_level} onValueChange={(v) => setUploadForm({ ...uploadForm, access_level: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Members</SelectItem>
                        <SelectItem value="acolyte">Acolyte+</SelectItem>
                        <SelectItem value="neophyte">Neophyte+</SelectItem>
                        <SelectItem value="initiate">Initiate+</SelectItem>
                        <SelectItem value="adeptus">Adeptus Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label>Title</Label><Input value={uploadForm.title} onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })} required /></div>
                  <div><Label>Description</Label><Textarea value={uploadForm.description} onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })} rows={3} /></div>
                  <div><Label>PDF File</Label><Input type="file" accept=".pdf" onChange={(e) => setUploadFile(e.target.files[0])} required /></div>
                  <Button type="submit" className="w-full" disabled={uploadMutation.isPending}>{uploadMutation.isPending ? 'Uploading...' : 'Upload'}</Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Tabs defaultValue="newsletters">
            <TabsList>
              <TabsTrigger value="newsletters">Newsletters ({newsletters.length})</TabsTrigger>
              <TabsTrigger value="rituals">Rituals ({rituals.length})</TabsTrigger>
              <TabsTrigger value="library">Library ({library.length})</TabsTrigger>
              <TabsTrigger value="indoctrination">Indoctrination ({indoctrination.length})</TabsTrigger>
            </TabsList>
            {['newsletters', 'rituals', 'library', 'indoctrination'].map((tab) => {
              const docs = tab === 'newsletters' ? newsletters : tab === 'rituals' ? rituals : tab === 'library' ? library : indoctrination;
              return (
                <TabsContent key={tab} value={tab}>
                  <div className="space-y-3">
                    {docs.length === 0 ? (
                      <Card><CardContent className="p-8 text-center"><p className="text-[#4A4A4A]">No documents in this category</p></CardContent></Card>
                    ) : docs.map((doc) => (
                      <Card key={doc.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="font-medium text-[#2D1B4E] mb-1">{doc.title}</h3>
                              <p className="text-sm text-[#4A4A4A] mb-2">{doc.description}</p>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{doc.access_level}</Badge>
                                <span className="text-xs text-[#4A4A4A]">{doc.publish_date}</span>
                              </div>
                            </div>
                            <Button variant="destructive" size="icon" onClick={() => deleteMutation.mutate(doc.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </TabsContent>

        <TabsContent value="events">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-2xl text-[var(--tk-blue)] tk-heading">Events Calendar</h2>
            <Button className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)]" onClick={() => window.location.href = '/EventManager'}>
              <Calendar className="w-4 h-4 mr-2" />Manage Events
            </Button>
          </div>
          <div className="space-y-3">
            {events.map((event) => (
              <Card key={event.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-[#2D1B4E] mb-1">{event.title}</h3>
                      <p className="text-sm text-[#4A4A4A] mb-2">{event.description}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{event.event_type}</Badge>
                        <Badge variant="outline">{event.event_format}</Badge>
                        <span className="text-xs text-[#4A4A4A]">{new Date(event.event_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}