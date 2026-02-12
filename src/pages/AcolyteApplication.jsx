import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '../utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Clock, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function AcolyteApplication() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    location: '',
    magical_practice: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const isAuthenticated = await base44.auth.isAuthenticated();
        if (!isAuthenticated) {
          window.location.href = createPageUrl('Home');
          return;
        }

        const currentUser = await base44.auth.me();
        setUser(currentUser);
        
        // Check if already has acolyte membership
        const memberships = await base44.entities.Membership.filter({ 
          user_email: currentUser.email,
          tier: 'acolyte'
        });
        if (memberships.length > 0) {
          window.location.href = createPageUrl('AcolyteDashboard');
        }
      } catch (error) {
        window.location.href = createPageUrl('Home');
      }
    };
    fetchUser();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Generate unique membership ID
      const membershipId = 'ACM-' + Date.now().toString(36).toUpperCase();

      // Update user profile
      await base44.auth.updateMe({
        username: formData.username,
        location: formData.location,
        magical_practice: formData.magical_practice,
        membership_id: membershipId
      });

      // Create acolyte membership as pending (requires admin approval)
      const discountCode = 'WASPSH144';
      await base44.entities.Membership.create({
        user_email: user.email,
        tier: 'acolyte',
        status: 'pending',
        start_date: new Date().toISOString().split('T')[0],
        discount_code: discountCode
      });

      setSubmitted(true);
      toast.success('Application submitted! Awaiting approval.');
    } catch (error) {
      toast.error('Failed to submit application');
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Clock className="w-16 h-16 text-[#C9A227] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Submitted!</h2>
            <p className="text-[#4A4A4A] mb-4">
              Your application is now pending review. You will receive access once an administrator approves your membership.
            </p>
            <Button 
              asChild
              variant="outline"
              className="border-[#2D1B4E] text-[#2D1B4E]"
            >
              <a href={createPageUrl('Home')}>Return Home</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Badge className="bg-[#2D1B4E] text-white mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Acolyte Membership
          </Badge>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
            Become a Recognized Member
          </h1>
          <p className="text-[#4A4A4A]">
            Join The Adept's College of Magicians as an Acolyte and gain access to our community, resources, and services.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Application Form</CardTitle>
            <CardDescription>
              Tell us a bit about yourself to complete your membership
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={user.email}
                  disabled
                  className="bg-gray-50"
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
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="City, State, Country"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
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

              <div className="bg-[#2D1B4E]/5 p-4 rounded-lg">
                <h3 className="font-serif text-[#2D1B4E] mb-2">As an Acolyte, you'll receive:</h3>
                <ul className="space-y-1 text-sm text-[#4A4A4A]">
                  <li>✓ Access to monthly newsletters</li>
                  <li>✓ View community events calendar</li>
                  <li>✓ Indoctrination documents and materials</li>
                  <li>✓ Access to ritual library and PDF resources</li>
                  <li>✓ 5% discount code for the Bazaar</li>
                  <li>✓ Unique membership ID and certificate</li>
                </ul>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}