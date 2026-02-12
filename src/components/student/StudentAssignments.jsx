import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ClipboardList, Clock, CheckCircle2, AlertTriangle, ExternalLink, Filter } from 'lucide-react';

export default function StudentAssignments({ assignments }) {
  const [filter, setFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');

  // Get unique courses from assignments
  const courses = [];
  const seenCourseIds = new Set();
  assignments.forEach(a => {
    if (a.course_id && !seenCourseIds.has(a.course_id)) {
      seenCourseIds.add(a.course_id);
      courses.push({ id: a.course_id, course_code: a.course_code, course_name: a.course_name });
    }
  });

  const now = new Date();

  const filtered = assignments.filter(a => {
    // Status filter
    if (filter === 'upcoming') {
      const due = new Date(a.due_date);
      const thirtyDays = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      return a.submission_status === 'not_submitted' && due >= now && due <= thirtyDays;
    }
    if (filter === 'overdue') {
      return a.submission_status === 'not_submitted' && new Date(a.due_date) < now;
    }
    if (filter === 'completed') {
      return a.submission_status === 'graded' || a.submission_status === 'submitted';
    }
    if (filter === 'not_submitted') return a.submission_status === 'not_submitted';
    return true;
  }).filter(a => {
    if (courseFilter === 'all') return true;
    return a.course_id === courseFilter;
  }).sort((a, b) => new Date(a.due_date) - new Date(b.due_date));

  const statusConfig = {
    not_submitted: { label: 'Not Submitted', color: 'bg-gray-100 text-gray-800', icon: Clock },
    submitted: { label: 'Submitted', color: 'bg-blue-100 text-blue-800', icon: ClipboardList },
    graded: { label: 'Graded', color: 'bg-green-100 text-green-800', icon: CheckCircle2 }
  };

  const isOverdue = (a) => a.submission_status === 'not_submitted' && new Date(a.due_date) < now;

  const getDaysUntilDue = (dueDate) => {
    const diff = new Date(dueDate) - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    if (days === 1) return 'Due tomorrow';
    return `${days} days`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-2xl font-serif text-[#2D1B4E]">Assignments & Deadlines</h2>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#4A4A4A]" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="upcoming">Upcoming (30 days)</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
              <SelectItem value="not_submitted">Not Submitted</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={courseFilter} onValueChange={setCourseFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Courses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              {courses.map(c => (
                <SelectItem key={c.id} value={c.id}>{c.course_code}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <ClipboardList className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A]">No assignments match your filters</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map(a => {
            const status = statusConfig[a.submission_status];
            const overdue = isOverdue(a);
            return (
              <Card key={a.id} className={overdue ? 'border-red-200' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">{a.course_code}</Badge>
                        <Badge className={overdue ? 'bg-red-100 text-red-800' : status.color}>
                          {overdue ? 'Overdue' : status.label}
                        </Badge>
                      </div>
                      <h3 className="font-medium text-[#2D1B4E] truncate">{a.assignment_name}</h3>
                      <p className="text-xs text-[#4A4A4A] mt-1">{a.course_name}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`text-sm font-medium ${overdue ? 'text-red-600' : 'text-[#2D1B4E]'}`}>
                        {getDaysUntilDue(a.due_date)}
                      </p>
                      <p className="text-xs text-[#4A4A4A]">
                        {new Date(a.due_date).toLocaleDateString()}
                      </p>
                      {a.submission_status === 'graded' && (
                        <p className="text-sm font-bold mt-1">
                          {a.grade}/{a.points_possible}
                        </p>
                      )}
                      {a.submission_status !== 'graded' && a.points_possible && (
                        <p className="text-xs text-[#4A4A4A] mt-1">{a.points_possible} pts</p>
                      )}
                    </div>
                  </div>
                  {a.canvas_assignment_url && (
                    <div className="mt-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(a.canvas_assignment_url, '_blank')}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Open in Canvas
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}