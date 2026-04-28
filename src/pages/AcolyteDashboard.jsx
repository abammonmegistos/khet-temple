import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from 'react-router-dom';
import { Sparkles, Shield, LogOut, Heart, Skull } from 'lucide-react';
import AcolyteContent from '../components/dashboard/AcolyteContent';
import MagusContent from '../components/dashboard/MagusContent';

export default function AcolyteDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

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
      let match = null;
      const results = await base44.entities.Membership.filter({ user_email: user.email });
      if (results.length > 0) {
        match = results[0];
      } else {
        // Fallback: case-insensitive search
        const allMemberships = await base44.entities.Membership.list();
        match = allMemberships.find(
          m => m.user_email?.toLowerCase() === user.email.toLowerCase()
        ) || null;
      }

      // Auto-promote: if user is logged in (email verified via Base44 link)
      // but Membership is still pending_verification, promote to pending
      if (match && match.status === 'pending_verification') {
        await base44.entities.Membership.update(match.id, {
          status: 'pending',
          email_verified: true
        });
        match = { ...match, status: 'pending', email_verified: true };
      }

      return match;
    },
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  if (membershipLoading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Sparkles className="w-12 h-12 text-[#C9A227] animate-pulse" />
      </div>
    );
  }

  if (!membership) {
    navigate('/AcolyteApplication', { replace: true });
    return null;
  }

  if (membership.status !== 'active') {
    navigate('/ApplicationPending', { replace: true });
    return null;
  }

  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-purple-100 text-purple-800">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Acolyte Member
                </Badge>
                {membership.nigredo_status === 'approved' && (
                  <Badge className="bg-[#2D1B4E] text-white">
                    <Skull className="w-3 h-3 mr-1" />
                    Nigredo
                  </Badge>
                )}
                {membership.patron_tier && membership.patron_tier !== 'none' && (
                  <Badge className="bg-[#C9A227] text-white">
                    <Heart className="w-3 h-3 mr-1" />
                    {membership.patron_tier.charAt(0).toUpperCase() + membership.patron_tier.slice(1)} Patron
                  </Badge>
                )}
              </div>
            </div>
            <Button
              onClick={() => base44.auth.logout()}
              variant="outline"
              className="text-white border-white/50 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif mb-2">
            Welcome, {membership.username || user.full_name}
          </h1>
          <p className="text-white/70">
            {membership.location || 'Member of The Adept\'s College of Magicians'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {isAdmin ? (
          <Tabs defaultValue="acolyte" className="space-y-8">
            <TabsList className="bg-white h-auto p-1 gap-1">
              <TabsTrigger 
                value="magus" 
                className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white px-6 py-3 text-base"
              >
                <Shield className="w-5 h-5 mr-2" />
                Magus Administrator
              </TabsTrigger>
              <TabsTrigger 
                value="acolyte" 
                className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white px-6 py-3 text-base"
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