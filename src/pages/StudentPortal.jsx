import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { 
  GraduationCap, BookOpen, ClipboardList, TrendingUp, 
  Users, ArrowLeft, LogOut, Sparkles, RefreshCw
} from 'lucide-react';
import StudentPortalHome from '../components/student/StudentPortalHome';
import StudentCourses from '../components/student/StudentCourses';
import StudentAssignments from '../components/student/StudentAssignments';
import StudentGrades from '../components/student/StudentGrades';
import StudentInstructors from '../components/student/StudentInstructors';

export default function StudentPortal() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
    };
    fetchUser();
  }, []);

  const { data: membership, isLoading: membershipLoading } = useQuery({
    queryKey: ['student-membership', user?.email],
    queryFn: async () => {
      const allMemberships = await base44.entities.Membership.list();
      const match = allMemberships.find(
        m => m.user_email?.toLowerCase() === user.email.toLowerCase()
      );
      return match || null;
    },
    enabled: !!user,
  });

  const { data: courses = [], isLoading: coursesLoading, refetch: refetchCourses } = useQuery({
    queryKey: ['student-courses', user?.email],
    queryFn: async () => {
      const allCourses = await base44.entities.StudentCourse.list();
      return allCourses.filter(c => c.student_email?.toLowerCase() === user.email.toLowerCase());
    },
    enabled: !!user && !!membership?.is_student,
  });

  const { data: assignments = [], isLoading: assignmentsLoading, refetch: refetchAssignments } = useQuery({
    queryKey: ['student-assignments', user?.email],
    queryFn: async () => {
      const allAssignments = await base44.entities.Assignment.list();
      return allAssignments.filter(a => a.student_email?.toLowerCase() === user.email.toLowerCase());
    },
    enabled: !!user && !!membership?.is_student,
  });

  const [syncing, setSyncing] = useState(false);

  const handleRefresh = () => {
    refetchCourses();
    refetchAssignments();
  };

  const handleCanvasSync = async () => {
    if (!membership) return;
    setSyncing(true);
    try {
      await base44.functions.invoke('syncCanvasData', {
        student_email: user.email,
        canvas_user_id: membership.canvas_user_id || undefined
      });
      refetchCourses();
      refetchAssignments();
    } catch (e) {
      console.error('Canvas sync failed:', e);
    } finally {
      setSyncing(false);
    }
  };

  if (!user || membershipLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <GraduationCap className="w-12 h-12 text-[#1a3f8f] animate-pulse" />
      </div>
    );
  }

  if (!membership || !membership.is_student) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <GraduationCap className="w-12 h-12 text-[#1a3f8f] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Student Access Required</h2>
            <p className="text-[#4A4A4A] mb-6">You need to be an approved student to access the Student Portal.</p>
            <Button asChild className="bg-[#2D1B4E] hover:bg-[#1E3A5F]">
              <Link to={createPageUrl('AcolyteDashboard')}>Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (membership.student_status === 'applicant') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <GraduationCap className="w-12 h-12 text-[#1a3f8f] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Under Review</h2>
            <p className="text-[#4A4A4A] mb-6">
              Your seminary application is being reviewed. You'll be notified once a decision has been made.
            </p>
            <Button asChild variant="outline">
              <Link to={createPageUrl('AcolyteDashboard')}>Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isLoading = coursesLoading || assignmentsLoading;

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a3f8f] to-[#2D1B4E] text-white py-6 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Link to={createPageUrl('AcolyteDashboard')}>
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  <h1 className="text-xl font-serif">Student Portal</h1>
                </div>
                <p className="text-white/60 text-sm">{membership.program}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-white hover:bg-white/10"
                onClick={handleCanvasSync}
                disabled={syncing}
              >
                <RefreshCw className={`w-4 h-4 mr-1 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? 'Syncing...' : 'Sync Canvas'}
              </Button>
              <Button
                onClick={() => base44.auth.logout()}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <Tabs defaultValue="home" className="space-y-6">
          <TabsList className="bg-white flex-wrap h-auto">
            <TabsTrigger value="home">
              <GraduationCap className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="courses">
              <BookOpen className="w-4 h-4 mr-2" />
              Courses
            </TabsTrigger>
            <TabsTrigger value="assignments">
              <ClipboardList className="w-4 h-4 mr-2" />
              Assignments
            </TabsTrigger>
            <TabsTrigger value="grades">
              <TrendingUp className="w-4 h-4 mr-2" />
              Grades
            </TabsTrigger>
            <TabsTrigger value="instructors">
              <Users className="w-4 h-4 mr-2" />
              Instructors
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home">
            <StudentPortalHome membership={membership} courses={courses} assignments={assignments} />
          </TabsContent>
          <TabsContent value="courses">
            <StudentCourses courses={courses} assignments={assignments} />
          </TabsContent>
          <TabsContent value="assignments">
            <StudentAssignments assignments={assignments} courses={courses} />
          </TabsContent>
          <TabsContent value="grades">
            <StudentGrades courses={courses} />
          </TabsContent>
          <TabsContent value="instructors">
            <StudentInstructors courses={courses} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}