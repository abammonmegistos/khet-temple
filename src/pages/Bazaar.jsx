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
  ShoppingBag, 
  Search,
  Star,
  Heart,
  ExternalLink,
  Sparkles,
  BookOpen,
  Flame,
  Gem,
  Package,
  Filter
} from 'lucide-react';

export default function Bazaar() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Items', icon: ShoppingBag },
    { id: 'ingredients', label: 'Ingredients', icon: Sparkles },
    { id: 'talismans', label: 'Talismans', icon: Gem },
    { id: 'ritual', label: 'Ritual Objects', icon: Flame },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'kits', label: 'Spell Kits', icon: Package }
  ];

  const products = [
    {
      id: 1,
      name: "Planetary Incense Collection",
      category: "ingredients",
      price: 45.00,
      rating: 4.9,
      reviews: 127,
      image: "https://images.unsplash.com/photo-1602584386319-fa8eb4361c2c?w=400&h=400&fit=crop",
      badge: "Best Seller",
      description: "Seven planetary incenses for ceremonial work"
    },
    {
      id: 2,
      name: "Hand-Carved Pentacle Talisman",
      category: "talismans",
      price: 125.00,
      rating: 5.0,
      reviews: 48,
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=400&fit=crop",
      badge: "Artisan Made",
      description: "Sterling silver pentacle with consecration ritual"
    },
    {
      id: 3,
      name: "Ceremonial Chalice",
      category: "ritual",
      price: 85.00,
      rating: 4.8,
      reviews: 63,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      description: "Brass chalice for ritual libations"
    },
    {
      id: 4,
      name: "The Complete Golden Dawn System",
      category: "books",
      price: 65.00,
      rating: 4.9,
      reviews: 215,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
      badge: "Essential",
      description: "Comprehensive guide to ceremonial magick"
    },
    {
      id: 5,
      name: "Prosperity Spell Kit",
      category: "kits",
      price: 35.00,
      rating: 4.7,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=400&fit=crop",
      badge: "New",
      description: "Complete kit with instructions and materials"
    },
    {
      id: 6,
      name: "Black Obsidian Scrying Mirror",
      category: "ritual",
      price: 95.00,
      rating: 4.9,
      reviews: 76,
      image: "https://images.unsplash.com/photo-1551034549-befb91b260e0?w=400&h=400&fit=crop",
      description: "Polished obsidian for divination work"
    },
    {
      id: 7,
      name: "Ritual Herb Collection",
      category: "ingredients",
      price: 55.00,
      rating: 4.8,
      reviews: 142,
      image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&h=400&fit=crop",
      description: "12 essential magical herbs, ethically sourced"
    },
    {
      id: 8,
      name: "Enochian Magic Primer",
      category: "books",
      price: 45.00,
      rating: 4.6,
      reviews: 58,
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=400&fit=crop",
      description: "Introduction to angelic communication"
    }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [activeCategory, setActiveCategory] = useState('all');

  const displayProducts = activeCategory === 'all' 
    ? filteredProducts 
    : filteredProducts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6982a7e7e105946213d1eef2/c6449053e_stockphoto_couldron.png')`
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
              <ShoppingBag className="w-4 h-4 mr-2" />
              Magical Supplies
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
              The Magical Bazaar
            </h1>
            <p className="text-xl text-[#C9A227] font-serif mb-6">
              Authentic Tools for Your Practice
            </p>
            <p className="text-lg text-white/70 max-w-3xl mx-auto mb-10">
              Curated magical supplies, handcrafted talismans, and essential texts 
              for the serious practitioner. Every purchase supports the College's mission.
            </p>
            
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-lg rounded-full bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 px-6 bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto">
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="flex flex-wrap justify-start gap-2 bg-transparent h-auto p-0">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="flex items-center gap-2 px-4 py-2 rounded-full data-[state=active]:bg-[#2D1B4E] data-[state=active]:text-white border border-transparent data-[state=inactive]:border-gray-200 data-[state=inactive]:bg-white"
                >
                  <cat.icon className="w-4 h-4" />
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[#4A4A4A]">
              Showing {displayProducts.length} products
            </p>
            <Button variant="outline" className="border-gray-200">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group h-full">
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <Badge className="absolute top-3 left-3 bg-[#C9A227] text-white">
                        {product.badge}
                      </Badge>
                    )}
                    <button className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                      <Heart className="w-5 h-5 text-[#2D1B4E]" />
                    </button>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-medium text-[#2D1B4E] mb-1 line-clamp-1 group-hover:text-[#C9A227] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#4A4A4A] mb-3 line-clamp-1">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#C9A227] fill-[#C9A227]" />
                        <span className="text-sm font-medium text-[#2D1B4E]">{product.rating}</span>
                      </div>
                      <span className="text-sm text-[#4A4A4A]">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-serif text-[#2D1B4E]">
                        ${product.price.toFixed(2)}
                      </span>
                      <Button size="sm" className="bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white">
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {displayProducts.length === 0 && (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 text-[#C9A227]/30 mx-auto mb-4" />
              <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">No products found</h3>
              <p className="text-[#4A4A4A]">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Educational Note */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[#C9A227]/20 bg-[#C9A227]/5">
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-[#C9A227] mx-auto mb-4" />
              <h3 className="text-2xl font-serif text-[#2D1B4E] mb-4">
                Learn While You Shop
              </h3>
              <p className="text-[#4A4A4A] mb-6 max-w-2xl mx-auto">
                Each product in our Bazaar includes detailed information about its magical uses 
                and correspondences. Many items link directly to related DISCOVRSE tutorials 
                so you can learn how to use them effectively in your practice.
              </p>
              <Button asChild variant="outline" className="border-[#2D1B4E] text-[#2D1B4E]">
                <Link to={createPageUrl('Discovrse')}>
                  Browse Educational Content
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#2D1B4E] to-[#1E3A5F]">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="w-12 h-12 text-[#C9A227] mx-auto mb-6" />
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-6">
            Support Through Shopping
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Every purchase from the Magical Bazaar directly supports the College's mission 
            to provide education, ministry, and community services. Thank you for being 
            part of our sacred work.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-[#C9A227] hover:bg-[#B8922A] text-[#2D1B4E] font-semibold"
          >
            <Link to={createPageUrl('Patrons')}>
              Other Ways to Support
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}