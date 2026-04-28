import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import LocationSearch from '../components/LocationSearch';

export default function MobileAcolyteApplication() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    location: '',
    magical_practice: '',
    why_seeking_membership: '',
    practice_goals: '',
    why_esoteric_community: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) {
        base44.auth.redirectToLogin('/MobileAcolyteApplication');
        return;
      }
      const u = await base44.auth.me();
      setUser(u);
      setFormData(prev => ({ ...prev, full_name: u.full_name || '' }));

      const existing = await base44.entities.Membership.filter({ user_email: u.email });
      if (existing.length > 0) {
        const m = existing[0];
        if (m.status === 'active') navigate('/MobileDashboard', { replace: true });
        else navigate('/ApplicationPending', { replace: true });
        return;
      }
      setAuthChecking(false);
    };
    init();
  }, [navigate]);

  const isFormValid = formData.full_name && formData.username && formData.location &&
    formData.magical_practice && formData.why_seeking_membership &&
    formData.practice_goals && formData.why_esoteric_community;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setLoading(true);

    const response = await base44.functions.invoke('submitAcolyteApplication', formData);

    if (response.data?.error) {
      toast.error(response.data.error);
      setLoading(false);
      return;
    }

    toast.success('Application submitted! It is now under review.');
    navigate('/ApplicationPending', { replace: true });
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[var(--mobile-bg)] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--primary-blue)]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--mobile-bg)]/95 backdrop-blur-md border-b border-gray-200/50 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => base44.auth.logout('/MobileApp')}
          className="p-2 -ml-2 text-[var(--primary-blue)]"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-serif text-[var(--primary-blue)] text-lg">Membership Application</h1>
      </div>

      {/* Intro */}
      <div className="px-6 pt-6 pb-4 text-center">
        <div className="inline-flex items-center gap-2 bg-[var(--primary-blue)]/10 text-[var(--primary-blue)] px-3 py-1 rounded-full text-xs mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Esoteric Temple Membership</span>
        </div>
        <h2 className="text-2xl font-serif text-[var(--primary-blue)] mb-2">
          Apply to Become a Member
        </h2>
        <p className="text-sm text-[var(--text-light)]/80 break-all">
          {user?.email}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-5 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="full_name" className="text-sm">Full Name *</Label>
          <Input
            id="full_name"
            type="text"
            placeholder="Your full legal name"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className="h-12 text-base bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="username" className="text-sm">Username *</Label>
          <Input
            id="username"
            type="text"
            placeholder="Choose a username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="h-12 text-base bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Location *</Label>
          <LocationSearch
            value={formData.location}
            onChange={(loc) => setFormData({ ...formData, location: loc })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="magical_practice" className="text-sm">Your Magical Practice *</Label>
          <Textarea
            id="magical_practice"
            placeholder="Tell us about your magical interests and practice..."
            value={formData.magical_practice}
            onChange={(e) => setFormData({ ...formData, magical_practice: e.target.value })}
            rows={4}
            className="text-base bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="why_seeking_membership" className="text-sm">Why are you seeking membership? *</Label>
          <Textarea
            id="why_seeking_membership"
            placeholder="Tell us why you'd like to join..."
            value={formData.why_seeking_membership}
            onChange={(e) => setFormData({ ...formData, why_seeking_membership: e.target.value })}
            rows={4}
            className="text-base bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="practice_goals" className="text-sm">What are your goals with your practice? *</Label>
          <Textarea
            id="practice_goals"
            placeholder="Describe what you hope to achieve..."
            value={formData.practice_goals}
            onChange={(e) => setFormData({ ...formData, practice_goals: e.target.value })}
            rows={4}
            className="text-base bg-white"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="why_esoteric_community" className="text-sm">Why do you seek an esoteric community? *</Label>
          <Textarea
            id="why_esoteric_community"
            placeholder="Share what community means to your path..."
            value={formData.why_esoteric_community}
            onChange={(e) => setFormData({ ...formData, why_esoteric_community: e.target.value })}
            rows={4}
            className="text-base bg-white"
            required
          />
        </div>

        <div className="bg-[var(--primary-blue)]/5 p-4 rounded-xl">
          <h3 className="font-serif text-[var(--primary-blue)] mb-2 text-sm">As a Member, you'll receive:</h3>
          <ul className="space-y-1.5 text-xs text-[var(--text-light)]">
            <li>✓ Access to monthly newsletters</li>
            <li>✓ View community events calendar</li>
            <li>✓ Indoctrination documents and materials</li>
            <li>✓ Access to ritual library and PDF resources</li>
            <li>✓ 5% discount code for the Bazaar</li>
            <li>✓ Unique Membership ID and certificate</li>
          </ul>
        </div>

        <Button
          type="submit"
          className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white font-semibold py-6 text-base"
          disabled={loading || !isFormValid}
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</>
          ) : (
            'Submit Application'
          )}
        </Button>
      </form>
    </div>
  );
}