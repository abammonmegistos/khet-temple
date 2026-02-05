import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Heart,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export default function Bazaar() {
  useEffect(() => {
    // Load Shopify Buy Button script
    const script = document.createElement('script');
    script.src = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.ShopifyBuy) {
        const client = window.ShopifyBuy.buildClient({
          domain: 'the-adepts-college-bazaar.myshopify.com',
          storefrontAccessToken: 'YOUR_STOREFRONT_ACCESS_TOKEN',
        });

        window.ShopifyBuy.UI.onReady(client).then((ui) => {
          ui.createComponent('collection', {
            id: 'YOUR_COLLECTION_ID',
            node: document.getElementById('shopify-collection-component'),
            moneyFormat: '%24%7B%7Bamount%7D%7D',
            options: {
              product: {
                styles: {
                  product: {
                    '@media (min-width: 601px)': {
                      'max-width': 'calc(25% - 20px)',
                      'margin-left': '20px',
                      'margin-bottom': '50px',
                      'width': 'calc(25% - 20px)'
                    },
                    'img': {
                      'height': 'calc(100% - 15px)',
                      'position': 'absolute',
                      'left': '0',
                      'right': '0',
                      'top': '0',
                    },
                    'imgWrapper': {
                      'padding-top': 'calc(75% + 15px)',
                      'position': 'relative',
                      'height': '0'
                    }
                  },
                  button: {
                    'background-color': '#2d1b4e',
                    ':hover': {
                      'background-color': '#1e3a5f'
                    }
                  }
                },
                text: {
                  button: 'Add to cart'
                }
              },
              cart: {
                styles: {
                  button: {
                    'background-color': '#c9a227',
                    ':hover': {
                      'background-color': '#b8922a'
                    }
                  }
                }
              },
              modalProduct: {
                contents: {
                  img: false,
                  imgWithCarousel: true,
                  button: false,
                  buttonWithQuantity: true
                },
                styles: {
                  product: {
                    '@media (min-width: 601px)': {
                      'max-width': '100%',
                      'margin-left': '0px',
                      'margin-bottom': '0px'
                    }
                  },
                  button: {
                    'background-color': '#2d1b4e',
                    ':hover': {
                      'background-color': '#1e3a5f'
                    }
                  }
                }
              }
            }
          });
        });
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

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

      {/* Products Grid */}
      <section className="py-12 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="text-center py-16">
              <Loader2 className="w-12 h-12 text-[#C9A227] animate-spin mx-auto mb-4" />
              <p className="text-[#4A4A4A]">Loading products...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 text-red-300 mx-auto mb-4" />
              <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">Failed to load products</h3>
              <p className="text-[#4A4A4A]">Please check your Shopify connection settings</p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-8">
                <p className="text-[#4A4A4A]">
                  Showing {filteredProducts.length} products
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group h-full">
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        {product.image ? (
                          <img 
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="w-16 h-16 text-gray-300" />
                          </div>
                        )}
                        {product.tags.includes('best-seller') && (
                          <Badge className="absolute top-3 left-3 bg-[#C9A227] text-white">
                            Best Seller
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-medium text-[#2D1B4E] mb-1 line-clamp-2 group-hover:text-[#C9A227] transition-colors">
                          {product.title}
                        </h3>
                        {product.vendor && (
                          <p className="text-xs text-[#4A4A4A] mb-2">{product.vendor}</p>
                        )}
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-xl font-serif text-[#2D1B4E]">
                              ${parseFloat(product.price).toFixed(2)}
                            </span>
                            {product.compareAtPrice && parseFloat(product.compareAtPrice) > parseFloat(product.price) && (
                              <span className="text-sm text-gray-400 line-through ml-2">
                                ${parseFloat(product.compareAtPrice).toFixed(2)}
                              </span>
                            )}
                          </div>
                          <Button 
                            size="sm" 
                            className="bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                            asChild
                          >
                            <a href={product.shopifyUrl} target="_blank" rel="noopener noreferrer">
                              View
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {filteredProducts.length === 0 && !isLoading && (
                <div className="text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-[#C9A227]/30 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-[#2D1B4E] mb-2">No products found</h3>
                  <p className="text-[#4A4A4A]">Try adjusting your search criteria</p>
                </div>
              )}
            </>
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