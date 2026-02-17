import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Mail, User, Skull, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const QUESTIONS = [
  { key: 'affiliated_with_orders', label: 'Affiliated with magical orders/lodges/covens?' },
  { key: 'which_orders', label: 'Which ones?', conditional: true },
  { key: 'prior_initiation', label: 'Received initiation/empowerment before?' },
  { key: 'initiation_source', label: 'By teacher, master, deity, or self?', conditional: true },
  { key: 'initiation_who', label: 'Who or what?', conditional: true },
  { key: 'current_obligations', label: 'School/employment/training/children?' },
  { key: 'daily_substances', label: 'Consume alcohol or narcotics daily?' },
  { key: 'mental_health_history', label: 'History of schizophrenia/psychosis/delusions/hallucinations?' },
  { key: 'why_seek_initiation', label: 'Why do you seek initiation?' },
  { key: 'capable_ascetic_practices', label: 'Capable of light ascetic practices?' },
  { key: 'medical_conditions', label: 'Medical/psychiatric conditions to disclose?' },
  { key: 'religious_background', label: 'Religious background?' },
  { key: 'spiritual_path', label: 'Current spiritual path?' },
];

export default function InitiationReview() {
  const queryClient = useQueryClient();

  const { data: pendingApps = [], isLoading } = useQuery({
    queryKey: ['pending-initiations'],
    queryFn: () => base44.entities.InitiationApplication.filter({ status: 'pending' }, '-created_date'),
  });

  const reviewMutation = useMutation({
    mutationFn: async ({ appId, action }) => {
      await base44.entities.InitiationApplication.update(appId, { status: action === 'approve' ? 'approved' : 'denied' });

      if (action === 'approve') {
        const memberships = await base44.entities.Membership.filter({ user_email: pendingApps.find(a => a.id === appId)?.user_email });
        if (memberships.length > 0) {
          await base44.entities.Membership.update(memberships[0].id, { nigredo_status: 'approved' });
        }
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['pending-initiations'] });
      toast.success(variables.action === 'approve' ? 'Initiation approved! Nigredo status granted.' : 'Application denied.');
    },
    onError: (error) => toast.error(error.message),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-[#C9A227]" />
      </div>
    );
  }

  if (pendingApps.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Skull className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-[#4A4A4A]">No pending initiation applications</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {pendingApps.map((app) => (
        <Card key={app.id} className="border-l-4 border-l-[#2D1B4E]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Skull className="w-6 h-6 text-[#2D1B4E]" />
                <div>
                  <h3 className="text-lg font-serif text-[#2D1B4E]">{app.full_name}</h3>
                  <div className="flex items-center gap-3 text-sm text-[#4A4A4A]">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{app.user_email}</span>
                    <span>Applied {new Date(app.created_date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <Badge className="bg-amber-100 text-amber-800">Pending</Badge>
            </div>

            <div className="space-y-3 mb-6">
              {QUESTIONS.map(({ key, label, conditional }) => {
                const value = app[key];
                if (!value || (conditional && !value)) return null;
                return (
                  <div key={key} className="p-3 bg-[#FAF8F5] rounded-lg">
                    <p className="text-xs font-medium text-[#2D1B4E] mb-1">{label}</p>
                    <p className="text-sm text-[#4A4A4A]">{value}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => reviewMutation.mutate({ appId: app.id, action: 'approve' })}
                className="bg-green-600 hover:bg-green-700 text-white flex-1"
                disabled={reviewMutation.isPending}
              >
                <CheckCircle2 className="w-4 h-4 mr-1" />
                Approve — Grant Nigredo
              </Button>
              <Button
                onClick={() => {
                  if (confirm('Deny this initiation application?')) {
                    reviewMutation.mutate({ appId: app.id, action: 'deny' });
                  }
                }}
                variant="destructive"
                className="flex-1"
                disabled={reviewMutation.isPending}
              >
                <XCircle className="w-4 h-4 mr-1" />
                Deny
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}