import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Crown, Zap } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function TierUpgradeDialog({ open, onOpenChange, userEmail }) {
  const tiers = [
    {
      name: 'Neophyte',
      price: '$15',
      interval: '/month',
      icon: Sparkles,
      color: 'bg-blue-500',
      priceId: 'price_1QnnEaGCaZMcFmm0zK7dKnGr',
      features: [
        'Discord Server Access',
        'LiveGrimoire Premium Code',
        'Event Calendar Access',
        'Monthly Newsletters',
        'Bazaar Discount: WASPSH144'
      ]
    },
    {
      name: 'Initiate',
      price: '$25',
      interval: '/month',
      icon: Zap,
      color: 'bg-purple-500',
      popular: true,
      priceId: 'price_initiate_monthly',
      features: [
        'All Neophyte Benefits',
        'Private Livestream Access',
        'Exclusive Ritual Content',
        'Bazaar Discount: DEHARAYUZ416 (10%)',
        'Priority Event Registration'
      ]
    },
    {
      name: 'Adeptus',
      price: '$50',
      interval: '/month',
      icon: Crown,
      color: 'bg-amber-500',
      priceId: 'price_adeptus_monthly',
      features: [
        'All Initiate Benefits',
        'Exclusive YouTube Content',
        'Private Session Credits (1 per 3 months)',
        'Book Dr. Stone or Abammon',
        'Bazaar Discount: DEHYDEZ441 (20%)',
        'VIP Event Access'
      ]
    }
  ];

  const handleSubscribe = async (tier) => {
    try {
      // Check if user is logged in first
      const isAuthenticated = await base44.auth.isAuthenticated();
      if (!isAuthenticated) {
        base44.auth.redirectToLogin(window.location.pathname);
        return;
      }

      const response = await base44.functions.invoke('createCheckoutSession', {
        priceId: tier.priceId,
        tier: tier.name.toLowerCase()
      });
      
      if (response.data?.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Subscription error:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Upgrade Your Membership</DialogTitle>
          <DialogDescription>
            Choose a paid tier to unlock premium benefits and support our mission
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <Card key={tier.name} className={tier.popular ? 'border-[#C9A227] shadow-lg' : ''}>
                {tier.popular && (
                  <div className="bg-[#C9A227] text-[#2D1B4E] text-center py-1 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <div className={`w-12 h-12 ${tier.color} rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-[#2D1B4E]">{tier.price}</span>
                    <span className="text-[#4A4A4A]">{tier.interval}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={tier.popular ? 'default' : 'outline'}
                    onClick={() => handleSubscribe(tier)}
                  >
                    Subscribe
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}