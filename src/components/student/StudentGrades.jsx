import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, BookOpen, GraduationCap, Award } from 'lucide-react';

function calcGpaPoints(grade) {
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

export default function StudentGrades({ courses }) {
  const gradedCourses = courses.filter(c => c.current_grade != null);
  const enrolledCourses = courses.filter(c => c.enrollment_status === 'enrolled');
  const completedCourses = courses.filter(c => c.enrollment_status === 'completed');

  const totalCreditsEarned = completedCourses.reduce((sum, c) => sum + (c.credit_hours || 3), 0);
  const creditsInProgress = enrolledCourses.reduce((sum, c) => sum + (c.credit_hours || 3), 0);

  const gpa = gradedCourses.length > 0
    ? (gradedCourses.reduce((sum, c) => sum + calcGpaPoints(c.current_grade) * (c.credit_hours || 3), 0) 
       / gradedCourses.reduce((sum, c) => sum + (c.credit_hours || 3), 0)).toFixed(2)
    : 'N/A';

  const gradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-[#2D1B4E]">Progress & Grades</h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-[#1a3f8f] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{gpa}</p>
            <p className="text-xs text-[#4A4A4A]">Current GPA</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Award className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{totalCreditsEarned}</p>
            <p className="text-xs text-[#4A4A4A]">Credits Earned</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <BookOpen className="w-6 h-6 text-[#d4a044] mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{creditsInProgress}</p>
            <p className="text-xs text-[#4A4A4A]">Credits In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <GraduationCap className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-[#2D1B4E]">{totalCreditsEarned + creditsInProgress}</p>
            <p className="text-xs text-[#4A4A4A]">Total Credits</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Grades Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Course Grades</CardTitle>
        </CardHeader>
        <CardContent>
          {courses.length === 0 ? (
            <p className="text-center text-[#4A4A4A] py-4">No courses yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-[#4A4A4A]">
                    <th className="pb-3 pr-4">Course</th>
                    <th className="pb-3 pr-4">Credits</th>
                    <th className="pb-3 pr-4">Grade</th>
                    <th className="pb-3 pr-4">Progress</th>
                    <th className="pb-3 pr-4">Instructor</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(course => (
                    <tr key={course.id} className="border-b last:border-0">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#2D1B4E]">{course.course_name}</p>
                        <p className="text-xs text-[#4A4A4A]">{course.course_code} • {course.term}</p>
                      </td>
                      <td className="py-3 pr-4">{course.credit_hours || 3}</td>
                      <td className="py-3 pr-4">
                        {course.current_grade != null ? (
                          <span className={`font-bold ${gradeColor(course.current_grade)}`}>
                            {course.letter_grade || getLetterGrade(course.current_grade)} ({course.current_grade}%)
                          </span>
                        ) : (
                          <span className="text-[#4A4A4A]">—</span>
                        )}
                      </td>
                      <td className="py-3 pr-4 min-w-[120px]">
                        <div className="flex items-center gap-2">
                          <Progress value={course.progress_percentage || 0} className="h-2 flex-1" />
                          <span className="text-xs text-[#4A4A4A]">{course.progress_percentage || 0}%</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-[#4A4A4A]">{course.instructor_name}</td>
                      <td className="py-3">
                        <Badge className={
                          course.enrollment_status === 'enrolled' ? 'bg-blue-100 text-blue-800' :
                          course.enrollment_status === 'completed' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {course.enrollment_status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}