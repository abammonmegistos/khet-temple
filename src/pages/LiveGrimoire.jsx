import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Sparkles, 
  Moon, 
  Star,
  Play,
  ExternalLink,
  Smartphone,
  Monitor,
  Cloud,
  Lock,
  Zap,
  Calendar,
  Layers,
  PenTool
} from 'lucide-react';

export default function LiveGrimoire() {
  const features = [
    {
      icon: PenTool,
      title: "Digital Grimoire",
      desc: "Record your spells, rituals, and magical experiments in a beautifully organized digital journal"
    },
    {
      icon: Moon,
      title: "Moon & Planetary Tracking",
      desc: "Built-in lunar phases and planetary hours to time your workings perfectly"
    },
    {
      icon: Calendar,
      title: "Ritual Calendar",
      desc: "Schedule and track your magical practice with sabbat and esbat reminders"
    },
    {
      icon: Layers,
      title: "Spell Library",
      desc: "Organize your collection of spells, correspondences, and magical knowledge"
    },
    {
      icon: Cloud,
      title: "Cloud Sync",
      desc: "Access your grimoire from any device, anywhere, anytime"
    },
    {
      icon: Lock,
      title: "Private & Secure",
      desc: "Your magical work stays private with encrypted storage"
    }
  ];

  const faqs = [
    {
      question: "What is LiveGrimoire?",
      answer: "LiveGrimoire is a digital magical journal and practice companion designed specifically for modern practitioners. It combines the traditional grimoire concept with the convenience of digital tools, allowing you to record, organize, and access your magical work from anywhere."
    },
    {
      question: "Is LiveGrimoire free to use?",
      answer: "LiveGrimoire offers a free tier with core features including basic journaling, spell recording, and moon phase tracking. Premium tiers unlock advanced features like unlimited storage, custom templates, and community features."
    },
    {
      question: "How does it integrate with the College's teachings?",
      answer: "LiveGrimoire is designed to complement our DISCOVRSE tutorials and service materials. Many of our educational resources include ready-to-import templates and ritual formats that work seamlessly with the app."
    },
    {
      question: "Is my data private?",
      answer: "Absolutely. Your magical practice is deeply personal, and we take privacy seriously. All data is encrypted, and we never share or sell user information. You have full control over what you store and who can see it."
    },
    {
      question: "Can I use it on my phone and computer?",
      answer: "Yes! LiveGrimoire works across all devices. Access your grimoire from your desktop at home, your tablet during ritual, or your phone when inspiration strikes. Everything syncs automatically."
    }
  ];

  const tutorials = [
    {
      title: "Getting Started with LiveGrimoire",
      duration: "12:34",
      thumbnail: "https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=400&h=225&fit=crop"
    },
    {
      title: "Recording Your First Spell",
      duration: "8:22",
      thumbnail: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=225&fit=crop"
    },
    {
      title: "Using Moon Phase Tracking",
      duration: "15:45",
      thumbnail: "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?w=400&h=225&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/0b4cc271f_stockphoto_magiccircle.png')`
          }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-[#0047AB]/40 backdrop-blur-sm px-8 py-12 rounded-lg">
              <Badge className="bg-[#C9A227]/20 text-[#C9A227] border-[#C9A227]/30 mb-6 px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                Digital Magic Tools
              </Badge>
              
              <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                LiveGrimoire
              </h1>
              <p className="text-xl text-[#C9A227] font-serif mb-6">
                Your Digital Magical Companion
              </p>
              <p className="text-lg text-white/70 mb-10">
                A modern tool for the ancient art. Record your magical journey, 
                track celestial alignments, and organize your practice with our 
                purpose-built grimoire webapp.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-8 py-6 text-lg"
                  onClick={() => window.open('https://livegrimoire.com', '_blank')}
                >
                  <BookOpen className="mr-2 w-5 h-5" />
                  Start Your Grimoire
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <div className="relative">
                {/* Mock App Interface */}
                <div className="bg-white rounded-2xl shadow-2xl p-4 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#FAF8F5] to-white rounded-lg overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-[#2D1B4E] rounded-lg flex items-center justify-center">
                          <BookOpen className="w-5 h-5 text-[#C9A227]" />
                        </div>
                        <div>
                          <p className="font-serif text-[#2D1B4E]">My Grimoire</p>
                          <p className="text-xs text-[#4A4A4A]">12 entries</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="bg-white p-3 rounded-lg shadow-sm border border-[#C9A227]/20">
                          <p className="text-sm font-medium text-[#2D1B4E]">Full Moon Ritual</p>
                          <p className="text-xs text-[#4A4A4A]">Feb 12, 2026 • Protection</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm border border-[#2D1B4E]/10">
                          <p className="text-sm font-medium text-[#2D1B4E]">Prosperity Spell</p>
                          <p className="text-xs text-[#4A4A4A]">Feb 8, 2026 • Abundance</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm border border-[#2D1B4E]/10">
                          <p className="text-sm font-medium text-[#2D1B4E]">Meditation Notes</p>
                          <p className="text-xs text-[#4A4A4A]">Feb 5, 2026 • Practice</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-[#C9A227] rounded-full p-3 shadow-lg">
                  <Moon className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-[#1E3A5F] rounded-full p-3 shadow-lg">
                  <Star className="w-6 h-6 text-[#C9A227]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Everything You Need for Your Practice
            </h2>
            <p className="text-[#4A4A4A] text-lg max-w-2xl mx-auto">
              LiveGrimoire combines traditional grimoire keeping with modern convenience
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-[#2D1B4E] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#C9A227] transition-colors">
                      <feature.icon className="w-7 h-7 text-[#C9A227] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif text-[#2D1B4E] mb-3">{feature.title}</h3>
                    <p className="text-[#4A4A4A]">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Support */}
      <section className="py-16 px-6 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-[#2D1B4E] mb-8">
            Use It Anywhere
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3">
                <Monitor className="w-8 h-8 text-[#2D1B4E]" />
              </div>
              <span className="text-[#4A4A4A]">Desktop</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3">
                <Smartphone className="w-8 h-8 text-[#2D1B4E]" />
              </div>
              <span className="text-[#4A4A4A]">Mobile</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center mb-3">
                <Cloud className="w-8 h-8 text-[#2D1B4E]" />
              </div>
              <span className="text-[#4A4A4A]">Cloud Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tutorials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Learn How to Use LiveGrimoire
            </h2>
            <p className="text-[#4A4A4A]">
              Video tutorials to help you get the most out of your digital grimoire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tutorials.map((tutorial, index) => (
              <motion.div
                key={tutorial.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 shadow-lg">
                  <img 
                    src={tutorial.thumbnail}
                    alt={tutorial.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#2D1B4E]/40 group-hover:bg-[#2D1B4E]/50 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 bg-[#C9A227] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-sm px-2 py-1 rounded">
                    {tutorial.duration}
                  </div>
                </div>
                <h3 className="font-medium text-[#2D1B4E] group-hover:text-[#C9A227] transition-colors">
                  {tutorial.title}
                </h3>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button 
              variant="outline"
              className="border-[#2D1B4E] text-[#2D1B4E] hover:bg-[#2D1B4E] hover:text-white"
            >
              View All Tutorials
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-xl shadow-sm border-none px-6"
              >
                <AccordionTrigger className="text-left font-medium text-[#2D1B4E] hover:text-[#C9A227] hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#4A4A4A] pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-4xl mx-auto text-center">
          <Zap className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Start Your Digital Grimoire Today
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of practitioners who have transformed their magical practice 
            with LiveGrimoire. Free to start, powerful enough for the adept.
          </p>
          <Button 
            size="lg"
            className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-10 py-6 text-lg"
            onClick={() => window.open('https://livegrimoire.com', '_blank')}
          >
            Try LiveGrimoire Free
            <ExternalLink className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}