import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Edit, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';
import { toast } from 'sonner';

export default function NewsletterAdminList() {
  const queryClient = useQueryClient();

  const { data: newsletters = [], isLoading } = useQuery({
    queryKey: ['admin-newsletters'],
    queryFn: () => base44.entities.Newsletter.list('-created_date'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Newsletter.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-newsletters'] });
      toast.success('Newsletter deleted');
    },
  });

  if (isLoading) {
    return <div className="text-center py-8"><div className="animate-spin w-6 h-6 border-2 border-[#C9A227] border-t-transparent rounded-full mx-auto" /></div>;
  }

  if (newsletters.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Mail className="w-16 h-16 text-[#4A4A4A]/30 mx-auto mb-4" />
          <p className="text-[#4A4A4A]">No newsletters yet. Create your first one!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {newsletters.map((nl) => (
        <Card key={nl.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-serif text-[#2D1B4E]">{nl.title || `${nl.month} ${nl.year} Newsletter`}</h3>
                  <Badge className={nl.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
                    {nl.status}
                  </Badge>
                </div>
                <p className="text-sm text-[#4A4A4A]">{nl.month} {nl.year}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to={createPageUrl(`NewsletterEditor?id=${nl.id}`)}>
                    <Edit className="w-4 h-4 mr-1" /> Edit
                  </Link>
                </Button>
                <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => deleteMutation.mutate(nl.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}