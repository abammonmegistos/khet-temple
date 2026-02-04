import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Shield, 
  Users, 
  GraduationCap,
  Star,
  ChevronRight,
  Building,
  Triangle,
  Sparkles,
  Heart,
  History
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: BookOpen,
      title: "Knowledge",
      desc: "Preserving and transmitting the authentic Western esoteric tradition"
    },
    {
      icon: Shield,
      title: "Integrity",
      desc: "Maintaining the highest ethical standards in all our work"
    },
    {
      icon: Users,
      title: "Community",
      desc: "Building connections between sincere seekers and practitioners"
    },
    {
      icon: Heart,
      title: "Service",
      desc: "Serving the public need for legitimate magical ministry"
    }
  ];

  const timeline = [
    {
      year: "Foundation",
      title: "The Vision Takes Form",
      desc: "The Adept's College of Magicians was established to fill a crucial gap in the occult community—providing institutional support for serious magical education and ministry."
    },
    {
      year: "Growth",
      title: "Expanding Our Reach",
      desc: "Launch of DISCOVRSE content platform, development of clergy licensing program, and establishment of regular online services."
    },
    {
      year: "Present",
      title: "Building Tomorrow",
      desc: "Working toward state accreditation, expanding our network of licensed clergy, developing esoteric curriculum that meets state-level standards, and planning physical temple spaces."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/7a51d078b_stockphoto_fortuna.png')`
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
              <History className="w-4 h-4 mr-2" />
              Our Story
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              About the College
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              A Modern Institution for an Ancient Tradition
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              The Adept's College of Magicians stands as the first educational institution 
              dedicated to the advancement and legitimization of the Western magical tradition.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-6">
                Our Mission
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mb-8" />
              <div className="space-y-6 text-[#4A4A4A]">
                <p className="text-lg leading-relaxed">
                  The Adept's College of Magicians exists to provide public-facing esoteric 
                  and magical education, establish standardized licensing for occult clergy, 
                  and connect the public with trusted practitioners.
                </p>
                <p className="leading-relaxed">
                  We believe that the magical arts deserve the same institutional respect 
                  afforded to other spiritual and academic traditions. Our work bridges 
                  the gap between the mystery schools of old and the needs of modern seekers.
                </p>
                <p className="leading-relaxed">
                  Through rigorous education, ethical standards, and community service, 
                  we are building a future where trained magical clergy can openly serve 
                  their communities.
                </p>
              </div>
            </div>
            <div className="relative">
              <Card className="border-none overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/2b2483aa1_stockphoto_lamp.png')`
                  }}
                />
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/0b4cc271f_stockphoto_magiccircle.png')`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#2D1B4E]/15 to-[#1E3A5F]/15" />
                <CardContent className="relative z-10 p-8">
                  <Sparkles className="w-12 h-12 text-[#C9A227] mb-6" />
                  <h3 className="text-2xl font-serif text-white mb-4">
                    What We Provide
                  </h3>
                  <ul className="space-y-4 bg-[#1a3f8f]/40 rounded-lg p-4">
                    <li className="flex items-start gap-3 text-white/80">
                      <Star className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-1" />
                      <span>Accessible esoteric education for all levels</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/80">
                      <Star className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-1" />
                      <span>Standardized clergy licensing and credentials</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/80">
                      <Star className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-1" />
                      <span>Directory of vetted practitioners</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/80">
                      <Star className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-1" />
                      <span>Regular public services and rituals</span>
                    </li>
                    <li className="flex items-start gap-3 text-white/80">
                      <Star className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-1" />
                      <span>Career pathways in magic, esotericism, and the occult</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-[#2D1B4E] rounded-xl flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-[#C9A227]" />
                    </div>
                    <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">{value.title}</h3>
                    <p className="text-[#4A4A4A] text-sm">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Our Vision
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <Card className="border-2 border-[#C9A227]/20">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#C9A227]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GraduationCap className="w-8 h-8 text-[#C9A227]" />
                  </div>
                  <h3 className="font-serif text-[#2D1B4E] mb-2">Accredited Seminary</h3>
                  <p className="text-sm text-[#4A4A4A]">
                    State-recognized theological education in esoteric studies
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#C9A227]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-[#C9A227]" />
                  </div>
                  <h3 className="font-serif text-[#2D1B4E] mb-2">Trained Clergy Network</h3>
                  <p className="text-sm text-[#4A4A4A]">
                    Licensed practitioners serving communities worldwide
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#C9A227]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building className="w-8 h-8 text-[#C9A227]" />
                  </div>
                  <h3 className="font-serif text-[#2D1B4E] mb-2">Public Temples</h3>
                  <p className="text-sm text-[#4A4A4A]">
                    Institutional magical temples offering regular services
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">
              Our Journey
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#C9A227] to-[#2D1B4E] mx-auto" />
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#C9A227] to-[#2D1B4E]" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#C9A227] rounded-full -translate-x-1/2 border-4 border-white shadow" />
                  
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <Badge className="bg-[#2D1B4E] text-white mb-3">{item.year}</Badge>
                    <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">{item.title}</h3>
                    <p className="text-[#4A4A4A]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#252525]">
        <div className="max-w-4xl mx-auto text-center">
          <Triangle className="w-12 h-12 text-[#C9A227] mx-auto mb-6 fill-[#C9A227]" />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Join Our Mission
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Whether as a student, practitioner, or supporter, there's a place for you 
            in our community. Together, we're building something extraordinary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold px-8"
            >
              <Link to={createPageUrl('Service')}>
                Attend a Service
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8"
            >
              <Link to={createPageUrl('Patrons')}>
                Support Our Work
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}