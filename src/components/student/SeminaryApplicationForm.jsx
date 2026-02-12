import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { base44 } from '@/api/base44Client';
import { GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const PROGRAMS = [
  "Certificate in Theological Studies",
  "Certificate in Ritual Practice",
  "Certificate in Esoteric Philosophy",
  "Diploma in Ministry",
  "Diploma in Magical Arts"
];

export default function SeminaryApplicationForm({ membership, onApplicationSubmitted }) {
  const [form, setForm] = useState({
    program: '',
    educational_background: '',
    statement_of_purpose: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    await base44.entities.Membership.update(membership.id, {
      is_student: true,
      student_status: 'applicant',
      program: form.program,
      educational_background: form.educational_background,
      statement_of_purpose: form.statement_of_purpose
    });
    
    setSubmitting(false);
    setSubmitted(true);
    toast.success('Seminary application submitted!');
    if (onApplicationSubmitted) onApplicationSubmitted();
  };

  if (submitted || membership.student_status === 'applicant') {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Submitted</h2>
          <p className="text-[#4A4A4A]">
            Your seminary application is under review. You'll be notified once an administrator has made a decision.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-[#1a3f8f]/10 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-[#1a3f8f]" />
          </div>
          <div>
            <CardTitle className="text-xl">Seminary Application</CardTitle>
            <CardDescription>Apply to become a student at the College Seminary</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label>Program of Interest *</Label>
            <Select value={form.program} onValueChange={(v) => setForm({ ...form, program: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a program..." />
              </SelectTrigger>
              <SelectContent>
                {PROGRAMS.map(p => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Educational Background *</Label>
            <Textarea
              value={form.educational_background}
              onChange={(e) => setForm({ ...form, educational_background: e.target.value })}
              placeholder="Describe your educational history and any relevant experience..."
              rows={4}
              required
            />
          </div>

          <div>
            <Label>Statement of Purpose *</Label>
            <Textarea
              value={form.statement_of_purpose}
              onChange={(e) => setForm({ ...form, statement_of_purpose: e.target.value })}
              placeholder="Why do you wish to pursue seminary studies at the College?"
              rows={5}
              required
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-[#1a3f8f] hover:bg-[#153278]"
            disabled={submitting || !form.program}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            {submitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}