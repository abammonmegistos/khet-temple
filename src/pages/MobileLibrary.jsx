import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MobileFooter from '../components/mobile/MobileFooter';
import { BookOpen, Sparkles, FileText, Download, Mail } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import PullToRefresh from '../components/mobile/PullToRefresh';

const typeConfig = {
  indoctrination: { icon: BookOpen, label: 'Indoctrination', color: 'bg-blue-50 text-blue-700' },
  newsletter: { icon: Mail, label: 'Newsletter', color: 'bg-purple-50 text-purple-700' },
  ritual: { icon: Sparkles, label: 'Ritual', color: 'bg-[#d4a044]/10 text-[#d4a044]' },
  library: { icon: FileText, label: 'Library', color: 'bg-green-50 text-green-700' },
};

export default function MobileLibrary() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) { navigate('/MobileApp', { replace: true }); return; }
      const u = await base44.auth.me();
      setUser(u);
      setLoading(false);
    };
    init();
  }, [navigate]);

  const { data: documents = [], isLoading: docsLoading } = useQuery({
    queryKey: ['mobile-library-docs'],
    queryFn: () => base44.entities.Document.filter({ access_level: 'acolyte' }, '-publish_date'),
    enabled: !!user,
  });

  const filtered = filter === 'all' ? documents : documents.filter(d => d.type === filter);
  const tabs = ['all', 'indoctrination', 'ritual', 'library'];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[var(--primary-blue)] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--mobile-header)] px-6 pt-6 pb-4 safe-area-top">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-[#d4a044]" />
          <div>
            <h1 className="text-white font-serif text-xl">Library</h1>
            <p className="text-white/50 text-xs">Rituals & Documents</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === t
                  ? 'bg-[#d4a044] text-white'
                  : 'bg-white/10 text-white/60 border border-white/20'
              }`}
            >
              {t === 'all' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <PullToRefresh onRefresh={() => queryClient.invalidateQueries({ queryKey: ['mobile-library-docs'] })}>
      <div className="flex-1 px-5 py-5">
        {docsLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a3f8f] mx-auto" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-[var(--text-light)] text-sm">No documents available</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(doc => {
              const cfg = typeConfig[doc.type] || typeConfig.library;
              const Icon = cfg.icon;
              return (
                <Card key={doc.id}>
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--mobile-header)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[var(--primary-blue)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[var(--text-dark)] text-sm font-medium truncate">{doc.title}</p>
                      <Badge className={`text-[10px] mt-0.5 ${cfg.color}`}>{cfg.label}</Badge>
                    </div>
                    <button
                      onClick={() => window.open(doc.file_url, '_blank')}
                      className="p-2 text-[var(--text-light)] hover:text-[var(--primary-blue)] transition-colors flex-shrink-0"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
      </PullToRefresh>

      <MobileFooter />
    </div>
  );
}