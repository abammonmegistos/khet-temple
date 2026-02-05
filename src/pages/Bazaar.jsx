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
    const scriptURL = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
    
    function loadScript() {
      const script = document.createElement('script');
      script.async = true;
      script.src = scriptURL;
      (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(script);
      script.onload = ShopifyBuyInit;
    }
    
    function ShopifyBuyInit() {
      if (window.ShopifyBuy) {
        const client = window.ShopifyBuy.buildClient({
          domain: 'prjunx-yt.myshopify.com',
          storefrontAccessToken: 'c7f65d7c2c897a0840064cebb8b553b2',
        });
        window.ShopifyBuy.UI.onReady(client).then(function (ui) {
          ui.createComponent('collection', {
            id: '482413707479',
            node: document.getElementById('collection-component-1770250776589'),
            moneyFormat: '%24%7B%7Bamount%7D%7D',
            options: {
              "product": {
                "styles": {
                  "product": {
                    "@media (min-width: 601px)": {
                      "max-width": "calc(25% - 20px)",
                      "margin-left": "20px",
                      "margin-bottom": "50px",
                      "width": "calc(25% - 20px)"
                    },
                    "img": {
                      "height": "calc(100% - 15px)",
                      "position": "absolute",
                      "left": "0",
                      "right": "0",
                      "top": "0"
                    },
                    "imgWrapper": {
                      "padding-top": "calc(75% + 15px)",
                      "position": "relative",
                      "height": "0"
                    }
                  },
                  "button": {
                    ":hover": {
                      "background-color": "#173981"
                    },
                    "background-color": "#1a3f8f",
                    ":focus": {
                      "background-color": "#173981"
                    }
                  }
                },
                "text": {
                  "button": "Add to cart"
                }
              },
              "productSet": {
                "styles": {
                  "products": {
                    "@media (min-width: 601px)": {
                      "margin-left": "-20px"
                    }
                  }
                }
              },
              "modalProduct": {
                "contents": {
                  "img": false,
                  "imgWithCarousel": true,
                  "button": false,
                  "buttonWithQuantity": true
                },
                "styles": {
                  "product": {
                    "@media (min-width: 601px)": {
                      "max-width": "100%",
                      "margin-left": "0px",
                      "margin-bottom": "0px"
                    }
                  },
                  "button": {
                    ":hover": {
                      "background-color": "#173981"
                    },
                    "background-color": "#1a3f8f",
                    ":focus": {
                      "background-color": "#173981"
                    }
                  }
                },
                "text": {
                  "button": "Add to cart"
                }
              },
              "option": {},
              "cart": {
                "styles": {
                  "button": {
                    ":hover": {
                      "background-color": "#173981"
                    },
                    "background-color": "#1a3f8f",
                    ":focus": {
                      "background-color": "#173981"
                    }
                  }
                },
                "text": {
                  "total": "Subtotal",
                  "button": "Checkout"
                }
              },
              "toggle": {
                "styles": {
                  "toggle": {
                    "background-color": "#1a3f8f",
                    ":hover": {
                      "background-color": "#173981"
                    },
                    ":focus": {
                      "background-color": "#173981"
                    }
                  }
                }
              }
            },
          });
        });
      }
    }
    
    if (window.ShopifyBuy) {
      if (window.ShopifyBuy.UI) {
        ShopifyBuyInit();
      } else {
        loadScript();
      }
    } else {
      loadScript();
    }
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
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Curated magical supplies, handcrafted talismans, and essential texts 
              for the serious practitioner. Every purchase supports the College's mission.
            </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div id='collection-component-1770250776589'></div>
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