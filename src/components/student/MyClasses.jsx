import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  BookOpen, RefreshCw, ExternalLink, User, Mail, AlertCircle, 
  Clock, CheckCircle2, Settings
} from 'lucide-react';
import { toast } from 'sonner';

export default function MyClasses({ userEmail, membership }) {
  const [syncing, setSyncing] = useState(false);
  const [canvasIdDialog, setCanvasIdDialog] = useState(false);
  const [canvasUserId, setCanvasUserId] = useState(membership?.canvas_user_id || '');
  const queryClient = useQueryClient();

  const { data: enrollments = [], isLoading } = useQuery({
    queryKey: ['my-enrollments', userEmail],
    queryFn: async () => {
      const all = await base44.entities.StudentEnrollment.list();
      return all.filter(e => e.student_email?.toLowerCase() === userEmail?.toLowerCase());
    },
    enabled: !!userEmail,
  });

  const { data: portalCourses = [] } = useQuery({
    queryKey: ['portal-courses'],
    queryFn: () => base44.entities.PortalCourse.list(),
  });

  const { data: assignments = [] } = useQuery({
    queryKey: ['my-class-assignments', userEmail],
    queryFn: async () => {
      const all = await base44.entities.Assignment.list();
      return all.filter(a => a.student_email?.toLowerCase() === userEmail?.toLowerCase());
    },
    enabled: !!userEmail,
  });

  const getCourseInfo = (enrollment) => {
    return portalCourses.find(pc => pc.portal_course_code === enrollment.portal_course_code);
  };

  const getUpcomingAssignments = (enrollmentId) => {
    const now = new Date();
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return assignments
      .filter(a => a.course_id === enrollmentId && a.submission_status === 'not_submitted' && new Date(a.due_date) >= now && new Date(a.due_date) <= weekFromNow)
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
      .slice(0, 3);
  };

  const handleSaveCanvasId = async () => {
    if (!canvasUserId.trim()) {
      toast.error('Please enter your Canvas User ID');
      return;
    }
    await base44.entities.Membership.update(membership.id, { canvas_user_id: canvasUserId });
    setCanvasIdDialog(false);
    toast.success('Canvas User ID saved');
  };

  const handleRefreshEnrollments = async () => {
    if (!membership?.canvas_user_id && !canvasUserId) {
      setCanvasIdDialog(true);
      return;
    }
    setSyncing(true);
    const res = await base44.functions.invoke('syncStudentProgress', {});
    queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
    queryClient.invalidateQueries({ queryKey: ['my-class-assignments'] });
    toast.success(`Synced ${res.data.synced} courses, ${res.data.assignments_synced} assignments`);
    setSyncing(false);
  };

  const statusConfig = {
    in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
    completed: { label: 'Completed', color: 'bg-green-100 text-green-800' },
    dropped: { label: 'Dropped', color: 'bg-gray-100 text-gray-800' },
  };

  const gradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-2xl font-serif text-[#2D1B4E]">My Classes</h2>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCanvasIdDialog(true)}
          >
            <Settings className="w-4 h-4 mr-1" />
            Canvas ID
          </Button>
          <Button
            onClick={handleRefreshEnrollments}
            disabled={syncing}
            className="bg-[#1a3f8f] hover:bg-[#15357a]"
            size="sm"
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${syncing ? 'animate-spin' : ''}`} />
            {syncing ? 'Syncing...' : 'Refresh My Enrollments'}
          </Button>
        </div>
      </div>

      {!membership?.canvas_user_id && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-800">Canvas User ID Required</p>
            <p className="text-xs text-yellow-700 mt-1">
              To sync your course progress from Canvas, please set your Canvas User ID.
            </p>
            <Button 
              size="sm" 
              variant="outline" 
              className="mt-2"
              onClick={() => setCanvasIdDialog(true)}
            >
              Set Canvas User ID
            </Button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <BookOpen className="w-8 h-8 text-[#1a3f8f] animate-pulse" />
        </div>
      ) : enrollments.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A] mb-2">You haven't enrolled in any classes yet.</p>
            <p className="text-sm text-[#4A4A4A]">Browse the "Courses" tab to find available courses.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {enrollments.map(enrollment => {
            const courseInfo = getCourseInfo(enrollment);
            const upcoming = getUpcomingAssignments(enrollment.id);
            const status = statusConfig[enrollment.completion_status] || statusConfig.in_progress;
            
            return (
              <Card key={enrollment.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="bg-[#1a3f8f]/10 text-[#1a3f8f] text-xs">{enrollment.portal_course_code}</Badge>
                        <Badge className={status.color}>{status.label}</Badge>
                      </div>
                      <CardTitle className="text-lg">{courseInfo?.course_name || 'Unknown Course'}</CardTitle>
                    </div>
                    {enrollment.current_grade != null && (
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${gradeColor(enrollment.current_grade)}`}>
                          {enrollment.letter_grade || ''}
                        </p>
                        <p className="text-xs text-[#4A4A4A]">{enrollment.current_grade}%</p>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Instructor */}
                  {courseInfo && (
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-4 h-4 text-[#4A4A4A]" />
                      <span className="text-[#2D1B4E] font-medium">{courseInfo.instructor_name}</span>
                      {courseInfo.instructor_email && (
                        <a href={`mailto:${courseInfo.instructor_email}`} className="text-[#1a3f8f]">
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Week Progress Blocks */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-[#4A4A4A]">Course Progress</span>
                      <span className="text-xs text-[#4A4A4A]">
                        Week {Math.min(Math.max(Math.ceil((enrollment.progress_percentage || 0) / 12.5), enrollment.progress_percentage > 0 ? 1 : 0), 8)} of 8
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      {Array.from({ length: 8 }).map((_, i) => {
                        const currentWeek = Math.ceil((enrollment.progress_percentage || 0) / 12.5);
                        const isCompleted = i < currentWeek;
                        const isCurrent = i === currentWeek - 1 && enrollment.completion_status !== 'completed';
                        return (
                          <div
                            key={i}
                            className={`flex-1 h-7 rounded flex items-center justify-center text-[10px] font-medium transition-colors ${
                              enrollment.completion_status === 'completed'
                                ? 'bg-green-500 text-white'
                                : isCurrent
                                  ? 'bg-[#1a3f8f] text-white ring-2 ring-[#1a3f8f]/30'
                                  : isCompleted
                                    ? 'bg-[#1a3f8f]/70 text-white'
                                    : 'bg-gray-100 text-gray-400'
                            }`}
                          >
                            {i + 1}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Upcoming assignments */}
                  {upcoming.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-[#2D1B4E] mb-2">Upcoming This Week:</p>
                      <div className="space-y-1">
                        {upcoming.map(a => (
                          <div key={a.id} className="flex items-center justify-between text-xs bg-gray-50 rounded p-2">
                            <span className="truncate flex-1">{a.assignment_name}</span>
                            <span className="text-[#4A4A4A] ml-2">{new Date(a.due_date).toLocaleDateString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Last sync and Canvas link */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#4A4A4A] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {enrollment.last_sync_date 
                        ? `Last synced ${new Date(enrollment.last_sync_date).toLocaleDateString()}`
                        : 'Not yet synced'
                      }
                    </span>
                    {courseInfo?.canvas_course_url && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(courseInfo.canvas_course_url, '_blank')}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Open in Canvas
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Canvas User ID Dialog */}
      <Dialog open={canvasIdDialog} onOpenChange={setCanvasIdDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Set Your Canvas User ID</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-[#4A4A4A]">
              Your Canvas User ID is needed to sync your enrollment data and grades.
              You can find it in Canvas under Account → Settings → look for your ID in the URL.
            </p>
            <div>
              <Label>Canvas User ID</Label>
              <Input 
                placeholder="e.g. 12345"
                value={canvasUserId}
                onChange={(e) => setCanvasUserId(e.target.value)}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setCanvasIdDialog(false)}>Cancel</Button>
              <Button onClick={handleSaveCanvasId} className="bg-[#1a3f8f] hover:bg-[#15357a]">
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}