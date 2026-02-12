import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  GraduationCap, Check, X, UserCog, Eye, Filter, RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';

export default function StudentManagement() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [syncingId, setSyncingId] = useState(null);
  const [canvasIdEdit, setCanvasIdEdit] = useState({});
  const queryClient = useQueryClient();

  const { data: memberships = [] } = useQuery({
    queryKey: ['all-memberships-students'],
    queryFn: () => base44.entities.Membership.list(),
  });

  const studentMemberships = memberships.filter(m => m.is_student || m.student_status === 'applicant');
  
  const filtered = studentMemberships.filter(m => {
    if (statusFilter === 'all') return true;
    return m.student_status === statusFilter;
  });

  const approveMutation = useMutation({
    mutationFn: async (membership) => {
      const studentId = 'STU-' + Date.now().toString(36).toUpperCase();
      await base44.entities.Membership.update(membership.id, {
        is_student: true,
        student_status: 'active',
        student_id: studentId,
        enrollment_date: new Date().toISOString().split('T')[0]
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-memberships-students'] });
      toast.success('Student approved!');
    }
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      await base44.entities.Membership.update(id, { student_status: status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['all-memberships-students'] });
      toast.success('Student status updated');
    }
  });

  const handleSyncCanvas = async (membership) => {
    setSyncingId(membership.id);
    try {
      const res = await base44.functions.invoke('syncCanvasData', {
        student_email: membership.user_email,
        canvas_user_id: membership.canvas_user_id || undefined
      });
      toast.success(`Synced ${res.data.courses_synced} courses, ${res.data.assignments_synced} assignments`);
      queryClient.invalidateQueries({ queryKey: ['all-memberships-students'] });
    } catch (e) {
      toast.error(e?.response?.data?.error || 'Canvas sync failed');
    } finally {
      setSyncingId(null);
    }
  };

  const saveCanvasId = async (membership) => {
    const newId = canvasIdEdit[membership.id];
    if (!newId) return;
    await base44.entities.Membership.update(membership.id, { canvas_user_id: newId });
    queryClient.invalidateQueries({ queryKey: ['all-memberships-students'] });
    setCanvasIdEdit(prev => { const n = {...prev}; delete n[membership.id]; return n; });
    toast.success('Canvas User ID saved');
  };

  const statusColors = {
    applicant: 'bg-yellow-100 text-yellow-800',
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    graduated: 'bg-purple-100 text-purple-800'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-serif text-[#2D1B4E]">Student Management</h2>
          <p className="text-sm text-[#4A4A4A]">{studentMemberships.length} total students</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#4A4A4A]" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="applicant">Applicants</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="graduated">Graduated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <GraduationCap className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <p className="text-[#4A4A4A]">No students found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map(m => (
            <Card key={m.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-[#2D1B4E]">{m.full_name || m.username}</h3>
                      <Badge className={statusColors[m.student_status] || 'bg-gray-100 text-gray-800'}>
                        {m.student_status}
                      </Badge>
                    </div>
                    <p className="text-sm text-[#4A4A4A]">{m.user_email}</p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-[#4A4A4A]">
                      {m.program && <span>Program: {m.program}</span>}
                      {m.student_id && <span>ID: {m.student_id}</span>}
                      {m.enrollment_date && <span>Enrolled: {m.enrollment_date}</span>}
                      {m.canvas_user_id && <span>Canvas ID: {m.canvas_user_id}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {m.student_status === 'applicant' && (
                      <>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => approveMutation.mutate(m)}
                          disabled={approveMutation.isPending}
                        >
                          <Check className="w-3 h-3 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => updateStatusMutation.mutate({ id: m.id, status: 'inactive' })}
                        >
                          <X className="w-3 h-3 mr-1" />
                          Deny
                        </Button>
                      </>
                    )}
                    {m.student_status === 'active' && (
                      <Select onValueChange={(v) => updateStatusMutation.mutate({ id: m.id, status: v })}>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Actions..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="inactive">Deactivate</SelectItem>
                          <SelectItem value="graduated">Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    {m.student_status === 'inactive' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => updateStatusMutation.mutate({ id: m.id, status: 'active' })}
                      >
                        Reactivate
                      </Button>
                    )}

                    {/* Sync Canvas */}
                    {m.student_status === 'active' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSyncCanvas(m)}
                        disabled={syncingId === m.id}
                      >
                        <RefreshCw className={`w-3 h-3 mr-1 ${syncingId === m.id ? 'animate-spin' : ''}`} />
                        {syncingId === m.id ? 'Syncing...' : 'Sync Canvas'}
                      </Button>
                    )}

                    {/* View application details */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3 mr-1" />
                          Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{m.full_name || m.username}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          {m.program && (
                            <div>
                              <Label className="text-xs text-[#4A4A4A]">Program</Label>
                              <p className="font-medium">{m.program}</p>
                            </div>
                          )}
                          {m.educational_background && (
                            <div>
                              <Label className="text-xs text-[#4A4A4A]">Educational Background</Label>
                              <p className="text-sm">{m.educational_background}</p>
                            </div>
                          )}
                          {m.statement_of_purpose && (
                            <div>
                              <Label className="text-xs text-[#4A4A4A]">Statement of Purpose</Label>
                              <p className="text-sm">{m.statement_of_purpose}</p>
                            </div>
                          )}
                          <div>
                            <Label className="text-xs text-[#4A4A4A]">Canvas User ID</Label>
                            <div className="flex gap-2 mt-1">
                              <Input
                                placeholder={m.canvas_user_id || 'Enter Canvas user ID'}
                                value={canvasIdEdit[m.id] ?? (m.canvas_user_id || '')}
                                onChange={(e) => setCanvasIdEdit(prev => ({...prev, [m.id]: e.target.value}))}
                              />
                              <Button size="sm" onClick={() => saveCanvasId(m)}>Save</Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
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