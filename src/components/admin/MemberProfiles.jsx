import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, MapPin, Mail, User, GraduationCap, Skull, Shield } from 'lucide-react';
import MemberProfileDetail from './MemberProfileDetail';

const roleColors = {
  acolyte: 'bg-[#C9A227]/10 text-[#C9A227] border-[#C9A227]/30',
  student: 'bg-blue-100 text-blue-700 border-blue-300',
  nigredo: 'bg-gray-900 text-white border-gray-700',
};

const roleIcons = {
  acolyte: Shield,
  student: GraduationCap,
  nigredo: Skull,
};

export default function MemberProfiles() {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);

  const { data: memberships = [], isLoading } = useQuery({
    queryKey: ['admin-memberships'],
    queryFn: () => base44.entities.Membership.filter({ status: 'active' }),
  });

  const { data: initiationApps = [] } = useQuery({
    queryKey: ['admin-initiation-apps'],
    queryFn: () => base44.entities.InitiationApplication.list(),
  });

  // Build enriched member profiles
  const profiles = memberships.map((m) => {
    const initApp = initiationApps.find(a => a.user_email === m.user_email);
    const roles = [];
    if (m.status === 'active') roles.push('acolyte');
    if (m.is_student && m.student_status === 'active') roles.push('student');
    if (m.nigredo_status === 'approved') roles.push('nigredo');

    return { ...m, roles, initiationApp: initApp };
  });

  const filtered = profiles.filter((p) => {
    const matchesSearch = !search ||
      (p.full_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.user_email || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.location || '').toLowerCase().includes(search.toLowerCase());
    const matchesRole = filterRole === 'all' || p.roles.includes(filterRole);
    return matchesSearch && matchesRole;
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-[#2D1B4E]">Member Profiles</h2>
        <p className="text-[#4A4A4A] text-sm mt-1">View profiles and details of all active temple members</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name, email, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'acolyte', 'student', 'nigredo'].map((role) => (
            <button
              key={role}
              onClick={() => setFilterRole(role)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterRole === role
                  ? 'bg-[#2D1B4E] text-white'
                  : 'bg-white border text-[#4A4A4A] hover:bg-gray-50'
              }`}
            >
              {role === 'all' ? `All (${profiles.length})` : `${role.charAt(0).toUpperCase() + role.slice(1)} (${profiles.filter(p => p.roles.includes(role)).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Member Grid */}
      {isLoading ? (
        <div className="text-center py-12 text-[#4A4A4A]">Loading members...</div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-[#4A4A4A]">No members found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((member) => (
            <Card
              key={member.id}
              className="cursor-pointer hover:shadow-lg transition-shadow border-l-4"
              style={{ borderLeftColor: member.roles.includes('nigredo') ? '#1a1a1a' : member.roles.includes('student') ? '#3b82f6' : '#C9A227' }}
              onClick={() => setSelectedMember(member)}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#2D1B4E] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                    {(member.full_name || '?').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex gap-1 flex-wrap justify-end">
                    {member.roles.map((role) => {
                      const Icon = roleIcons[role];
                      return (
                        <Badge key={role} variant="outline" className={`text-xs ${roleColors[role]}`}>
                          <Icon className="w-3 h-3 mr-1" />
                          {role.charAt(0).toUpperCase() + role.slice(1)}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
                <h3 className="font-semibold text-[#2D1B4E] mb-1">{member.full_name || 'Unknown'}</h3>
                {member.location && (
                  <p className="text-xs text-[#4A4A4A] flex items-center gap-1 mb-1">
                    <MapPin className="w-3 h-3" />{member.location}
                  </p>
                )}
                <p className="text-xs text-[#4A4A4A] flex items-center gap-1">
                  <Mail className="w-3 h-3" />{member.user_email}
                </p>
                {member.magical_practice && (
                  <p className="text-xs text-[#6b6b6b] mt-2 line-clamp-2 italic">"{member.magical_practice}"</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog open={!!selectedMember} onOpenChange={(o) => !o && setSelectedMember(null)}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          {selectedMember && (
            <MemberProfileDetail member={selectedMember} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}