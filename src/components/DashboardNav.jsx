import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Sparkles, LogIn, UserPlus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function DashboardNav({ onNavigate }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [mode, setMode] = useState('choose'); // 'choose', 'login', 'forgot', 'resetSent'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const isAuthenticated = await base44.auth.isAuthenticated();
        if (isAuthenticated) {
          const currentUser = await base44.auth.me();
          setUser(currentUser);
        }
      } catch {
        // User not authenticated
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const [pendingMessage, setPendingMessage] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setPendingMessage('');
    setLoginError('');
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      
      // Check membership status before redirecting
      const memberships = await base44.entities.Membership.filter({ user_email: email });
      if (memberships.length > 0) {
        const membership = memberships[0];
        if (membership.status === 'pending' || membership.status === 'pending_verification') {
          await base44.auth.logout();
          setPendingMessage('Your application is still pending. You will be emailed when it is approved.');
          setSubmitting(false);
          return;
        }
      }
      
      window.location.href = createPageUrl('AcolyteDashboard');
    } catch (error) {
      setLoginError('Incorrect email or password. Please try again.');
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setLoginError('');
    try {
      await base44.auth.resetPasswordRequest(email);
      setMode('resetSent');
    } catch (error) {
      setLoginError('Could not send reset email. Please check your email address.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetDialog = () => {
    setMode('choose');
    setEmail('');
    setPassword('');
    setPendingMessage('');
    setLoginError('');
  };

  if (loading) return null;

  if (user) {
    return (
      <Button asChild className="bg-[#1a3f8f] hover:bg-[#0f2a5f] text-white font-semibold" onClick={onNavigate}>
        <Link to={createPageUrl('AcolyteDashboard')}>
          <Sparkles className="w-4 h-4 mr-2" />
          Dashboard
        </Link>
      </Button>
    );
  }

  return (
    <>
      <Button 
        onClick={(e) => { e.stopPropagation(); setShowDialog(true); resetDialog(); }}
        className="bg-[#1a3f8f] hover:bg-[#0f2a5f] text-white font-semibold"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        Dashboard
      </Button>

      <Dialog open={showDialog} onOpenChange={(open) => { setShowDialog(open); if (!open) resetDialog(); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {mode === 'choose' && 'Access Your Dashboard'}
              {mode === 'login' && 'Member Login'}
              {mode === 'forgot' && 'Reset Password'}
              {mode === 'resetSent' && 'Check Your Email'}
            </DialogTitle>
            <DialogDescription>
              {mode === 'choose' && 'Login to your account or apply for membership'}
              {mode === 'login' && 'Enter your credentials to access your dashboard'}
              {mode === 'forgot' && 'Enter your email and we\'ll send you a reset link'}
              {mode === 'resetSent' && 'A password reset link has been sent to your email'}
            </DialogDescription>
          </DialogHeader>

          {mode === 'choose' ? (
            <div className="grid gap-3 mt-6">
              <Button
                onClick={() => setMode('login')}
                className="bg-[#1a3f8f] hover:bg-[#0f2a5f] text-white h-auto py-4 flex flex-col items-center justify-center gap-2"
              >
                <LogIn className="w-5 h-5" />
                <span>Login</span>
                <span className="text-xs font-normal text-blue-100">I already have an account</span>
              </Button>

              <Button
                asChild
                onClick={() => setShowDialog(false)}
                className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] h-auto py-4 flex flex-col items-center justify-center gap-2"
              >
                <Link to={createPageUrl('AcolyteApplication')}>
                  <UserPlus className="w-5 h-5" />
                  <span>Apply for Membership</span>
                  <span className="text-xs font-normal text-[#2D1B4E]/70">Fill out the application form</span>
                </Link>
              </Button>
            </div>
          ) : (
            <>
            {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4 mt-4">
              {pendingMessage && (
                <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-4 text-sm">
                  {pendingMessage}
                </div>
              )}
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
                  {loginError}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#1a3f8f] hover:bg-[#0f2a5f]"
                disabled={submitting}
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <LogIn className="w-4 h-4 mr-2" />}
                {submitting ? 'Logging in...' : 'Login'}
              </Button>
              <div className="flex items-center justify-between">
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setMode('choose')}
                >
                  Back
                </Button>
                <Button 
                  type="button" 
                  variant="link" 
                  size="sm"
                  className="text-[#1a3f8f]"
                  onClick={() => { setMode('forgot'); setLoginError(''); }}
                >
                  Forgot password?
                </Button>
              </div>
            </form>
            )}

            {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4 mt-4">
              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-sm">
                  {loginError}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="resetEmail">Email</Label>
                <Input
                  id="resetEmail"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#1a3f8f] hover:bg-[#0f2a5f]"
                disabled={submitting}
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {submitting ? 'Sending...' : 'Send Reset Link'}
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full"
                onClick={() => { setMode('login'); setLoginError(''); }}
              >
                Back to Login
              </Button>
            </form>
            )}

            {mode === 'resetSent' && (
            <div className="mt-4 space-y-4">
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 text-sm">
                We've sent a password reset link to <strong>{email}</strong>. Please check your inbox (and spam folder) and follow the instructions.
              </div>
              <Button 
                className="w-full bg-[#1a3f8f] hover:bg-[#0f2a5f]"
                onClick={() => { setMode('login'); setLoginError(''); }}
              >
                Back to Login
              </Button>
            </div>
            )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}