import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Loader2, XCircle } from 'lucide-react';

export default function ApplicationPending() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [membership, setMembership] = useState(null);

  useEffect(() => {
    const init = async () => {
      const authed = await base44.auth.isAuthenticated();
      if (!authed) {
        base44.auth.redirectToLogin('/ApplicationPending');
        return;
      }
      const u = await base44.auth.me();
      setUser(u);

      const results = await base44.entities.Membership.filter({ user_email: u.email });
      const m = results.length > 0 ? results[0] : null;

      if (!m) {
        navigate('/AcolyteApplication', { replace: true });
        return;
      }
      if (m.status === 'active') {
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        navigate(isMobile ? '/MobileDashboard' : '/AcolyteDashboard', { replace: true });
        return;
      }

      setMembership(m);
      setLoading(false);
    };
    init();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#2D1B4E]" />
      </div>
    );
  }

  const denied = membership.status === 'denied';

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          {denied ? (
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          ) : (
            <Clock className="w-16 h-16 text-[#C9A227] mx-auto mb-4" />
          )}
          <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">
            {denied ? 'Application Not Approved' : 'Application Under Review'}
          </h2>
          <p className="text-[#4A4A4A] mb-4">
            {denied
              ? 'Your membership application was not approved at this time. Please contact us if you have questions.'
              : 'Your membership application is being reviewed by Temple staff. You will receive an email once your application has been accepted.'}
          </p>
          <p className="text-xs text-[#4A4A4A]/60 mb-6">
            Signed in as {user?.email}
          </p>
          <Button
            variant="outline"
            className="border-[#2D1B4E] text-[#2D1B4E]"
            onClick={() => base44.auth.logout('/')}
          >
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}