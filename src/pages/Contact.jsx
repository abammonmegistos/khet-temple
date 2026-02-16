import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { motion } from 'framer-motion';
import { 
  Mail, 
  MessageSquare,
  Send,
  MapPin,
  Youtube,
  Instagram,
  ChevronRight,
  BookOpen,
  Shield,
  Users,
  Heart
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactReasons = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'clergy', label: 'Clergy Licensing' },
    { value: 'media', label: 'Media & Press' },
    { value: 'partnership', label: 'Partnership Opportunity' },
    { value: 'membership', label: 'Membership Question' },
    { value: 'other', label: 'Other' }
  ];

  const quickLinks = [
    {
      icon: BookOpen,
      title: "Educational Resources",
      desc: "Explore our courses and content",
      link: 'Discovrse'
    },
    {
      icon: Shield,
      title: "Clergy Licensing",
      desc: "Learn about becoming licensed",
      link: 'Clergy'
    },
    {
      icon: Users,
      title: "Join Our Community",
      desc: "Attend services and connect",
      link: 'Service'
    },
    {
      icon: Heart,
      title: "Support Our Mission",
      desc: "Make a contribution",
      link: 'Patrons'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/588253f72_stockphoto_palmistry.png')`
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
              <MessageSquare className="w-4 h-4 mr-2" />
              Get in Touch
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Have questions about our programs, services, or mission? 
              We'd love to hear from you.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <Card className="border-none shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-serif text-[#2D1B4E] mb-6">
                    Send Us a Message
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input
                          id="name"
                          placeholder="Full name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) => setFormData({...formData, subject: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="What is this regarding?" />
                        </SelectTrigger>
                        <SelectContent>
                          {contactReasons.map((reason) => (
                            <SelectItem key={reason.value} value={reason.value}>
                              {reason.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message</Label>
                      <Textarea
                        id="message"
                        placeholder="How can we help you?"
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                      />
                    </div>

                    <Button 
                      type="submit"
                      size="lg"
                      className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>Sending...</>
                      ) : (
                        <>
                          <Send className="mr-2 w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none shadow-lg bg-gradient-to-br from-[#2D1B4E] to-[#1E3A5F]">
                <CardContent className="p-8">
                  <h3 className="text-xl font-serif text-white mb-6">
                    Contact Information
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#C9A227]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-[#C9A227]" />
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Email</p>
                        <a href="mailto:contact@collegeofmagicians.org" className="text-white hover:text-[#C9A227] transition-colors">
                          contact@collegeofmagicians.org
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#C9A227]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-[#C9A227]" />
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Location</p>
                        <p className="text-white">
                          Online & Worldwide
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-white/60 text-sm mb-4">Follow Us</p>
                    <div className="flex gap-3">
                      <a 
                        href="https://www.youtube.com/@discovrse" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C9A227] transition-colors"
                      >
                        <Youtube className="w-5 h-5 text-white" />
                      </a>
                      <a 
                        href="https://www.instagram.com/discovrse.occult" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C9A227] transition-colors"
                      >
                        <Instagram className="w-5 h-5 text-white" />
                      </a>
                      <a 
                        href="https://facebook.com/discovrse" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#C9A227] transition-colors"
                      >
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardContent className="p-6">
                  <p className="text-[#4A4A4A] text-sm leading-relaxed">
                    <strong className="text-[#2D1B4E]">Response Time:</strong> We typically 
                    respond to inquiries within 2-3 business days. For urgent matters 
                    related to clergy services, please indicate this in your message.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif text-[#2D1B4E] mb-4">
              Looking for Something Specific?
            </h2>
            <p className="text-[#4A4A4A]">
              These quick links might help you find what you need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={createPageUrl(item.link)}>
                  <Card className="h-full border-none shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 bg-[#2D1B4E] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A227] transition-colors">
                        <item.icon className="w-7 h-7 text-[#C9A227] group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="font-medium text-[#2D1B4E] mb-1 group-hover:text-[#C9A227] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A4A4A]">{item.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 px-6 bg-[#FAF8F5]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif text-[#2D1B4E] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#4A4A4A] mb-6">
            Many common questions are answered in our various resource pages. 
            Check out our About page for mission information, or the Clergy page 
            for licensing details.
          </p>
          <Button 
            asChild
            variant="outline"
            className="border-[#2D1B4E] text-[#2D1B4E] hover:bg-[#2D1B4E] hover:text-white"
          >
            <Link to={createPageUrl('About')}>
              Learn About the College
              <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}