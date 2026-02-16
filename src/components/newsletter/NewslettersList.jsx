import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

export default function NewslettersList() {
  const { data: publishedNewsletters = [], isLoading } = useQuery({
    queryKey: ['published-newsletters-dashboard'],
    queryFn: () => base44.entities.Newsletter.filter({ status: 'published' }, '-published_date'),
  });

  if (isLoading) {
    return <div className="text-center py-8"><div className="animate-spin w-6 h-6 border-2 border-[#C9A227] border-t-transparent rounded-full mx-auto" /></div>;
  }

  if (publishedNewsletters.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Mail className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
          <p className="text-[#4A4A4A]">No newsletters available yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {publishedNewsletters.map((nl) => (
        <Card key={nl.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-[#2D1B4E] mb-1">{nl.title || `${nl.month} ${nl.year} Newsletter`}</h3>
                <p className="text-sm text-[#4A4A4A]">{nl.month} Lunar Cycle • {nl.year}</p>
              </div>
              <Button variant="outline" asChild>
                <Link to={createPageUrl(`NewsletterView?id=${nl.id}`)}>
                  Read <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}