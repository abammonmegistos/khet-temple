import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '../utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Clock, Sparkles, Loader2, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import LocationSearch from '../components/LocationSearch';

export default function AcolyteApplication() {
  const [step, setStep] = useState('form'); // 'form', 'verify', 'done'
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    username: '',
    password: '',
    confirm_password: '',
    location: '',
    magical_practice: '',
    why_seeking_membership: '',
    practice_goals: '',
    why_esoteric_community: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isEmailValid = emailRegex.test(formData.email);
  const showEmailError = formData.email.length > 0 && !isEmailValid;

  // Password validation
  const isPasswordLong = formData.password.length >= 8;
  const passwordsMatch = formData.password === formData.confirm_password && formData.confirm_password.length > 0;

  const isFormValid = formData.full_name && isEmailValid && formData.username && 
    isPasswordLong && passwordsMatch && formData.location && formData.magical_practice &&
    formData.why_seeking_membership && formData.practice_goals && formData.why_esoteric_community;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setLoading(true);

    const response = await base44.functions.invoke('registerApplicant', {
      email: formData.email,
      password: formData.password,
      full_name: formData.full_name,
      username: formData.username,
      location: formData.location,
      magical_practice: formData.magical_practice,
      why_seeking_membership: formData.why_seeking_membership,
      practice_goals: formData.practice_goals,
      why_esoteric_community: formData.why_esoteric_community
    });

    if (response.data.error) {
      toast.error(response.data.error);
      setLoading(false);
      return;
    }

    setStep('verify');
    setLoading(false);
    toast.success('Account created! Please check your email for a verification code.');
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setVerifying(true);

    const response = await base44.functions.invoke('verifyApplicantEmail', {
      email: formData.email,
      otpCode
    });

    if (response.data.error) {
      toast.error(response.data.error);
      setVerifying(false);
      return;
    }

    setStep('done');
    setVerifying(false);
    toast.success('Email verified! Your application is now under review.');
  };

  const handleResendOtp = async () => {
    setResending(true);
    const response = await base44.functions.invoke('resendOtp', {
      email: formData.email
    });
    if (response.data.error) {
      toast.error(response.data.error);
    } else {
      toast.success('Verification code resent!');
    }
    setResending(false);
  };

  if (step === 'done') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Clock className="w-16 h-16 text-[#C9A227] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Under Review!</h2>
            <p className="text-[#4A4A4A] mb-4">
              Your email has been verified and your membership application is now pending review by an administrator.
              You'll receive an email once your application has been reviewed.
            </p>
            <p className="text-sm text-[#4A4A4A] mb-6">
              You can try logging in anytime to check your status.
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

  if (step === 'verify') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <Sparkles className="w-12 h-12 text-[#C9A227] mx-auto mb-2" />
            <CardTitle className="text-2xl font-serif text-[#2D1B4E]">Verify Your Email</CardTitle>
            <CardDescription>
              We sent a verification code to <strong>{formData.email}</strong>. Enter it below to confirm your email address.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="text-center text-lg tracking-widest"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={verifying || otpCode.length < 4}
              >
                {verifying ? (
                  <><Loader2 className="w-4 h-4 animate-spin mr-2" />Verifying...</>
                ) : (
                  'Verify Email'
                )}
              </Button>
              <div className="text-center">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-sm text-[#4A4A4A]"
                  onClick={handleResendOtp}
                  disabled={resending}
                >
                  {resending ? 'Resending...' : "Didn't receive a code? Resend"}
                </Button>
              </div>
            </form>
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
              Fill out the form below. You'll create your login credentials as part of this application. After verifying your email, your application will be reviewed by an administrator.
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
                  type="text"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={showEmailError ? 'border-red-400 focus-visible:ring-red-400' : isEmailValid ? 'border-green-400 focus-visible:ring-green-400' : ''}
                  required
                />
                <div className="flex items-center gap-1 mt-1">
                  {showEmailError && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <XCircle className="w-3 h-3" />
                      Please enter a valid email address
                    </p>
                  )}
                  {isEmailValid && (
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Valid email address
                    </p>
                  )}
                </div>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="password">Password *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {formData.password.length > 0 && !isPasswordLong && (
                    <p className="text-xs text-red-500 mt-1">Minimum 8 characters</p>
                  )}
                  {isPasswordLong && (
                    <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Strong enough
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="confirm_password">Confirm Password *</Label>
                  <div className="relative">
                    <Input
                      id="confirm_password"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirm_password}
                      onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                      className="pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {formData.confirm_password.length > 0 && !passwordsMatch && (
                    <p className="text-xs text-red-500 mt-1">Passwords don't match</p>
                  )}
                  {passwordsMatch && (
                    <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Passwords match
                    </p>
                  )}
                </div>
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
                <Label htmlFor="why_seeking_membership">Why are you seeking membership with the College of Adept's? *</Label>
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

              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>How it works:</strong> After submitting, you'll verify your email with a code we send you. 
                  Your application will then be reviewed by an administrator. Once approved, you'll receive an email and can log in to access your member dashboard.
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={loading || !isFormValid}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Creating Account...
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