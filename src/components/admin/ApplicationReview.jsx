import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, MapPin, Mail, User, BookOpen, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ApplicationReview() {
  const queryClient = useQueryClient();

  const { data: pendingApps = [], isLoading } = useQuery({
    queryKey: ['pending-applications'],
    queryFn: () => base44.entities.Membership.filter({ status: 'pending' }, '-created_date'),
  });

  const PENDING_KEY = ['pending-applications'];

  const reviewMutation = useMutation({
    mutationFn: async ({ membershipId, action }) => {
      const response = await base44.functions.invoke('reviewApplication', {
        membership_id: membershipId,
        action
      });
      if (response.data.error) throw new Error(response.data.error);
      return response.data;
    },
    onMutate: async ({ membershipId }) => {
      await queryClient.cancelQueries({ queryKey: PENDING_KEY });
      const previous = queryClient.getQueryData(PENDING_KEY) || [];
      queryClient.setQueryData(PENDING_KEY, previous.filter(a => a.id !== membershipId));
      return { previous };
    },
    onSuccess: (_data, variables) => {
      toast.success(variables.action === 'approve' ? 'Application approved!' : 'Application denied.');
    },
    onError: (error, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(PENDING_KEY, ctx.previous);
      toast.error(error.message);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: PENDING_KEY })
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
          <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
          <p className="text-[#4A4A4A]">No pending applications</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {pendingApps.map((app) => (
        <Card key={app.id} className="border-l-4 border-l-[#C9A227]">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-serif text-[#2D1B4E]">{app.full_name}</h3>
                  <Badge className="bg-amber-100 text-amber-800">Pending Review</Badge>
                </div>
                <div className="grid sm:grid-cols-2 gap-2 text-sm text-[#4A4A4A]">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#C9A227]" />
                    {app.user_email}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#C9A227]" />
                    @{app.username}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C9A227]" />
                    {app.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C9A227]" />
                    Applied {new Date(app.created_date).toLocaleDateString()}
                  </div>
                </div>
                {app.magical_practice && (
                  <div className="mt-3 p-3 bg-[#FAF8F5] rounded-lg">
                    <p className="text-xs font-medium text-[#2D1B4E] mb-1">Magical Practice:</p>
                    <p className="text-sm text-[#4A4A4A]">{app.magical_practice}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2 md:flex-col">
                <Button
                  onClick={() => reviewMutation.mutate({ membershipId: app.id, action: 'approve' })}
                  className="bg-green-600 hover:bg-green-700 text-white flex-1"
                  disabled={reviewMutation.isPending}
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                <Button
                  onClick={() => {
                    if (confirm('Are you sure you want to deny this application? This will permanently delete all associated data.')) {
                      reviewMutation.mutate({ membershipId: app.id, action: 'deny' });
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
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}