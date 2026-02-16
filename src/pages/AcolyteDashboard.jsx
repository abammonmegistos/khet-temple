import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Sparkles, Shield, LogOut, Heart } from 'lucide-react';
import AcolyteContent from '../components/dashboard/AcolyteContent';
import MagusContent from '../components/dashboard/MagusContent';

export default function AcolyteDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (error) {
        window.location.href = '/';
      }
    };
    fetchUser();
  }, []);

  const { data: membership, isLoading: membershipLoading } = useQuery({
    queryKey: ['membership', user?.email],
    queryFn: async () => {
      const allMemberships = await base44.entities.Membership.list();
      const match = allMemberships.find(
        m => m.user_email?.toLowerCase() === user.email.toLowerCase()
      );
      return match || null;
    },
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="min-h-screen tk-page tk-gradient flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[var(--tk-yellow)] animate-pulse" />
      </div>
    );
  }

  if (membershipLoading) {
    return (
      <div className="min-h-screen tk-page tk-gradient flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[var(--tk-yellow)] animate-pulse" />
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="min-h-screen tk-page bg-[var(--tk-blue)]/5 flex items-center justify-center px-6">
        <Card className="max-w-md border-[var(--tk-yellow)]/30">
          <CardContent className="p-8 text-center">
            <Sparkles className="w-12 h-12 text-[var(--tk-yellow)] mx-auto mb-4" />
            <h2 className="text-2xl text-[var(--tk-blue)] mb-2 tk-heading">No Membership Found</h2>
            <p className="text-gray-600 mb-6 tk-body">You don't have an active membership yet.</p>
            <Button asChild className="bg-[var(--tk-blue)] hover:bg-[var(--tk-blue-dark)] text-white">
              <Link to={createPageUrl('AcolyteApplication')}>Apply for Membership</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (membership.status === 'pending_verification' || membership.status === 'pending') {
    return (
      <div className="min-h-screen tk-page bg-[var(--tk-blue)]/5 flex items-center justify-center px-6">
        <Card className="max-w-md border-[var(--tk-yellow)]/30">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-[var(--tk-yellow)]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-[var(--tk-blue)]" />
            </div>
            <h2 className="text-2xl text-[var(--tk-blue)] mb-2 tk-heading">Application Under Review</h2>
            <p className="text-gray-600 mb-6 tk-body">
              {membership.status === 'pending_verification' 
                ? 'Please verify your email to complete your application. Check your inbox for a verification code.'
                : 'Your membership application is currently under review. You\'ll receive an email once an administrator has made a decision.'
              }
            </p>
            <Button asChild variant="outline" className="border-[var(--tk-blue)] text-[var(--tk-blue)]">
              <Link to={createPageUrl('Home')}>Return Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-screen tk-page bg-gray-50">
      {/* Temple Khet Dashboard Header */}
      <div className="tk-gradient text-white py-12 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--tk-yellow)]/10 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--tk-green)]/10 rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[var(--tk-yellow)] tk-subheading text-sm tracking-widest mb-2">TEMPLE KHET</p>
              <Badge className="bg-[var(--tk-yellow)]/20 text-[var(--tk-yellow)] border-[var(--tk-yellow)]/30 mb-3">
                <Sparkles className="w-4 h-4 mr-2" />
                Acolyte Member
              </Badge>
              {membership.patron_tier && membership.patron_tier !== 'none' && (
                <Badge className="bg-[var(--tk-green)]/20 text-[var(--tk-green)] border-[var(--tk-green)]/30 ml-2">
                  <Heart className="w-3 h-3 mr-1" />
                  {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)} Patron
                </Badge>
              )}
            </div>
            <Button
              onClick={() => base44.auth.logout()}
              variant="outline"
              className="text-white border-white/40 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <h1 className="text-3xl md:text-4xl mb-2 tk-heading">
            Welcome, {membership.username || user.full_name}
          </h1>
          <p className="text-white/70 tk-body">
            {membership.location || 'Member of Temple Khet'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {isAdmin ? (
          <Tabs defaultValue="acolyte" className="space-y-8">
            <TabsList className="bg-white h-auto p-1 gap-1">
              <TabsTrigger 
                value="magus" 
                className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white px-6 py-3 text-base"
              >
                <Shield className="w-5 h-5 mr-2" />
                Magus Administrator
              </TabsTrigger>
              <TabsTrigger 
                value="acolyte" 
                className="data-[state=active]:bg-[var(--tk-blue)] data-[state=active]:text-white px-6 py-3 text-base"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Acolyte
              </TabsTrigger>
            </TabsList>

            <TabsContent value="magus">
              <MagusContent user={user} />
            </TabsContent>

            <TabsContent value="acolyte">
              <AcolyteContent user={user} membership={membership} />
            </TabsContent>
          </Tabs>
        ) : (
          <AcolyteContent user={user} membership={membership} />
        )}
      </div>
    </div>
  );
}