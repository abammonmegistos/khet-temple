import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Sparkles, LogIn, Zap, Gift } from 'lucide-react';

export default function DashboardNav() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);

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

  if (loading) return null;

  if (user) {
    return (
      <Button asChild className="bg-[#1a3f8f] hover:bg-[#0f2a5f] text-white font-semibold">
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
        onClick={() => setShowDialog(true)}
        className="bg-[#1a3f8f] hover:bg-[#0f2a5f] text-white font-semibold"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        Dashboard
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Access Your Dashboard</DialogTitle>
            <DialogDescription>
              Choose how you'd like to access member benefits
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 mt-6">
            <Button
              onClick={() => {
                base44.auth.redirectToLogin(createPageUrl('AcolyteDashboard'));
                setShowDialog(false);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white h-auto py-4 flex flex-col items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              <span>Login</span>
              <span className="text-xs font-normal text-blue-100">Sign in to existing account</span>
            </Button>

            <Button
              asChild
              onClick={() => setShowDialog(false)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white h-auto py-4 flex flex-col items-center justify-center gap-2"
            >
              <Link to={createPageUrl('Service')}>
                <Zap className="w-5 h-5" />
                <span>Service Membership</span>
                <span className="text-xs font-normal text-emerald-100">Apply for free acolyte tier</span>
              </Link>
            </Button>

            <Button
              asChild
              onClick={() => setShowDialog(false)}
              className="bg-amber-600 hover:bg-amber-700 text-white h-auto py-4 flex flex-col items-center justify-center gap-2"
            >
              <Link to={createPageUrl('Patrons')}>
                <Gift className="w-5 h-5" />
                <span>Premium Subscription</span>
                <span className="text-xs font-normal text-amber-100">Unlock exclusive content</span>
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}