import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, BookOpen } from 'lucide-react';

export default function StudentInstructors({ courses }) {
  // Group courses by instructor
  const instructorMap = {};
  courses.forEach(c => {
    if (!c.instructor_name) return;
    const key = c.instructor_email || c.instructor_name;
    if (!instructorMap[key]) {
      instructorMap[key] = {
        name: c.instructor_name,
        email: c.instructor_email,
        courses: []
      };
    }
    instructorMap[key].courses.push(c);
  });

  const instructors = Object.values(instructorMap);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-serif text-[#2D1B4E]">Your Instructors</h2>

      {instructors.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <User className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A]">No instructors found for your courses</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {instructors.map((instructor, idx) => (
            <Card key={idx} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1a3f8f]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-[#1a3f8f]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#2D1B4E] text-lg">{instructor.name}</h3>
                    {instructor.email && (
                      <p className="text-sm text-[#4A4A4A] mb-3">{instructor.email}</p>
                    )}
                    
                    <div className="space-y-1 mb-4">
                      <p className="text-xs text-[#4A4A4A] uppercase font-medium">Courses</p>
                      {instructor.courses.map(c => (
                        <div key={c.id} className="flex items-center gap-2">
                          <BookOpen className="w-3 h-3 text-[#4A4A4A]" />
                          <span className="text-sm">{c.course_code} - {c.course_name}</span>
                        </div>
                      ))}
                    </div>

                    {instructor.email && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`mailto:${instructor.email}`, '_blank')}
                      >
                        <Mail className="w-3.5 h-3.5 mr-1" />
                        Send Email
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}