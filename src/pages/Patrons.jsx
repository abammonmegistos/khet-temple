import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from 'framer-motion';
import { 
  Heart, 
  Star,
  GraduationCap,
  Users,
  Church,
  Building,
  CreditCard,
  Gift,
  Share2,
  Youtube,
  ShoppingBag,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export default function Patrons() {
  const [donationAmount, setDonationAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);

  const presetAmounts = [25, 50, 100, 250];

  const impactAreas = [
    {
      icon: GraduationCap,
      title: "Educational Programs",
      desc: "Free lectures, courses, and educational content accessible to all seekers"
    },
    {
      icon: Users,
      title: "Clergy Training",
      desc: "Developing the next generation of qualified, ethical occult practitioners"
    },
    {
      icon: Church,
      title: "Public Services",
      desc: "Weekly services, rituals, and community gatherings open to everyone"
    },
    {
      icon: Building,
      title: "Seminary Development",
      desc: "Working toward accredited theological education in the esoteric arts"
    }
  ];

  const patronTiers = [
    {
      name: "Initiate",
      amount: 10,
      benefits: [
        "Monthly newsletter",
        "Access to patron-only updates",
        "Name in our Book of Supporters"
      ]
    },
    {
      name: "Adept",
      amount: 25,
      benefits: [
        "All Initiate benefits",
        "Early access to new content",
        "10% Bazaar discount",
        "Exclusive Q&A sessions"
      ],
      popular: true
    },
    {
      name: "Magus",
      amount: 50,
      benefits: [
        "All Adept benefits",
        "Monthly ritual participation",
        "20% Bazaar discount",
        "Direct clergy consultation"
      ]
    }
  ];

  const handleDonation = (platform) => {
    const amount = selectedAmount || donationAmount;
    // In production, this would integrate with the actual payment platform
    console.log(`Donating ${amount} via ${platform}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/2b2483aa1_stockphoto_lamp.png')`
          }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <div className="bg-[#0047AB]/40 backdrop-blur-sm px-12 py-16 rounded-lg">
            <Badge className="bg-[#C9A227]/20 text-[#C9A227] border-[#C9A227]/30 mb-6 px-4 py-2">
              <Heart className="w-4 h-4 mr-2" />
              Support Our Mission
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              Support Our Sacred Mission
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              Help Us Build the Future of Magical Education
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Your generosity fuels our work to bring legitimate esoteric education, 
              trained clergy, and public magical ministry to seekers everywhere.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Your Support Makes Possible
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-[#2D1B4E] rounded-xl flex items-center justify-center mx-auto mb-4">
                      <area.icon className="w-8 h-8 text-[#C9A227]" />
                    </div>
                    <h3 className="text-lg font-serif text-[#2D1B4E] mb-2">{area.title}</h3>
                    <p className="text-sm text-[#4A4A4A]">{area.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="one-time" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12 bg-[#FAF8F5]">
              <TabsTrigger 
                value="one-time" 
                className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white"
              >
                One-Time Donation
              </TabsTrigger>
              <TabsTrigger 
                value="monthly"
                className="data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white"
              >
                Monthly Patronage
              </TabsTrigger>
            </TabsList>

            <TabsContent value="one-time">
              <div className="max-w-xl mx-auto">
                <Card className="border-2 border-[#C9A227]/20">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-serif text-[#2D1B4E] text-center mb-6">
                      Make a One-Time Gift
                    </h3>

                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {presetAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setDonationAmount('');
                          }}
                          className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${
                            selectedAmount === amount
                              ? 'border-[#C9A227] bg-[#C9A227]/10 text-[#2D1B4E]'
                              : 'border-gray-200 hover:border-[#C9A227]/50'
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>

                    <div className="relative mb-8">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]">$</span>
                      <Input
                        type="number"
                        placeholder="Other amount"
                        value={donationAmount}
                        onChange={(e) => {
                          setDonationAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 py-6 text-lg"
                      />
                    </div>

                    <div className="space-y-4">
                      <Button 
                        className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold py-6 text-lg"
                        onClick={() => handleDonation('zeffy')}
                      >
                        <Gift className="mr-2 w-5 h-5" />
                        Donate with Zeffy (0% fees)
                      </Button>
                      <div className="grid grid-cols-2 gap-4">
                        <Button 
                          variant="outline"
                          className="border-[#2D1B4E] text-[#2D1B4E] hover:bg-[#2D1B4E] hover:text-white"
                          onClick={() => handleDonation('stripe')}
                        >
                          <CreditCard className="mr-2 w-4 h-4" />
                          Card
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-[#2D1B4E] text-[#2D1B4E] hover:bg-[#2D1B4E] hover:text-white"
                          onClick={() => handleDonation('paypal')}
                        >
                          PayPal
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="monthly">
              <div className="grid md:grid-cols-3 gap-6">
                {patronTiers.map((tier, index) => (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`h-full relative ${
                      tier.popular 
                        ? 'border-2 border-[#C9A227] shadow-xl' 
                        : 'border shadow-lg'
                    }`}>
                      {tier.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Badge className="bg-[#C9A227] text-white">
                            <Star className="w-3 h-3 mr-1" />
                            Most Popular
                          </Badge>
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="text-center mb-6">
                          <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">{tier.name}</h3>
                          <div className="flex items-baseline justify-center gap-1">
                            <span className="text-4xl font-serif text-[#C9A227]">${tier.amount}</span>
                            <span className="text-[#4A4A4A]">/month</span>
                          </div>
                        </div>
                        <ul className="space-y-3 mb-6">
                          {tier.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2 text-[#4A4A4A]">
                              <CheckCircle className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                        <Button 
                          className={`w-full ${
                            tier.popular
                              ? 'bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E]'
                              : 'bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white'
                          }`}
                        >
                          Become a {tier.name}
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Other Ways to Support */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Other Ways to Support
            </h2>
            <p className="text-[#4A4A4A]">
              Not everyone can give financially, and that's okay. Here's how else you can help.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Youtube className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="font-medium text-[#2D1B4E] mb-2">Subscribe & Share</h3>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Subscribe to DISCOVRSE and share our content with others
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to={createPageUrl('Discovrse')}>
                    Visit Channel
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-[#C9A227]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#C9A227]" />
                </div>
                <h3 className="font-medium text-[#2D1B4E] mb-2">Shop the Bazaar</h3>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Purchases from our shop directly support our mission
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to={createPageUrl('Bazaar')}>
                    Browse Shop
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md hover:shadow-lg transition-shadow text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-[#1E3A5F]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Share2 className="w-7 h-7 text-[#1E3A5F]" />
                </div>
                <h3 className="font-medium text-[#2D1B4E] mb-2">Spread the Word</h3>
                <p className="text-sm text-[#4A4A4A] mb-4">
                  Tell others about our work and mission
                </p>
                <div className="flex justify-center gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <Sparkles className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-2xl font-serif text-[#2D1B4E] mb-4">
            100% Supports Our Mission
          </h2>
          <p className="text-[#4A4A4A] leading-relaxed mb-6">
            The Adept's College of Magicians is a registered religious non-profit organization. 
            All donations go directly toward our educational, ministerial, and community-building 
            work. We are committed to transparency and responsible stewardship of the trust you 
            place in us.
          </p>
          <Badge className="bg-[#2D1B4E] text-white px-4 py-2">
            <CheckCircle className="w-4 h-4 mr-2" />
            501(c)(3) Religious Non-Profit
          </Badge>
        </div>
      </section>

      {/* Thank You CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="w-16 h-16 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Thank You for Your Support
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Every gift, large or small, helps us preserve and advance the magical tradition 
            for future generations. We are deeply grateful for your belief in our work.
          </p>
        </div>
      </section>
    </div>
  );
}