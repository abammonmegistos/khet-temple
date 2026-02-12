import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { RefreshCw, Link2, CheckCircle2, AlertCircle, Upload, XCircle, BookOpen, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function CanvasSync({ user }) {
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState(null);

  const queryClient = useQueryClient();

  const { data: syncedCourses = [], isLoading: loadingSynced } = useQuery({
    queryKey: ['synced-courses'],
    queryFn: () => base44.entities.CanvasSyncedCourse.list('-sync_date'),
  });

  const handleSync = async () => {
    setSyncing(true);
    setSyncResult(null);
    try {
      const res = await base44.functions.invoke('syncCanvasData', {});
      setSyncResult(res.data);
      queryClient.invalidateQueries({ queryKey: ['synced-courses'] });
      toast.success(`Synced ${res.data.courses_synced} courses from Canvas`);
    } catch (err) {
      const msg = err?.response?.data?.error || err.message || 'Sync failed';
      setSyncResult({ error: msg });
      toast.error(msg);
    } finally {
      setSyncing(false);
    }
  };

  const publishMutation = useMutation({
    mutationFn: async ({ synced_course_id, action }) => {
      const res = await base44.functions.invoke('publishCourse', { synced_course_id, action });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['synced-courses'] });
      toast.success(data.action === 'published' 
        ? `Published! Code: ${data.portal_course_code}` 
        : 'Unpublished from Student Portal');
    },
  });

  const [editingUrls, setEditingUrls] = useState({});

  const handleUrlChange = (courseId, value) => {
    setEditingUrls(prev => ({ ...prev, [courseId]: value }));
  };

  const handleSaveUrl = async (course) => {
    const newUrl = editingUrls[course.id];
    if (newUrl === undefined) return;
    await base44.entities.CanvasSyncedCourse.update(course.id, { enrollment_secret_url: newUrl });
    queryClient.invalidateQueries({ queryKey: ['synced-courses'] });
    setEditingUrls(prev => { const copy = { ...prev }; delete copy[course.id]; return copy; });
    toast.success('Enrollment URL saved');
  };

  const staged = syncedCourses.filter(c => !c.published_to_portal);
  const published = syncedCourses.filter(c => c.published_to_portal);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#2D1B4E]">Canvas LMS Integration</h2>
        <p className="text-sm text-[#4A4A4A] mt-1">
          Link your Canvas instructor account, sync courses, and publish them to the Student Portal.
        </p>
      </div>

      {/* Connection Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="w-5 h-5 text-[#1a3f8f]" />
                Canvas Account
              </CardTitle>
              <CardDescription>
                Canvas API credentials are configured via app secrets (CANVAS_API_TOKEN and CANVAS_API_URL).
                Using Free Teacher account at canvas.instructure.com.
              </CardDescription>
            </div>
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Configured via Secrets
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#4A4A4A]">
            The Canvas API token and URL are set in the app's environment secrets. 
            To update them, go to Dashboard → Settings → Environment Variables.
          </p>
        </CardContent>
      </Card>

      {/* Sync Button */}
      {(
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#1a3f8f]" />
              Sync Published Courses
            </CardTitle>
            <CardDescription>
              Pull published courses from your Canvas account into the staging area below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleSync} disabled={syncing} className="bg-[#1a3f8f] hover:bg-[#15357a]">
              <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing with Canvas...' : 'Sync Now'}
            </Button>
            {syncResult && !syncResult.error && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-green-800 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Sync Complete — {syncResult.courses_synced} courses found
                </div>
              </div>
            )}
            {syncResult?.error && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-red-800 font-medium">
                  <AlertCircle className="w-4 h-4" />
                  {syncResult.error}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Staged Courses */}
      {staged.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#d4a044]" />
              Staged Courses ({staged.length})
            </CardTitle>
            <CardDescription>
              These courses were synced from Canvas but not yet published to the Student Portal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {staged.map(course => (
                <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#2D1B4E]">{course.course_name}</span>
                      <Badge variant="outline" className="text-xs">{course.course_code}</Badge>
                    </div>
                    <p className="text-xs text-[#4A4A4A]">
                      {course.instructor_name} • {course.term || 'No term'} • Synced {new Date(course.sync_date).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Input
                        placeholder="Paste Canvas join/enrollment URL here"
                        className="text-xs h-8 flex-1"
                        value={editingUrls[course.id] !== undefined ? editingUrls[course.id] : (course.enrollment_secret_url || '')}
                        onChange={(e) => handleUrlChange(course.id, e.target.value)}
                      />
                      {editingUrls[course.id] !== undefined && (
                        <Button size="sm" variant="outline" className="h-8 px-2" onClick={() => handleSaveUrl(course)}>
                          <Save className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                    {course.enrollment_secret_url ? (
                      <p className="text-xs text-green-600 mt-1">✓ Enrollment URL set</p>
                    ) : (
                      <p className="text-xs text-yellow-600 mt-1">⚠ Paste the Canvas secret join URL from your course Settings</p>
                    )}
                  </div>
                  <Button 
                    size="sm"
                    className="bg-[#1a3f8f] hover:bg-[#15357a] self-start mt-1"
                    onClick={() => publishMutation.mutate({ synced_course_id: course.id, action: 'publish' })}
                    disabled={publishMutation.isPending}
                  >
                    <Upload className="w-3 h-3 mr-1" />
                    Publish
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Published Courses */}
      {published.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Published to Student Portal ({published.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {published.map(course => (
                <div key={course.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#2D1B4E]">{course.course_name}</span>
                      <Badge className="bg-green-100 text-green-800 text-xs">{course.portal_course_code}</Badge>
                      <Badge variant="outline" className="text-xs">{course.course_code}</Badge>
                    </div>
                    <p className="text-xs text-[#4A4A4A]">
                      {course.instructor_name} • {course.term || 'No term'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Input
                        placeholder="Paste Canvas join/enrollment URL here"
                        className="text-xs h-8 flex-1"
                        value={editingUrls[course.id] !== undefined ? editingUrls[course.id] : (course.enrollment_secret_url || '')}
                        onChange={(e) => handleUrlChange(course.id, e.target.value)}
                      />
                      {editingUrls[course.id] !== undefined && (
                        <Button size="sm" variant="outline" className="h-8 px-2" onClick={() => handleSaveUrl(course)}>
                          <Save className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                  <Button 
                    size="sm"
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => publishMutation.mutate({ synced_course_id: course.id, action: 'unpublish' })}
                    disabled={publishMutation.isPending}
                  >
                    <XCircle className="w-3 h-3 mr-1" />
                    Unpublish
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* How it works */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How It Works</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-[#4A4A4A]">
            <li>Save your Canvas URL and API token above</li>
            <li>Click "Sync Now" to pull your published courses from Canvas</li>
            <li>Review staged courses and click "Publish to Portal" for each course you want students to see</li>
            <li>Students can browse published courses in the Courses tab and click "Enroll" to be directed to the Canvas enrollment URL</li>
            <li>After enrolling in Canvas, students click "Refresh My Enrollments" to sync their progress</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}