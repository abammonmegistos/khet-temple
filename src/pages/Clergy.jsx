import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from 'framer-motion';
import { 
  ExternalLink, 
  Mail, 
  Shield, 
  GraduationCap,
  BookOpen,
  Users,
  Award,
  ChevronRight,
  Star,
  Sparkles,
  Heart,
  Scroll
} from 'lucide-react';

export default function Clergy() {
  const clergyMembers = [
    {
      name: "Abammon the Great",
      title: "Talismanic Magician – Conjurer – Hypnotherapist – Initiator",
      credentials: ["Licensed Occult Clergy", "Talismanic Magician", "Hypnotherapist"],
      bio: "Abammon is a wizard, hypnotist, and mystic with an affinity for middle eastern and ancient magico-religion. Before transitioning into full-time wizardry, he held two successful careers in production and creative industries which informs an approach to magic marked by religiosity towards the creative act and experimentation. Known for his life affirming and positive approach to magic and the occult with an emphasis on personal transformation.",
      services: ["Middle Eastern Magic", "Ancient Magico-Religion", "Talismanic Arts", "Hypnosis"],
      email: "abammon@discovrse.com",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/f77ae4c98_19b5b3b89_abammon_whiteavatar.png"
    },
    {
      name: "Dr. Anna Stone",
      title: "Scientist – Educator – Intuitive Witchcraft – Occult Researcher – Medium",
      credentials: ["College Professor", "Research Scientist", "Witch & Medium"],
      bio: "Dr. Anna Stone is a college professor, former research scientist, witch, and medium with an affinity for parapsychology and occult research. Her life spent straddling the line between the scientific and the mystic, the academic and the esoteric has driven her to exploring the realms of consciousness, psychology, and psychic phenomenon in a quest to reconcile her scientific mind with her otherworldly experience. She is known amongst her clients for her uncanny tarot and channeling abilities, as well as adepthood at practical magic.",
      services: ["Parapsychology", "Occult Research", "Tarot & Channeling", "Practical Magic"],
      email: "stoneesoteric@gmail.com",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/0af283f88_2f3b6864c_drstone.png"
    }
  ];

  const licensingBenefits = [
    {
      icon: Shield,
      title: "Institutional Legitimacy",
      desc: "Affiliation with a recognized religious non-profit organization"
    },
    {
      icon: Award,
      title: "Official Credentials",
      desc: "Licensed clergy status with verifiable certification"
    },
    {
      icon: Users,
      title: "Professional Network",
      desc: "Connection to a community of vetted practitioners"
    },
    {
      icon: BookOpen,
      title: "Continuing Education",
      desc: "Access to advanced training and resources"
    }
  ];

  const careerPaths = [
    "Ministry & Spiritual Leadership",
    "Academic Theology & Research",
    "Spiritual Counseling",
    "Alternative Healing Practices",
    "Magical Crafting & Tool Creation",
    "Content Creation & Authorship"
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/766ee35d6_stockphoto_tarot.png')`
          }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <div className="bg-[#183ad6]/40 backdrop-blur-sm px-12 py-16 rounded-lg">
            <Badge className="bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]/30 mb-6 px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Licensed Practitioners
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              Our Clergy & Practitioners
            </h1>
            <p className="text-xl text-[#f59e0b] font-serif mb-6">
              Connecting You with Trusted Occultists, Magicians, and Psychics
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Every clergy member affiliated with the College has undergone rigorous training 
              and meets our high standards for ethical practice and expertise.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clergy Profiles */}
      <section className="py-20 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-[#183ad6] mb-4">
              Current Clergy
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#f59e0b] to-[#183ad6] mx-auto" />
          </div>

          <div className="space-y-12">
            {clergyMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="border-none shadow-xl overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-3 gap-0">
                      {/* Image */}
                      <div className="relative aspect-square md:aspect-auto">
                        <img 
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#183ad6]/80 to-transparent md:bg-gradient-to-r" />
                        <div className="absolute bottom-4 left-4 md:hidden">
                          <h3 className="text-2xl font-serif text-white">{member.name}</h3>
                          <p className="text-[#f59e0b]">{member.title}</p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="md:col-span-2 p-8 md:p-10">
                        <div className="hidden md:block mb-4">
                          <h3 className="text-3xl font-serif text-[#183ad6]">{member.name}</h3>
                          <p className="text-xl text-[#f59e0b]">{member.title}</p>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {member.credentials.map((cred) => (
                            <Badge 
                              key={cred}
                              variant="outline"
                              className="border-[#183ad6]/30 text-[#183ad6]"
                            >
                              {cred}
                            </Badge>
                          ))}
                        </div>

                        <p className="text-[#3B3B3B] leading-relaxed mb-6">
                          {member.bio}
                        </p>

                        <div className="mb-8">
                          <h4 className="text-sm font-semibold text-[#183ad6] uppercase tracking-wide mb-3">
                            Specialties
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {member.services.map((service) => (
                              <span 
                                key={service}
                                className="px-3 py-1 bg-[#f59e0b]/10 text-[#183ad6] text-sm rounded-full"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button 
                            className="bg-[#183ad6] hover:bg-[#36348E] text-white"
                            onClick={() => window.location.href = `mailto:${member.email}`}
                          >
                            <Mail className="mr-2 w-4 h-4" />
                            Contact via Email
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="mt-12 text-center">
            <Card className="border-2 border-dashed border-[#f59e0b]/30 bg-[#f59e0b]/5">
              <CardContent className="py-12">
                <Sparkles className="w-12 h-12 text-[#f59e0b] mx-auto mb-4" />
                <h3 className="text-xl font-serif text-[#183ad6] mb-2">
                  More Practitioners Joining Soon
                </h3>
                <p className="text-[#3B3B3B] mb-4">
                  We are actively welcoming qualified practitioners to our directory
                </p>
                <Button 
                  asChild
                  variant="outline"
                  className="border-[#f59e0b] text-[#f59e0b] hover:bg-[#f59e0b] hover:text-white"
                >
                  <Link to={createPageUrl('Contact')}>
                    Inquire About Affiliation
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Clergy Licensing Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-[#183ad6] text-white mb-6">
                <GraduationCap className="w-4 h-4 mr-2" />
                Clergy Program
              </Badge>
              <h2 className="text-3xl md:text-4xl font-serif text-[#183ad6] mb-6">
                Become Licensed Clergy
              </h2>
              <p className="text-[#3B3B3B] leading-relaxed mb-8">
                The Adept's College of Magicians offers a standardized licensing program 
                for qualified practitioners seeking official clergy status. Our program 
                provides the credentials, training, and institutional backing to serve 
                your community with recognized authority.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {licensingBenefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-[#f59e0b]" />
                    </div>
                    <div>
                      <h4 className="font-medium text-[#183ad6]">{benefit.title}</h4>
                      <p className="text-sm text-[#3B3B3B]">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                asChild
                size="lg"
                className="bg-[#f59e0b] hover:bg-[#f59e0b]/90 text-white font-semibold"
              >
                <Link to={createPageUrl('Contact')}>
                  Apply for Licensing
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>

            <Card className="bg-gradient-to-br from-[#183ad6] to-[#36348E] border-none">
              <CardContent className="p-8">
                <Scroll className="w-12 h-12 text-[#f59e0b] mb-6" />
                <h3 className="text-2xl font-serif text-white mb-4">
                  Career Pathways
                </h3>
                <p className="text-white/70 mb-6">
                  Our licensing opens doors to fulfilling careers in:
                </p>
                <ul className="space-y-3">
                  {careerPaths.map((path) => (
                    <li key={path} className="flex items-center gap-3 text-white/90">
                      <Star className="w-4 h-4 text-[#f59e0b] flex-shrink-0" />
                      {path}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 px-6 bg-[#FAF8F5]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif text-[#183ad6] mb-4">
              Licensing Requirements
            </h2>
            <p className="text-[#3B3B3B]">
              What we look for in prospective clergy members
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#183ad6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#f59e0b] font-serif text-xl">1</span>
                </div>
                <h3 className="font-medium text-[#183ad6] mb-2">Experience</h3>
                <p className="text-sm text-[#3B3B3B]">
                  Demonstrated expertise in your area of magical practice
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#183ad6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#f59e0b] font-serif text-xl">2</span>
                </div>
                <h3 className="font-medium text-[#183ad6] mb-2">Education</h3>
                <p className="text-sm text-[#3B3B3B]">
                  Formal or self-directed study in esoteric traditions
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[#183ad6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#f59e0b] font-serif text-xl">3</span>
                </div>
                <h3 className="font-medium text-[#183ad6] mb-2">Ethics</h3>
                <p className="text-sm text-[#3B3B3B]">
                  Commitment to ethical practice and professional conduct
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Button 
              asChild
              variant="outline"
              className="border-[#183ad6] text-[#183ad6] hover:bg-[#183ad6] hover:text-white"
            >
              <Link to={createPageUrl('Contact')}>
                Learn More About Requirements
                <ChevronRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}