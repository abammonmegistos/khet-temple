import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from './utils';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  Instagram,
  User,
  LogOut,
  Settings
} from 'lucide-react';

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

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
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/55fe296db_letterhead_logo.png"
                alt="The Adept's College of Magicians"
                className="h-8 md:h-10 w-auto"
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
                      ? 'text-[#d4a044] bg-[#d4a044]/10'
                      : 'text-[#2d2d2d] hover:text-[#1a3f8f] hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to={createPageUrl('AcolyteDashboard')}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive('AcolyteDashboard')
                    ? 'text-[#d4a044] bg-[#d4a044]/10'
                    : 'text-[#2d2d2d] hover:text-[#1a3f8f] hover:bg-gray-50'
                }`}
              >
                Dashboard
              </Link>
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {!loading && (
                user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="gap-2">
                        <User className="w-4 h-4" />
                        {user.full_name || user.email}
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem asChild>
                        <Link to={createPageUrl('AcolyteDashboard')} className="cursor-pointer">
                          <Shield className="w-4 h-4 mr-2" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={async () => {
                        await base44.auth.logout();
                        window.location.reload();
                      }} className="cursor-pointer text-red-600">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button 
                    variant="outline"
                    onClick={() => base44.auth.redirectToLogin(createPageUrl('AcolyteDashboard'))}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                )
              )}
              <Button 
                asChild
                className="bg-[#d4a044] hover:bg-[#c2903a] text-white font-semibold"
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
                    <Menu className="w-6 h-6 text-[#1a3f8f]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b">
                    <div className="flex items-center gap-3">
                      <img 
                        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
                        alt="College Seal"
                        className="w-10 h-10"
                      />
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
                            ? 'text-[#d4a044] bg-[#d4a044]/10'
                            : 'text-[#2d2d2d] hover:text-[#1a3f8f] hover:bg-gray-50'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      to={createPageUrl('AcolyteDashboard')}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                        isActive('AcolyteDashboard')
                          ? 'text-[#d4a044] bg-[#d4a044]/10'
                          : 'text-[#2d2d2d] hover:text-[#1a3f8f] hover:bg-gray-50'
                      }`}
                    >
                      <Shield className="w-5 h-5" />
                      Dashboard
                    </Link>
                  </div>

                  <div className="p-6 border-t space-y-2">
                    {!loading && (
                      user ? (
                        <>
                          <div className="px-4 py-2 bg-gray-50 rounded-lg mb-2">
                            <p className="text-xs text-gray-500">Logged in as</p>
                            <p className="text-sm font-medium text-gray-900">{user.full_name || user.email}</p>
                          </div>
                          <Button 
                            variant="outline"
                            className="w-full"
                            onClick={async () => {
                              await base44.auth.logout();
                              setMobileMenuOpen(false);
                              window.location.reload();
                            }}
                          >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                          </Button>
                        </>
                      ) : (
                        <Button 
                          variant="outline"
                          className="w-full"
                          onClick={() => {
                            base44.auth.redirectToLogin(createPageUrl('AcolyteDashboard'));
                            setMobileMenuOpen(false);
                          }}
                        >
                          <User className="w-4 h-4 mr-2" />
                          Login
                        </Button>
                      )
                    )}
                    <Button 
                      asChild
                      className="w-full bg-[#d4a044] hover:bg-[#c2903a] text-white font-semibold"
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
      <footer className="bg-[#1a3f8f] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/4d6abf4ab_college_seal.png"
                  alt="College Seal"
                  className="w-10 h-10"
                />
                <div>
                  <p className="font-serif text-white leading-tight">The Adept's College</p>
                  <p className="text-xs text-[#d4a044]">of Magicians</p>
                </div>
              </div>
              <p className="text-white/60 text-sm mb-4">
                A modern institution for an ancient tradition.
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://www.youtube.com/@discovrse" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4a044] transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/@discovrse.occult" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4a044] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#d4a044]">Explore</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('About')} className="text-white/60 hover:text-white transition-colors text-sm">About Us</Link></li>
                <li><Link to={createPageUrl('Discovrse')} className="text-white/60 hover:text-white transition-colors text-sm">DISCOVRSE</Link></li>
                <li><Link to={createPageUrl('Service')} className="text-white/60 hover:text-white transition-colors text-sm">Services</Link></li>
                <li><Link to={createPageUrl('Clergy')} className="text-white/60 hover:text-white transition-colors text-sm">Our Clergy</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#d4a044]">Resources</h4>
              <ul className="space-y-2">
                <li><Link to={createPageUrl('LiveGrimoire')} className="text-white/60 hover:text-white transition-colors text-sm">LiveGrimoire</Link></li>
                <li><Link to={createPageUrl('Bazaar')} className="text-white/60 hover:text-white transition-colors text-sm">Magical Bazaar</Link></li>
                <li><Link to={createPageUrl('Patrons')} className="text-white/60 hover:text-white transition-colors text-sm">Support Us</Link></li>
                <li><Link to={createPageUrl('Contact')} className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#d4a044]">Stay Connected</h4>
              <p className="text-white/60 text-sm mb-4">
                Subscribe to our newsletter for updates on services, content, and community events.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-yellow-400"
                />
                <Button className="bg-[#d4a044] hover:bg-[#c2903a] text-white px-4">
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