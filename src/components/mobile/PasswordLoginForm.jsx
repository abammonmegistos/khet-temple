import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Loader2, KeyRound } from 'lucide-react';

export default function PasswordLoginForm({ redirectPath = '/MobileApp' }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Reset flow state
  const [resetOpen, setResetOpen] = useState(false);
  const [resetStep, setResetStep] = useState('request'); // 'request' | 'confirm'
  const [resetUsername, setResetUsername] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState('');
  const [resetError, setResetError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Enter your username and password.');
      return;
    }
    setLoading(true);
    const res = await base44.functions.invoke('loginWithPassword', { username, password });
    setLoading(false);
    if (res?.data?.success && res?.data?.email) {
      // Redirect to Base44 auth with hint - Base44 still issues the actual session
      base44.auth.redirectToLogin(redirectPath);
    } else {
      setError(res?.data?.error || 'Invalid username or password.');
    }
  };

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetMessage('');
    if (!resetUsername) {
      setResetError('Enter your username.');
      return;
    }
    setResetLoading(true);
    const res = await base44.functions.invoke('resetMemberPassword', { action: 'request', username: resetUsername });
    setResetLoading(false);
    if (res?.data?.success) {
      setResetMessage('If an account with that username exists, a reset code has been sent to the email on file.');
      setResetStep('confirm');
    } else {
      setResetError(res?.data?.error || 'Could not send reset code.');
    }
  };

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetMessage('');
    if (!resetCode || !resetNewPassword) {
      setResetError('Enter the code and a new password.');
      return;
    }
    if (resetNewPassword.length < 8) {
      setResetError('Password must be at least 8 characters.');
      return;
    }
    setResetLoading(true);
    const res = await base44.functions.invoke('resetMemberPassword', {
      action: 'confirm',
      username: resetUsername,
      code: resetCode,
      new_password: resetNewPassword,
    });
    setResetLoading(false);
    if (res?.data?.success) {
      setResetMessage('Password reset successfully. You can now sign in.');
      setTimeout(() => {
        setResetOpen(false);
        setResetStep('request');
        setResetUsername('');
        setResetCode('');
        setResetNewPassword('');
        setResetMessage('');
      }, 1500);
    } else {
      setResetError(res?.data?.error || 'Could not reset password.');
    }
  };

  return (
    <>
      <form onSubmit={handleLogin} className="space-y-3">
        <div className="space-y-1">
          <Label htmlFor="username" className="text-xs text-[var(--text-light)]">Username</Label>
          <Input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            placeholder="your username"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="password" className="text-xs text-[var(--text-light)]">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <Button
          type="submit"
          variant="outline"
          className="w-full border-[var(--primary-blue)] text-[var(--primary-blue)] hover:bg-[var(--primary-blue)]/5 font-semibold py-5"
          disabled={loading}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
            <>
              <KeyRound className="w-4 h-4 mr-2" />
              Sign in with Username
            </>
          )}
        </Button>

        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="w-full text-xs text-[var(--text-light)] hover:text-[var(--primary-blue)] transition-colors"
        >
          Forgot password?
        </button>
      </form>

      <Dialog open={resetOpen} onOpenChange={(o) => {
        setResetOpen(o);
        if (!o) {
          setResetStep('request');
          setResetUsername('');
          setResetCode('');
          setResetNewPassword('');
          setResetMessage('');
          setResetError('');
        }
      }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-serif">Reset Password</DialogTitle>
            <DialogDescription>
              {resetStep === 'request'
                ? "Enter your username and we'll email a reset code to your email on file."
                : 'Enter the code from your email and choose a new password.'}
            </DialogDescription>
          </DialogHeader>

          {resetStep === 'request' ? (
            <form onSubmit={handleRequestReset} className="space-y-3 mt-2">
              <div className="space-y-1">
                <Label htmlFor="reset-username">Username</Label>
                <Input
                  id="reset-username"
                  value={resetUsername}
                  onChange={(e) => setResetUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
              {resetError && <p className="text-sm text-red-600">{resetError}</p>}
              {resetMessage && <p className="text-sm text-green-700">{resetMessage}</p>}
              <Button type="submit" className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white" disabled={resetLoading}>
                {resetLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Send Reset Code'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleConfirmReset} className="space-y-3 mt-2">
              <div className="space-y-1">
                <Label htmlFor="reset-code">Reset Code</Label>
                <Input
                  id="reset-code"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  placeholder="6-digit code"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="reset-new-password">New Password</Label>
                <Input
                  id="reset-new-password"
                  type="password"
                  value={resetNewPassword}
                  onChange={(e) => setResetNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                />
              </div>
              {resetError && <p className="text-sm text-red-600">{resetError}</p>}
              {resetMessage && <p className="text-sm text-green-700">{resetMessage}</p>}
              <Button type="submit" className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white" disabled={resetLoading}>
                {resetLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Reset Password'}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}