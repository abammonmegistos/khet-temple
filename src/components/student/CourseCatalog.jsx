import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { BookOpen, Users, ExternalLink, User, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function CourseCatalog({ userEmail }) {
  const [enrollDialog, setEnrollDialog] = useState(null);
  const queryClient = useQueryClient();

  const { data: portalCourses = [], isLoading } = useQuery({
    queryKey: ['portal-courses'],
    queryFn: async () => {
      const all = await base44.entities.PortalCourse.list('-published_date');
      return all.filter(c => c.is_active);
    },
  });

  const { data: myEnrollments = [] } = useQuery({
    queryKey: ['my-enrollments', userEmail],
    queryFn: async () => {
      const all = await base44.entities.StudentEnrollment.list();
      return all.filter(e => e.student_email?.toLowerCase() === userEmail?.toLowerCase());
    },
    enabled: !!userEmail,
  });

  const enrollMutation = useMutation({
    mutationFn: async (portal_course_code) => {
      const res = await base44.functions.invoke('enrollStudent', { portal_course_code });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
      if (data.enrollment_secret_url) {
        window.open(data.enrollment_secret_url, '_blank');
        toast.success('Enrollment recorded! Complete enrollment in the Canvas tab that opened.');
      } else {
        toast.success('Enrolled! No Canvas enrollment URL is available for this course.');
      }
      setEnrollDialog(null);
    },
  });

  const isEnrolled = (portalCourseCode) => {
    return myEnrollments.some(e => e.portal_course_code === portalCourseCode);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <BookOpen className="w-8 h-8 text-[#1a3f8f] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif text-[#2D1B4E]">Course Catalog</h2>
        <Badge variant="outline">{portalCourses.length} Available</Badge>
      </div>

      {portalCourses.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A]">No courses are currently available for enrollment.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {portalCourses.map(course => {
            const enrolled = isEnrolled(course.portal_course_code);
            return (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="bg-[#1a3f8f]/10 text-[#1a3f8f] text-xs">{course.portal_course_code}</Badge>
                        <Badge variant="outline" className="text-xs">{course.course_code}</Badge>
                      </div>
                      <CardTitle className="text-lg">{course.course_name}</CardTitle>
                    </div>
                    {enrolled && (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Enrolled
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-[#4A4A4A]" />
                    <span className="text-[#2D1B4E] font-medium">{course.instructor_name}</span>
                  </div>

                  {course.course_description && (
                    <p className="text-sm text-[#4A4A4A] line-clamp-3">{course.course_description}</p>
                  )}

                  <div className="flex items-center gap-4 text-xs text-[#4A4A4A]">
                    {course.term && <span>{course.term}</span>}
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {course.enrollment_count || 0} enrolled
                    </span>
                  </div>

                  {enrolled ? (
                    <p className="text-sm text-green-700 font-medium">
                      You are enrolled in this course. View it in "My Classes".
                    </p>
                  ) : (
                    <Button
                      className="w-full bg-[#1a3f8f] hover:bg-[#15357a]"
                      onClick={() => setEnrollDialog(course)}
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      Enroll in Course
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Enrollment Confirmation Dialog */}
      <Dialog open={!!enrollDialog} onOpenChange={() => setEnrollDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enroll in {enrollDialog?.course_name}?</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-[#4A4A4A]">
              {enrollDialog?.enrollment_secret_url 
                ? "You will be redirected to Canvas to complete enrollment. Click Continue to proceed."
                : "Click Continue to register your enrollment for this course."
              }
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-800">
                <strong>After enrolling in Canvas:</strong> Return here and go to "My Classes" → "Refresh My Enrollments" to sync your course progress.
              </p>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setEnrollDialog(null)}>Cancel</Button>
              <Button 
                className="bg-[#1a3f8f] hover:bg-[#15357a]"
                onClick={() => enrollMutation.mutate(enrollDialog.portal_course_code)}
                disabled={enrollMutation.isPending}
              >
                {enrollMutation.isPending ? 'Enrolling...' : 'Continue'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}