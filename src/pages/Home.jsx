import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  Shield, 
  GraduationCap, 
  Sparkles, 
  ChevronRight,
  Star,
  Church,
  Scroll
} from 'lucide-react';

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const pathways = [
    { icon: Church, title: "Ministry", desc: "Serve as licensed occult clergy" },
    { icon: GraduationCap, title: "Theology", desc: "Academic esoteric studies" },
    { icon: Users, title: "Spiritual Counseling", desc: "Guide seekers on their path" },
    { icon: Sparkles, title: "Alternative Healing", desc: "Holistic magical practices" },
    { icon: Scroll, title: "Magical Crafting", desc: "Create sacred tools & talismans" },
    { icon: BookOpen, title: "Content & Authorship", desc: "Share wisdom with the world" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0047AB] via-[#0056D6] to-[#003D99]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-yellow-400/30 rounded-full" />
            <div className="absolute top-1/3 left-1/3 w-64 h-64 border border-yellow-400/20 rounded-full" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 border border-yellow-400/25 rounded-full" />
          </div>
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #FBBF24 1px, transparent 0)`,
              backgroundSize: '48px 48px'
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-8">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 text-sm tracking-wide">A modern institution for an ancient tradition</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
              The First Educational Institution<br />
              <span className="text-yellow-400">for the Magical Tradition</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
              Providing esoteric education, clergy licensing, and connecting the public 
              with trusted occult practitioners since our founding.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-[#0047AB] font-semibold px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('About')}>
                  Explore Our Programs
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('Patrons')}>
                  Support Our Mission
                </Link>
              </Button>
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10 px-8 py-6 text-lg"
              >
                <Link to={createPageUrl('Service')}>
                  Join a Service
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-yellow-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            {...fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-[#0047AB] mb-6">
              Our Sacred Mission
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-[#0047AB] mx-auto mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <Card className="bg-white border-none shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-[#0047AB] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-serif text-[#0047AB] mb-4">Public Education</h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  Providing accessible, public-facing esoteric and magical education that honors 
                  the depth of the Western mystery tradition while making it approachable for modern seekers.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-[#0056D6] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-serif text-[#0047AB] mb-4">Clergy Licensing</h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  Establishing standardized licensing for occult clergy, ensuring practitioners 
                  meet rigorous ethical and educational standards to serve their communities.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-[#0047AB] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-serif text-[#0047AB] mb-4">Trusted Practitioners</h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  Creating a bridge between the public and verified occult practitioners, 
                  psychics, and magicians who have demonstrated their expertise and integrity.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-[#0056D6] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-8 h-8 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-serif text-[#0047AB] mb-4">Career Pathways</h3>
                <p className="text-[#4A4A4A] leading-relaxed">
                  Opening doors to fulfilling careers in ministry, theology, spiritual counseling, 
                  alternative healing, magical crafting, content creation, and authorship.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pathways Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#0047AB] to-[#0056D6]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
              Pathways of the Adept
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Discover the many ways our education empowers practitioners to serve and succeed
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pathways.map((path, index) => (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="bg-white/5 border-yellow-400/20 backdrop-blur hover:bg-white/10 transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-yellow-400/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-400/20 transition-colors">
                      <path.icon className="w-7 h-7 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-serif text-white mb-2">{path.title}</h3>
                    <p className="text-white/60 text-sm">{path.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 px-6 bg-[#FAF8F5]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-[#0047AB] mb-6">
                Our Vision for<br />the Future
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-[#0047AB] mb-8" />
              <div className="space-y-6 text-[#4A4A4A]">
                <p className="text-lg leading-relaxed">
                  We envision a future where the magical tradition holds its rightful place 
                  alongside other respected religious and academic institutions.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <Star className="w-3 h-3 text-[#0047AB]" />
                    </div>
                    <span>State-accredited theological seminary for esoteric studies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <Star className="w-3 h-3 text-[#0047AB]" />
                    </div>
                    <span>Network of trained, licensed clergy serving communities worldwide</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                      <Star className="w-3 h-3 text-[#0047AB]" />
                    </div>
                    <span>Public institutional magical temples offering regular services</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#0047AB] to-[#0056D6] rounded-3xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 border-2 border-yellow-400/30 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <div className="w-24 h-24 border border-yellow-400/50 rounded-full flex items-center justify-center">
                      <Sparkles className="w-12 h-12 text-yellow-400" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-[#0047AB]" />
                    </div>
                  </div>
                  <p className="text-white/80 font-serif text-xl italic">
                    "Illuminating the path<br />for generations to come"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[#0047AB]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
            Begin Your Journey
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            Whether you seek education, community, or a path to serve others, 
            the College welcomes you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-[#0047AB] font-semibold px-8"
            >
              <Link to={createPageUrl('Service')}>
                Join Our Community
              </Link>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8"
            >
              <Link to={createPageUrl('Contact')}>
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}