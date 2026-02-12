import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, BookOpen } from 'lucide-react';

export default function StudentInstructors({ enrollments = [] }) {
  const { data: portalCourses = [] } = useQuery({
    queryKey: ['portal-courses'],
    queryFn: () => base44.entities.PortalCourse.list(),
  });

  // Group enrollments by instructor
  const instructorMap = {};
  enrollments.forEach(enrollment => {
    const courseInfo = portalCourses.find(pc => pc.portal_course_code === enrollment.portal_course_code);
    if (!courseInfo) return;
    const key = courseInfo.instructor_email || courseInfo.instructor_name;
    if (!instructorMap[key]) {
      instructorMap[key] = {
        name: courseInfo.instructor_name,
        email: courseInfo.instructor_email,
        courses: []
      };
    }
    instructorMap[key].courses.push({
      name: courseInfo.course_name,
      code: enrollment.portal_course_code,
      status: enrollment.completion_status
    });
  });

  const instructors = Object.values(instructorMap);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-[#2D1B4E]">My Instructors</h2>

      {instructors.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <User className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A]">No instructors found. Enroll in courses to see your instructors.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {instructors.map((instructor, i) => (
            <Card key={i}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1a3f8f]/10 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-[#1a3f8f]" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{instructor.name}</CardTitle>
                    {instructor.email && (
                      <a href={`mailto:${instructor.email}`} className="text-sm text-[#1a3f8f] hover:underline flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {instructor.email}
                      </a>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-[#4A4A4A] mb-2 font-medium">Courses:</p>
                <div className="space-y-2">
                  {instructor.courses.map((course, j) => (
                    <div key={j} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3 h-3 text-[#4A4A4A]" />
                        <span className="text-sm">{course.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">{course.code}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}