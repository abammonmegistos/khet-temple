import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, BookOpen, ClipboardList, TrendingUp, 
  Calendar, ExternalLink, AlertTriangle, CheckCircle2 
} from 'lucide-react';

function getLetterGrade(pct) {
  if (pct >= 93) return 'A';
  if (pct >= 90) return 'A-';
  if (pct >= 87) return 'B+';
  if (pct >= 83) return 'B';
  if (pct >= 80) return 'B-';
  if (pct >= 77) return 'C+';
  if (pct >= 73) return 'C';
  if (pct >= 70) return 'C-';
  if (pct >= 67) return 'D+';
  if (pct >= 60) return 'D';
  return 'F';
}

export default function StudentPortalHome({ membership, enrollments = [], assignments = [] }) {
  const { data: portalCourses = [] } = useQuery({
    queryKey: ['portal-courses'],
    queryFn: () => base44.entities.PortalCourse.list(),
  });

  const getCourseInfo = (enrollment) => {
    return portalCourses.find(pc => pc.portal_course_code === enrollment.portal_course_code);
  };

  const activeEnrollments = enrollments.filter(e => e.completion_status === 'in_progress');
  const completedEnrollments = enrollments.filter(e => e.completion_status === 'completed');
  
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  const upcomingAssignments = assignments
    .filter(a => a.submission_status === 'not_submitted' && a.due_date && new Date(a.due_date) >= now && new Date(a.due_date) <= weekFromNow)
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  const overdueAssignments = assignments
    .filter(a => a.submission_status === 'not_submitted' && a.due_date && new Date(a.due_date) < now);

  const recentGrades = assignments
    .filter(a => a.submission_status === 'graded')
    .sort((a, b) => new Date(b.updated_date) - new Date(a.updated_date))
    .slice(0, 5);

  // Calculate GPA from enrollments
  const gradedEnrollments = enrollments.filter(e => e.current_grade != null);
  const gpa = gradedEnrollments.length > 0 
    ? (gradedEnrollments.reduce((sum, e) => {
        const grade = e.current_grade;
        let points = 0;
        if (grade >= 93) points = 4.0;
        else if (grade >= 90) points = 3.7;
        else if (grade >= 87) points = 3.3;
        else if (grade >= 83) points = 3.0;
        else if (grade >= 80) points = 2.7;
        else if (grade >= 77) points = 2.3;
        else if (grade >= 73) points = 2.0;
        else if (grade >= 70) points = 1.7;
        else if (grade >= 67) points = 1.3;
        else if (grade >= 60) points = 1.0;
        return sum + points;
      }, 0) / gradedEnrollments.length).toFixed(2)
    : 'N/A';

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-[#1a3f8f] to-[#2D1B4E] rounded-xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-serif mb-1">Welcome, {membership.username || membership.full_name}</h2>
            <p className="text-white/70 text-sm">
              Student ID: {membership.student_id || 'Pending'} • {membership.program}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="w-6 h-6 text-[#1a3f8f] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{activeEnrollments.length}</p>
            <p className="text-xs text-[#4A4A4A]">Active Classes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{gpa}</p>
            <p className="text-xs text-[#4A4A4A]">Current GPA</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <ClipboardList className="w-6 h-6 text-[#d4a044] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{upcomingAssignments.length}</p>
            <p className="text-xs text-[#4A4A4A]">Due This Week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <GraduationCap className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{completedEnrollments.length}</p>
            <p className="text-xs text-[#4A4A4A]">Completed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Overdue Assignments */}
        {overdueAssignments.length > 0 && (
          <Card className="border-red-200 md:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                Overdue Assignments ({overdueAssignments.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {overdueAssignments.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{a.assignment_name}</p>
                      <p className="text-xs text-red-600">{a.course_name}</p>
                    </div>
                    <Badge variant="destructive">
                      Due {new Date(a.due_date).toLocaleDateString()}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Assignments */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#d4a044]" />
              Upcoming This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingAssignments.length === 0 ? (
              <p className="text-sm text-[#4A4A4A] text-center py-4">No assignments due this week</p>
            ) : (
              <div className="space-y-2">
                {upcomingAssignments.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{a.assignment_name}</p>
                      <p className="text-xs text-[#4A4A4A]">{a.course_name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium">{new Date(a.due_date).toLocaleDateString()}</p>
                      <p className="text-xs text-[#4A4A4A]">{a.points_possible} pts</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Grades */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentGrades.length === 0 ? (
              <p className="text-sm text-[#4A4A4A] text-center py-4">No grades yet</p>
            ) : (
              <div className="space-y-2">
                {recentGrades.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{a.assignment_name}</p>
                      <p className="text-xs text-[#4A4A4A]">{a.course_name}</p>
                    </div>
                    <Badge className={
                      a.points_possible > 0 && (a.grade / a.points_possible) >= 0.9 ? 'bg-green-100 text-green-800' :
                      a.points_possible > 0 && (a.grade / a.points_possible) >= 0.7 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }>
                      {a.grade}/{a.points_possible}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}