import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';

function getGpaPoints(grade) {
  if (grade >= 93) return 4.0;
  if (grade >= 90) return 3.7;
  if (grade >= 87) return 3.3;
  if (grade >= 83) return 3.0;
  if (grade >= 80) return 2.7;
  if (grade >= 77) return 2.3;
  if (grade >= 73) return 2.0;
  if (grade >= 70) return 1.7;
  if (grade >= 67) return 1.3;
  if (grade >= 60) return 1.0;
  return 0;
}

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

export default function StudentGrades({ enrollments = [] }) {
  const { data: portalCourses = [] } = useQuery({
    queryKey: ['portal-courses'],
    queryFn: () => base44.entities.PortalCourse.list(),
  });

  const getCourseInfo = (enrollment) => {
    return portalCourses.find(pc => pc.portal_course_code === enrollment.portal_course_code);
  };

  const gradedEnrollments = enrollments.filter(e => e.current_grade != null);
  const completedEnrollments = enrollments.filter(e => e.completion_status === 'completed');
  const inProgressEnrollments = enrollments.filter(e => e.completion_status === 'in_progress');

  const gpa = gradedEnrollments.length > 0 
    ? (gradedEnrollments.reduce((sum, e) => sum + getGpaPoints(e.current_grade), 0) / gradedEnrollments.length).toFixed(2)
    : 'N/A';

  const gradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-[#2D1B4E]">Academic Progress</h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-[#1a3f8f] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{gpa}</p>
            <p className="text-xs text-[#4A4A4A]">GPA</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{inProgressEnrollments.length}</p>
            <p className="text-xs text-[#4A4A4A]">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{completedEnrollments.length}</p>
            <p className="text-xs text-[#4A4A4A]">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <GraduationCap className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{enrollments.length}</p>
            <p className="text-xs text-[#4A4A4A]">Total Courses</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Grades Table */}
      <Card>
        <CardHeader>
          <CardTitle>Course Grades</CardTitle>
        </CardHeader>
        <CardContent>
          {enrollments.length === 0 ? (
            <p className="text-[#4A4A4A] text-center py-4">No courses enrolled yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3">Course</th>
                    <th className="text-left py-2 px-3">Grade</th>
                    <th className="text-left py-2 px-3">Progress</th>
                    <th className="text-left py-2 px-3">Instructor</th>
                    <th className="text-left py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map(enrollment => {
                    const courseInfo = getCourseInfo(enrollment);
                    return (
                      <tr key={enrollment.id} className="border-b last:border-0">
                        <td className="py-3 px-3">
                          <p className="font-medium text-[#2D1B4E]">{courseInfo?.course_name || 'Unknown'}</p>
                          <p className="text-xs text-[#4A4A4A]">{enrollment.portal_course_code}</p>
                        </td>
                        <td className="py-3 px-3">
                          {enrollment.current_grade != null ? (
                            <span className={`font-bold ${gradeColor(enrollment.current_grade)}`}>
                              {enrollment.letter_grade || getLetterGrade(enrollment.current_grade)} ({enrollment.current_grade}%)
                            </span>
                          ) : (
                            <span className="text-[#4A4A4A]">N/A</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          {enrollment.progress_percentage || 0}%
                        </td>
                        <td className="py-3 px-3">{courseInfo?.instructor_name || 'N/A'}</td>
                        <td className="py-3 px-3">
                          <Badge className={
                            enrollment.completion_status === 'completed' ? 'bg-green-100 text-green-800' :
                            enrollment.completion_status === 'dropped' ? 'bg-gray-100 text-gray-800' :
                            'bg-blue-100 text-blue-800'
                          }>
                            {enrollment.completion_status === 'in_progress' ? 'In Progress' : 
                             enrollment.completion_status === 'completed' ? 'Completed' : 'Dropped'}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}