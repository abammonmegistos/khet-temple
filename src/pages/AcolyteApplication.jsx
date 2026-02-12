import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '../utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Clock, Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AcolyteApplication() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [alreadyMember, setAlreadyMember] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    username: '',
    location: '',
    magical_practice: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const checkExisting = async () => {
      const isAuthenticated = await base44.auth.isAuthenticated();
      if (isAuthenticated) {
        const user = await base44.auth.me();
        // Check if already has membership
        const memberships = await base44.entities.Membership.filter({ 
          user_email: user.email 
        });
        if (memberships.length > 0) {
          if (memberships[0].status === 'active') {
            window.location.href = createPageUrl('AcolyteDashboard');
            return;
          }
          if (memberships[0].status === 'pending') {
            setSubmitted(true);
          }
        }
        // Pre-fill form with user data
        setFormData(prev => ({
          ...prev,
          full_name: user.full_name || '',
          email: user.email || ''
        }));
      }
      setCheckingAuth(false);
    };
    checkExisting();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check if user is already authenticated
      const isAuthenticated = await base44.auth.isAuthenticated();
      
      if (!isAuthenticated) {
        // Not logged in — redirect to Base44 signup/login flow, then come back
        base44.auth.redirectToLogin(createPageUrl('AcolyteApplication'));
        return;
      }

      const user = await base44.auth.me();

      // Check if membership already exists
      const existing = await base44.entities.Membership.filter({ user_email: user.email });
      if (existing.length > 0) {
        toast.error('You already have a membership application.');
        setLoading(false);
        return;
      }

      // Save profile info on user
      await base44.auth.updateMe({
        username: formData.username,
        location: formData.location,
        magical_practice: formData.magical_practice
      });

      // Create pending membership
      await base44.entities.Membership.create({
        user_email: user.email,
        full_name: formData.full_name || user.full_name,
        username: formData.username,
        location: formData.location,
        magical_practice: formData.magical_practice,
        status: 'pending',
        start_date: new Date().toISOString().split('T')[0],
        discount_code: 'WASPSH144'
      });

      setSubmitted(true);
      toast.success('Application submitted! Awaiting admin approval.');
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
      setLoading(false);
    }
  };

  if (checkingAuth) {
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
              Your membership application is now pending review by an administrator. 
              Once approved, your Membership ID will be generated and you'll have full access to your dashboard.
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
            Esoteric Temple Membership
          </Badge>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
            Apply to Become a Member
          </h1>
          <p className="text-[#4A4A4A]">
            Join The Adept's College of Magicians as a recognized Acolyte member of our Esoteric Temple.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Membership Application</CardTitle>
            <CardDescription>
              Fill out the form below. After submitting, your application will be reviewed by an administrator. Once approved, you'll receive your Membership ID and dashboard access.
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
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  disabled={!!formData.email && checkingAuth === false}
                />
                <p className="text-xs text-[#4A4A4A] mt-1">
                  This will be your login email. You'll set your password during account creation.
                </p>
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

              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>How it works:</strong> After clicking submit, you'll be asked to create an account (email & password). 
                  Your application will then be reviewed by an administrator. Once approved, you'll be able to log in and access your member dashboard.
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Submitting...
                  </>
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