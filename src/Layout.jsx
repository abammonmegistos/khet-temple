import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from './utils';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Menu, 
  X, 
  ChevronDown,
  BookOpen,
  Users,
  Shield,
  Sparkles,
  ShoppingBag,
  Heart,
  Mail,
  Home,
  Info,
  Youtube,
  Instagram
} from 'lucide-react';

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: 'Home', icon: Home },
    { name: 'About', href: 'About', icon: Info },
    { name: 'DISCOVRSE', href: 'Discovrse', icon: Youtube },
    { name: 'Service', href: 'Service', icon: Users },
    { name: 'Clergy', href: 'Clergy', icon: Shield },
    { name: 'LiveGrimoire', href: 'LiveGrimoire', icon: Sparkles },
    { name: 'Bazaar', href: 'Bazaar', icon: ShoppingBag },
    { name: 'Support Us', href: 'Patrons', icon: Heart },
    { name: 'Contact', href: 'Contact', icon: Mail },
  ];

  const isActive = (pageName) => currentPageName === pageName;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-3">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
                alt="College Seal"
                className="w-10 h-10 md:w-12 md:h-12"
              />
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/55fe296db_letterhead_logo.png"
                alt="The Adept's College of Magicians"
                className="hidden sm:block h-8 md:h-10 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.slice(0, 7).map((item) => (
                <Link
                  key={item.name}
                  to={createPageUrl(item.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'text-yellow-600 bg-yellow-50'
                      : 'text-[#4A4A4A] hover:text-[#0047AB] hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to={createPageUrl('Contact')}
                className="text-sm font-medium text-[#4A4A4A] hover:text-[#0047AB] transition-colors"
              >
                Contact
              </Link>
              <Button 
                asChild
                className="bg-yellow-400 hover:bg-yellow-500 text-[#0047AB] font-semibold"
              >
                <Link to={createPageUrl('Patrons')}>
                  <Heart className="w-4 h-4 mr-2" />
                  Donate
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6 text-[#0047AB]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#0047AB] to-[#0056D6] rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div>
                        <p className="font-serif text-[#0047AB] leading-tight">The Adept's College</p>
                        <p className="text-xs text-yellow-500">of Magicians</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto py-4">
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        to={createPageUrl(item.href)}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                          isActive(item.href)
                            ? 'text-yellow-600 bg-yellow-50'
                            : 'text-[#4A4A4A] hover:text-[#0047AB] hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                      </Link>
                    ))}
                  </div>

                  <div className="p-6 border-t">
                    <Button 
                      asChild
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-[#0047AB] font-semibold"
                    >
                      <Link to={createPageUrl('Patrons')} onClick={() => setMobileMenuOpen(false)}>
                        <Heart className="w-4 h-4 mr-2" />
                        Support Our Mission
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0047AB] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="font-serif text-white leading-tight">The Adept's College</p>
                  <p className="text-xs text-yellow-400">of Magicians</p>
                </div>
              </div>
              <p className="text-white/60 text-sm mb-4">
                A modern institution for an ancient tradition.
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-yellow-400 hover:text-[#0047AB] transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-yellow-400 hover:text-[#0047AB] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Explore</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('About')} className="text-white/60 hover:text-white transition-colors text-sm">About Us</Link></li>
                <li><Link to={createPageUrl('Discovrse')} className="text-white/60 hover:text-white transition-colors text-sm">DISCOVRSE</Link></li>
                <li><Link to={createPageUrl('Service')} className="text-white/60 hover:text-white transition-colors text-sm">Services</Link></li>
                <li><Link to={createPageUrl('Clergy')} className="text-white/60 hover:text-white transition-colors text-sm">Our Clergy</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Resources</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('LiveGrimoire')} className="text-white/60 hover:text-white transition-colors text-sm">LiveGrimoire</Link></li>
                <li><Link to={createPageUrl('Bazaar')} className="text-white/60 hover:text-white transition-colors text-sm">Magical Bazaar</Link></li>
                <li><Link to={createPageUrl('Patrons')} className="text-white/60 hover:text-white transition-colors text-sm">Support Us</Link></li>
                <li><Link to={createPageUrl('Contact')} className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Stay Connected</h4>
              <p className="text-white/60 text-sm mb-4">
                Subscribe to our newsletter for updates on services, content, and community events.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400"
                />
                <Button className="bg-yellow-400 hover:bg-yellow-500 text-[#0047AB] px-4">
                  Join
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © 2025 The Adept's College of Magicians - Religious Non-Profit Organization
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}