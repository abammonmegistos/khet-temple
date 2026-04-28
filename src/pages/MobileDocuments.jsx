import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MobileHeader from '../components/mobile/MobileHeader';
import { BookOpen, Sparkles, FileText, Download, Mail } from 'lucide-react';

const typeConfig = {
  indoctrination: { icon: BookOpen, label: 'Indoctrination', color: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200' },
  newsletter: { icon: Mail, label: 'Newsletter', color: 'bg-purple-100 text-purple-800 dark:bg-purple-500/20 dark:text-purple-200' },
  ritual: { icon: Sparkles, label: 'Ritual', color: 'bg-[var(--temple-gold)]/20 text-[var(--temple-gold)]' },
  library: { icon: FileText, label: 'Library', color: 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200' },
};

function useSafeOutletContext() {
  try {
    return useOutletContext();
  } catch {
    return null;
  }
}

export default function MobileDocuments() {
  const outletContext = useSafeOutletContext();
  const [selfUser, setSelfUser] = useState(null);

  useEffect(() => {
    if (!outletContext) {
      base44.auth.me().then(u => setSelfUser(u)).catch(() => {});
    }
  }, [outletContext]);

  const user = outletContext?.user || selfUser;

  const { data: selfMembership } = useQuery({
    queryKey: ['mobile-docs-membership', user?.email],
    queryFn: async () => {
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      return results.length > 0 ? results[0] : null;
    },
    enabled: !!user && !outletContext,
  });

  const membership = outletContext?.membership || selfMembership;
  const [filter, setFilter] = useState('all');

  const { data: documents = [], isLoading } = useQuery({
    queryKey: ['mobile-documents'],
    queryFn: () => base44.entities.Document.filter({ access_level: 'acolyte' }, '-publish_date'),
    enabled: !!membership && membership.status === 'active',
  });

  const { data: newsletters = [] } = useQuery({
    queryKey: ['mobile-newsletters'],
    queryFn: () => base44.entities.Newsletter.filter({ status: 'published' }, '-published_date'),
  });

  const filtered = filter === 'all' ? documents : documents.filter(d => d.type === filter);

  const tabs = ['all', 'indoctrination', 'ritual', 'library'];

  return (
    <>
      <MobileHeader title="Library" subtitle="Documents & Materials" />
      
      <div className="p-4">
        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-3 no-scrollbar">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === t
                  ? 'bg-[var(--temple-purple)] text-white'
                  : 'bg-[var(--mobile-card)] text-[var(--mobile-text-muted)] border border-[var(--mobile-border)]'
              }`}
            >
              {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Documents */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--temple-purple)] mx-auto" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-sm text-[var(--mobile-text-muted)]">No documents available</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(doc => {
              const cfg = typeConfig[doc.type] || typeConfig.library;
              const Icon = cfg.icon;
              return (
                <Card key={doc.id}>
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--temple-purple)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[var(--temple-purple)] dark:text-[var(--mobile-text-primary)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--mobile-text-primary)] truncate">{doc.title}</p>
                      <Badge className={`text-[10px] mt-0.5 ${cfg.color}`}>{cfg.label}</Badge>
                    </div>
                    <button
                      onClick={() => window.open(doc.file_url, '_blank')}
                      className="p-2 text-[var(--temple-gold)] hover:bg-[var(--temple-gold)]/10 rounded-lg flex-shrink-0"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Newsletters section */}
        {newsletters.length > 0 && (
          <div className="mt-6">
            <h3 className="font-serif text-[var(--mobile-text-primary)] mb-3">Newsletters</h3>
            <div className="space-y-2">
              {newsletters.map(nl => (
                <Link key={nl.id} to={`/NewsletterView?id=${nl.id}`}>
                  <Card className="overflow-hidden">
                    <div className="h-20 bg-gradient-to-r from-[var(--temple-purple)] to-[var(--temple-purple-soft)] flex items-center justify-center relative">
                      {nl.cover_image_url && (
                        <img src={nl.cover_image_url} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                      )}
                      <div className="relative text-center">
                        <p className="text-[var(--temple-gold)] text-[10px] tracking-widest uppercase">{nl.month} {nl.year}</p>
                        <p className="text-white font-serif text-sm">{nl.title}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}