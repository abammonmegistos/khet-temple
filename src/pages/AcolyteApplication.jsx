import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import LocationSearch from '../components/LocationSearch';

export default function AcolyteApplication() {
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
        base44.auth.redirectToLogin('/AcolyteApplication');
        return;
      }
      const u = await base44.auth.me();
      setUser(u);
      setFormData(prev => ({ ...prev, full_name: u.full_name || '' }));

      // If they already have a membership, route them appropriately
      const existing = await base44.entities.Membership.filter({ user_email: u.email });
      if (existing.length > 0) {
        const m = existing[0];
        if (m.status === 'active') navigate('/AcolyteDashboard', { replace: true });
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
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#2D1B4E]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Badge className="bg-[#2D1B4E] text-white mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Esoteric Temple Membership
          </Badge>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
            Apply to Become a Member
          </h1>
          <p className="text-[#4A4A4A]">
            Welcome, {user?.email}. Complete the application below to join The Adept's College of Magicians as an Acolyte.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Membership Application</CardTitle>
            <CardDescription>
              Your account has already been verified. Once you submit, your application will be reviewed by an administrator.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="full_name">Full Name *</Label>
                <Input
                  id="full_name"
                  type="text"
                  placeholder="Your full legal name"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="username">Username *</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label>Location *</Label>
                <LocationSearch
                  value={formData.location}
                  onChange={(loc) => setFormData({ ...formData, location: loc })}
                />
              </div>

              <div>
                <Label htmlFor="magical_practice">Your Magical Practice *</Label>
                <Textarea
                  id="magical_practice"
                  placeholder="Tell us about your magical interests and practice..."
                  value={formData.magical_practice}
                  onChange={(e) => setFormData({ ...formData, magical_practice: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="why_seeking_membership">Why are you seeking membership with the College of Adepts? *</Label>
                <Textarea
                  id="why_seeking_membership"
                  placeholder="Tell us why you'd like to join..."
                  value={formData.why_seeking_membership}
                  onChange={(e) => setFormData({ ...formData, why_seeking_membership: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="practice_goals">What are your goals with your practice? *</Label>
                <Textarea
                  id="practice_goals"
                  placeholder="Describe what you hope to achieve..."
                  value={formData.practice_goals}
                  onChange={(e) => setFormData({ ...formData, practice_goals: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="why_esoteric_community">Why do you seek an esoteric community? *</Label>
                <Textarea
                  id="why_esoteric_community"
                  placeholder="Share what community means to your path..."
                  value={formData.why_esoteric_community}
                  onChange={(e) => setFormData({ ...formData, why_esoteric_community: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div className="bg-[#2D1B4E]/5 p-4 rounded-lg">
                <h3 className="font-serif text-[#2D1B4E] mb-2">As a Member, you'll receive:</h3>
                <ul className="space-y-1 text-sm text-[#4A4A4A]">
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
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={loading || !isFormValid}
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</>
                ) : (
                  'Submit Application'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}