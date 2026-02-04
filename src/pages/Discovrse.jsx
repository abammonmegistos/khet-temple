import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { 
  Play, 
  Youtube, 
  Podcast, 
  Sparkles, 
  BookOpen, 
  Video,
  ExternalLink,
  Bell,
  Heart
} from 'lucide-react';

export default function Discovrse() {
  const contentCategories = [
    {
      icon: Podcast,
      title: "The DISCOVRSE Podcast",
      desc: "Deep, longform discussions exploring the mysteries of the occult tradition with expert practitioners and scholars.",
      color: "bg-purple-500"
    },
    {
      icon: Sparkles,
      title: "Spell & Ritual Videos",
      desc: "Practical demonstrations and guides for magical workings, from simple spells to elaborate ceremonial rituals.",
      color: "bg-blue-500"
    },
    {
      icon: BookOpen,
      title: "Magical Courses & Tutorials",
      desc: "Structured educational content covering everything from foundational principles to advanced magical techniques.",
      color: "bg-amber-500"
    },
    {
      icon: Video,
      title: "Educational Series",
      desc: "Themed series exploring specific traditions, historical periods, and magical systems in depth.",
      color: "bg-emerald-500"
    }
  ];

  const featuredVideos = [
    {
      title: "Introduction to Ceremonial Magick",
      duration: "1:24:35",
      views: "15K views",
      thumbnail: "https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=400&h=225&fit=crop"
    },
    {
      title: "The Art of Divination: Tarot Fundamentals",
      duration: "58:22",
      views: "22K views",
      thumbnail: "https://images.unsplash.com/photo-1534685785745-60a2cea0ec34?w=400&h=225&fit=crop"
    },
    {
      title: "Understanding Planetary Magic",
      duration: "1:12:45",
      views: "18K views",
      thumbnail: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=225&fit=crop"
    },
    {
      title: "The Western Esoteric Tradition Explained",
      duration: "2:05:18",
      views: "31K views",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=225&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/d3452cd1c_stockphoto_candle.png')`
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
              <Youtube className="w-4 h-4 mr-2" />
              Digital Outreach & Education
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              DISCOVRSE
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              Occult Education for the Modern Age
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto mb-10">
              The College's content creation platform bringing accessible esoteric knowledge 
              to seekers worldwide through longform podcasts, spell videos, and comprehensive magical courses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-6 text-lg"
                onClick={() => window.open('https://youtube.com', '_blank')}
              >
                <Youtube className="mr-2 w-5 h-5" />
                Subscribe on YouTube
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227]/10 px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('Patrons')}>
                  <Heart className="mr-2 w-5 h-5" />
                  Support Our Content
                </Link>
              </Button>
            </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Video */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Watch the Latest Episode
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-video bg-[#2D1B4E] rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=675&fit=crop"
              alt="Latest Episode"
              className="w-full h-full object-cover opacity-70 group-hover:opacity-80 transition-opacity"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-[#C9A227] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Play className="w-10 h-10 text-white ml-2" fill="white" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
              <Badge className="bg-red-600 text-white mb-3">Latest Episode</Badge>
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-2">
                Mysteries of the Hermetic Tradition
              </h3>
              <p className="text-white/70">Episode 47 • 1hr 45min</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              What We Create
            </h2>
            <p className="text-[#4A4A4A] text-lg max-w-2xl mx-auto">
              Diverse content formats designed to meet you wherever you are on your magical journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {contentCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 ${category.color} rounded-xl flex items-center justify-center mb-6`}>
                      <category.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-serif text-[#2D1B4E] mb-3">{category.title}</h3>
                    <p className="text-[#4A4A4A] leading-relaxed">{category.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Videos Grid */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-2">
                Featured Content
              </h2>
              <p className="text-[#4A4A4A]">Popular videos from our library</p>
            </div>
            <Button 
              variant="outline"
              className="border-[#2D1B4E] text-[#2D1B4E] hover:bg-[#2D1B4E] hover:text-white hidden md:flex"
              onClick={() => window.open('https://youtube.com', '_blank')}
            >
              View All
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVideos.map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 shadow-md">
                  <img 
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 bg-[#C9A227] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-5 h-5 text-white ml-1" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="font-medium text-[#2D1B4E] group-hover:text-[#C9A227] transition-colors line-clamp-2 mb-1">
                  {video.title}
                </h3>
                <p className="text-sm text-[#4A4A4A]">{video.views}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button 
              variant="outline"
              className="border-[#2D1B4E] text-[#2D1B4E]"
              onClick={() => window.open('https://youtube.com', '_blank')}
            >
              View All Videos
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-4xl mx-auto text-center">
          <Bell className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Never Miss an Episode
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Subscribe to DISCOVRSE and join thousands of seekers exploring the mysteries 
            of the magical tradition together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8"
              onClick={() => window.open('https://youtube.com', '_blank')}
            >
              <Youtube className="mr-2 w-5 h-5" />
              Subscribe Now
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8"
              onClick={() => window.open('https://discovrse.com', '_blank')}
            >
              Visit DISCOVRSE Website
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}