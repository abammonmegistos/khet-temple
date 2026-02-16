import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { 
  Youtube, 
  Podcast, 
  Instagram,
  ExternalLink,
  Heart,
  Users,
  Globe,
  Radio
} from 'lucide-react';

export default function Discovrse() {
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
            <div className="bg-[#1a3f8f]/50 backdrop-blur-sm px-12 py-16 rounded-lg">
            <Badge className="bg-[#d4a044]/20 text-[#d4a044] border-[#d4a044]/30 mb-6 px-4 py-2">
              <Radio className="w-4 h-4 mr-2" />
              Production & Media Department
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              DISCOVRSE
            </h1>
            <p className="text-xl text-[#d4a044] font-serif mb-6">
              The Voice of Modern Esotericism
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              The Production & Media Department of The Adept's College of Magicians
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About DISCOVRSE */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-6">
              About DISCOVRSE
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto mb-8" />
          </div>

          <div className="prose prose-lg max-w-none text-center text-[#4A4A4A] mb-12">
            <p className="text-lg leading-relaxed mb-6">
              <strong className="text-[#2D1B4E]">DISCOVRSE</strong> is the College's official content creation and media outreach arm, 
              operating as our Production & Media Department. Our mission is to make the esoteric tradition accessible 
              to the modern world through engaging digital media across multiple platforms.
            </p>
            <p className="text-lg leading-relaxed">
              From longform occult podcasts and spell videos to magical tutorials and educational series, 
              we create diverse content on YouTube, Spotify, Instagram, and beyond—meeting seekers wherever they are 
              and building community beyond physical spaces.
            </p>
          </div>

          <Card className="border-2 border-[#C9A227]/20 bg-[#C9A227]/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif text-[#2D1B4E] mb-4 text-center">
                Why We Create Content
              </h3>
              <ul className="space-y-4 text-[#4A4A4A]">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#C9A227] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Users className="w-3 h-3 text-white" />
                  </div>
                  <span><strong className="text-[#2D1B4E]">Democratizing esoteric knowledge</strong> – Making authentic magical education available to everyone, regardless of location or background</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#C9A227] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Globe className="w-3 h-3 text-white" />
                  </div>
                  <span><strong className="text-[#2D1B4E]">Meeting people where they are</strong> – Reaching seekers through the platforms they already use—social media, podcasts, and video content</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#C9A227] rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Radio className="w-3 h-3 text-white" />
                  </div>
                  <span><strong className="text-[#2D1B4E]">Preserving the tradition</strong> – Recording and propagating the magical tradition for future generations in accessible, modern formats</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Connect With DISCOVRSE */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Connect With DISCOVRSE
            </h2>
            <p className="text-[#4A4A4A] text-lg">
              Find us on your favorite platforms
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => window.open('https://discovrse.com', '_blank')}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#2D1B4E] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A227] transition-colors">
                    <Globe className="w-8 h-8 text-[#C9A227] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-[#2D1B4E] mb-2 group-hover:text-[#C9A227] transition-colors">
                    Website
                  </h3>
                  <p className="text-sm text-[#4A4A4A]">Visit DISCOVRSE.com</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => window.open('https://www.youtube.com/@discovrse?sub_confirmation=1', '_blank')}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Youtube className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#2D1B4E] mb-2 group-hover:text-red-600 transition-colors">
                    YouTube
                  </h3>
                  <p className="text-sm text-[#4A4A4A]">Videos & Tutorials</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => window.open('https://open.spotify.com/show/3ufEJvPwJ4vBF0UHiFjU10', '_blank')}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Podcast className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#2D1B4E] mb-2 group-hover:text-green-600 transition-colors">
                    Spotify
                  </h3>
                  <p className="text-sm text-[#4A4A4A]">Podcast Episodes</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => window.open('https://www.instagram.com/discovrse.occult/', '_blank')}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#2D1B4E] mb-2 group-hover:text-purple-600 transition-colors">
                    Instagram
                  </h3>
                  <p className="text-sm text-[#4A4A4A]">Daily Content</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                onClick={() => window.open('https://facebook.com/discovrse', '_blank')}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#1877F2] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </div>
                  <h3 className="font-semibold text-[#2D1B4E] mb-2 group-hover:text-[#1877F2] transition-colors">
                    Facebook
                  </h3>
                  <p className="text-sm text-[#4A4A4A]">Community</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              className="bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white font-semibold px-12"
              onClick={() => window.open('https://discovrse.com', '_blank')}
            >
              Visit DISCOVRSE.com
              <ExternalLink className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Support DISCOVRSE */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Heart className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Support DISCOVRSE
            </h2>
            <p className="text-[#4A4A4A] text-lg">
              Help us continue creating quality esoteric content
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-14 h-14 bg-[#C9A227]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-[#C9A227]" />
                </div>
                <h3 className="text-xl font-serif text-[#2D1B4E] mb-3">One-Time Donation</h3>
                <p className="text-[#4A4A4A] text-sm mb-6">
                  Make a direct contribution to support our mission
                </p>
                <Button 
                  asChild
                  className="w-full bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold"
                >
                  <Link to={createPageUrl('Patrons')}>
                    Donate Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Youtube className="w-7 h-7 text-red-600" />
                </div>
                <h3 className="text-xl font-serif text-[#2D1B4E] mb-3">YouTube Membership</h3>
                <p className="text-[#4A4A4A] text-sm mb-6">
                  Join as a channel member for exclusive perks
                </p>
                <Button 
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold"
                  onClick={() => window.open('https://www.youtube.com/@discovrse/join', '_blank')}
                >
                  Join on YouTube
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-serif text-[#2D1B4E] mb-3">Patreon</h3>
                <p className="text-[#4A4A4A] text-sm mb-6">
                  Become a patron for monthly support & rewards
                </p>
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
                  onClick={() => window.open('https://patreon.com', '_blank')}
                >
                  Support on Patreon
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-4xl mx-auto text-center">
          <Radio className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Join the DISCOVRSE Community
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Subscribe, follow, and engage with us across platforms as we explore the mysteries 
            of the esoteric tradition together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8"
              onClick={() => window.open('https://www.youtube.com/@discovrse?sub_confirmation=1', '_blank')}
            >
              <Youtube className="mr-2 w-5 h-5" />
              Subscribe on YouTube
            </Button>
            <Button 
              size="lg"
              className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-8"
              onClick={() => window.open('https://discovrse.com', '_blank')}
            >
              Visit Website
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}