import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, ExternalLink, Mail, User } from 'lucide-react';

export default function StudentCourses({ courses, assignments }) {
  const getAssignmentStats = (courseId) => {
    const courseAssignments = assignments.filter(a => a.course_id === courseId);
    const completed = courseAssignments.filter(a => a.submission_status === 'graded' || a.submission_status === 'submitted').length;
    return { completed, total: courseAssignments.length };
  };

  const statusColors = {
    enrolled: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    dropped: 'bg-gray-100 text-gray-800'
  };

  const gradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-[#2D1B4E]">My Courses</h2>
        <Badge variant="outline">{courses.filter(c => c.enrollment_status === 'enrolled').length} Active</Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {courses.length === 0 ? (
          <Card className="md:col-span-2">
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
              <p className="text-[#4A4A4A]">No courses found</p>
            </CardContent>
          </Card>
        ) : courses.map(course => {
          const stats = getAssignmentStats(course.id);
          return (
            <Card key={course.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#4A4A4A] mb-1">{course.course_code}</p>
                    <CardTitle className="text-lg">{course.course_name}</CardTitle>
                  </div>
                  <Badge className={statusColors[course.enrollment_status]}>
                    {course.enrollment_status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Instructor */}
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-[#4A4A4A]" />
                  <span className="text-[#2D1B4E] font-medium">{course.instructor_name}</span>
                  {course.instructor_email && (
                    <a href={`mailto:${course.instructor_email}`} className="text-[#1a3f8f] hover:underline">
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Grade */}
                {course.current_grade != null && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4A4A4A]">Current Grade</span>
                    <span className={`text-lg font-bold ${gradeColor(course.current_grade)}`}>
                      {course.letter_grade || ''} ({course.current_grade}%)
                    </span>
                  </div>
                )}

                {/* Progress */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#4A4A4A]">Progress</span>
                    <span className="text-xs text-[#4A4A4A]">{course.progress_percentage || 0}%</span>
                  </div>
                  <Progress value={course.progress_percentage || 0} className="h-2" />
                </div>

                {/* Assignment Stats */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#4A4A4A]">Assignments</span>
                  <span className="font-medium">{stats.completed} of {stats.total} completed</span>
                </div>

                {/* Term & Credits */}
                <div className="flex items-center justify-between text-xs text-[#4A4A4A]">
                  <span>{course.term}</span>
                  <span>{course.credit_hours || 3} credits</span>
                </div>

                {/* Canvas Link */}
                {course.canvas_course_url && (
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.open(course.canvas_course_url, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Access on Canvas
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}