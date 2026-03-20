import React from 'react';
import { Badge } from "@/components/ui/badge";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Mail, Calendar, Shield, GraduationCap, Skull, Sparkles, BookOpen } from 'lucide-react';

const roleColors = {
  acolyte: 'bg-[#C9A227]/10 text-[#C9A227] border-[#C9A227]/30',
  student: 'bg-blue-100 text-blue-700 border-blue-300',
  nigredo: 'bg-gray-900 text-white border-gray-700',
};
const roleIcons = { acolyte: Shield, student: GraduationCap, nigredo: Skull };

const patronLabels = { none: 'None', neophyte: 'Neophyte', adeptus: 'Adeptus', magus: 'Magus' };

export default function MemberProfileDetail({ member }) {
  const initials = (member.full_name || '?').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  // Build a summary from application answers
  const summaryParts = [];
  if (member.magical_practice) summaryParts.push(member.magical_practice);
  if (member.why_seeking_membership) summaryParts.push(member.why_seeking_membership);
  if (member.practice_goals) summaryParts.push(member.practice_goals);

  const initApp = member.initiationApp;

  return (
    <>
      <DialogHeader>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#2D1B4E] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            {initials}
          </div>
          <div>
            <DialogTitle className="text-xl font-serif text-[#2D1B4E]">{member.full_name || 'Unknown'}</DialogTitle>
            <div className="flex gap-1.5 mt-1 flex-wrap">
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
        </div>
      </DialogHeader>

      <div className="space-y-5 mt-4">
        {/* Contact & Location */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-[#2D1B4E] uppercase tracking-wider">Contact Information</h4>
          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            <p className="text-sm flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#C9A227]" />{member.user_email}
            </p>
            {member.location && (
              <p className="text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C9A227]" />{member.location}
              </p>
            )}
            {member.start_date && (
              <p className="text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C9A227]" />Member since {member.start_date}
              </p>
            )}
          </div>
        </div>

        {/* Membership Details */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-[#2D1B4E] uppercase tracking-wider">Membership Details</h4>
          <div className="bg-gray-50 rounded-lg p-3 space-y-1.5 text-sm">
            {member.membership_id && <p><span className="text-[#4A4A4A]">ID:</span> <code className="bg-white px-1.5 py-0.5 rounded text-xs">{member.membership_id}</code></p>}
            <p><span className="text-[#4A4A4A]">Patron Tier:</span> {patronLabels[member.patron_tier] || 'None'}</p>
            {member.is_student && <p><span className="text-[#4A4A4A]">Student ID:</span> {member.student_id || 'N/A'} — <span className="capitalize">{member.student_status}</span></p>}
            {member.program && <p><span className="text-[#4A4A4A]">Program:</span> {member.program}</p>}
          </div>
        </div>

        {/* Application Summary */}
        {summaryParts.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#2D1B4E] uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C9A227]" />Application Summary
            </h4>
            <div className="bg-gray-50 rounded-lg p-3 space-y-3">
              {member.magical_practice && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Magical Practice</p>
                  <p className="text-sm text-[#2D1B4E]">{member.magical_practice}</p>
                </div>
              )}
              {member.why_seeking_membership && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Why Seeking Membership</p>
                  <p className="text-sm text-[#2D1B4E]">{member.why_seeking_membership}</p>
                </div>
              )}
              {member.practice_goals && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Practice Goals</p>
                  <p className="text-sm text-[#2D1B4E]">{member.practice_goals}</p>
                </div>
              )}
              {member.why_esoteric_community && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Why Esoteric Community</p>
                  <p className="text-sm text-[#2D1B4E]">{member.why_esoteric_community}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Initiation Application Info */}
        {initApp && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-[#2D1B4E] uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#C9A227]" />Initiation Application
            </h4>
            <div className="bg-gray-50 rounded-lg p-3 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#4A4A4A]">Status:</span>
                <Badge variant="outline" className={
                  initApp.status === 'approved' ? 'bg-green-100 text-green-700' :
                  initApp.status === 'denied' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }>{initApp.status}</Badge>
              </div>
              {initApp.spiritual_path && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Spiritual Path</p>
                  <p className="text-sm text-[#2D1B4E]">{initApp.spiritual_path}</p>
                </div>
              )}
              {initApp.why_seek_initiation && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Why Seeking Initiation</p>
                  <p className="text-sm text-[#2D1B4E]">{initApp.why_seek_initiation}</p>
                </div>
              )}
              {initApp.religious_background && (
                <div>
                  <p className="text-xs font-medium text-[#4A4A4A] mb-0.5">Religious Background</p>
                  <p className="text-sm text-[#2D1B4E]">{initApp.religious_background}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}