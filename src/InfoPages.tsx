import React from 'react';
import { motion } from 'framer-motion';
import { Layout } from './components/Common';
import { Utensils, Wine, Star, Clock, MapPin, Phone, Mail, Globe, Instagram, Twitter, Linkedin } from 'lucide-react';

export const Dining = () => {
  const restaurants = [
    {
      name: "The Peak Fine Dining",
      location: "Genting Highlands",
      cuisine: "Modern European",
      rating: "Michelin 2-Star",
      description: "Experience culinary excellence at 6,000 feet. The Peak offers a rotating seasonal menu paired with the world's rarest vintages.",
      image: "https://picsum.photos/seed/dining1/1200/800"
    },
    {
      name: "Jade Dragon",
      location: "Macau",
      cuisine: "Cantonese",
      rating: "Michelin 3-Star",
      description: "The pinnacle of Cantonese fine dining, where traditional techniques meet the finest global ingredients in a setting of pure opulence.",
      image: "https://picsum.photos/seed/dining2/1200/800"
    },
    {
      name: "CUT by Wolfgang Puck",
      location: "Singapore",
      cuisine: "Steakhouse",
      rating: "Michelin 1-Star",
      description: "The ultimate steakhouse experience at Marina Bay Sands, featuring the finest cuts of beef from around the world.",
      image: "https://picsum.photos/seed/dining3/1200/800"
    }
  ];

  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Culinary Excellence</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight gold-gradient-text uppercase">FINE DINING</h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg font-body italic">
              From Michelin-starred masterpieces to private chef tables, we explore the world's most prestigious casino resort restaurants.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto space-y-32">
          {restaurants.map((res, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-20`}
            >
              <div className="w-full md:w-1/2 aspect-[4/3] overflow-hidden border border-gold/20">
                <img src={res.image} alt={res.name} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" referrerPolicy="no-referrer" />
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center space-x-2 text-gold mb-4">
                  <Star size={16} fill="currentColor" />
                  <span className="font-display text-[10px] tracking-widest uppercase">{res.rating}</span>
                </div>
                <h2 className="text-4xl md:text-5xl mb-6">{res.name}</h2>
                <div className="flex items-center space-x-4 text-white/50 font-display text-[10px] tracking-widest uppercase mb-8">
                  <div className="flex items-center space-x-1"><MapPin size={12} /> <span>{res.location}</span></div>
                  <div className="flex items-center space-x-1"><Utensils size={12} /> <span>{res.cuisine}</span></div>
                </div>
                <p className="text-white/60 text-lg font-body leading-relaxed mb-10">{res.description}</p>
                <button className="btn-gold">Book a Table</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const TravelTips = () => {
  const tips = [
    {
      title: "Best Time to Visit Genting Highlands",
      category: "Planning",
      content: "While Genting is a year-round destination, the best weather is typically from June to August. However, for high rollers, the peak tournament season in March and October offers the most excitement."
    },
    {
      title: "Casino Dress Codes",
      category: "Etiquette",
      content: "Most high-limit salons require formal attire. For men, a tailored suit or tuxedo is recommended. For women, cocktail dresses or evening gowns are the standard. Always check with your VIP host beforehand."
    },
    {
      title: "Transfer Options",
      category: "Logistics",
      content: "For the ultimate arrival, we recommend private helicopter transfers. If traveling by road, our partner limousine services offer the most comfortable and secure journey to the resort."
    },
    {
      title: "Currency & Gaming Laws",
      category: "Legal",
      content: "Navigating international gaming laws can be complex. We provide up-to-date information on currency exchange limits and local regulations for all major casino destinations."
    }
  ];

  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Expert Advice</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight gold-gradient-text uppercase">TRAVEL TIPS</h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg font-body italic">
              Essential information for the sophisticated traveler. From logistics to etiquette, we ensure your journey is as smooth as your play.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {tips.map((tip, idx) => (
            <div key={idx} className="glass-card p-12 hover:border-gold transition-colors group">
              <span className="font-display text-[10px] tracking-widest uppercase text-gold mb-4 block">{tip.category}</span>
              <h3 className="text-2xl mb-6 group-hover:text-gold transition-colors">{tip.title}</h3>
              <p className="text-white/60 font-body leading-relaxed">{tip.content}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const About = () => {
  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Our Philosophy</span>
              <h1 className="text-5xl md:text-7xl mb-10 leading-tight gold-gradient-text uppercase">THE GENTING GRAND</h1>
              <p className="text-white/70 text-xl font-body italic leading-relaxed mb-8">
                "We believe that luxury is not just about the price tag, but about the exclusivity of the experience and the quality of the service."
              </p>
              <p className="text-white/60 font-body leading-relaxed mb-8">
                The Genting Grand was founded with a single mission: to provide the world's most discerning travelers and high-stakes players with a definitive guide to the extraordinary. Our team of expert curators and editorial staff travel the globe to review the most prestigious casino resorts, fine dining establishments, and VIP experiences.
              </p>
              <p className="text-white/60 font-body leading-relaxed">
                In partnership with industry leaders like Platinum Casino, we offer our readers exclusive access to a world that remains hidden from the public. Welcome to the highest level of play.
              </p>
            </div>
            <div className="aspect-square overflow-hidden border border-gold/20">
              <img src="https://picsum.photos/seed/about/1000/1000" alt="About The Genting Grand" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
            {[
              { label: "Curated Destinations", value: "25+" },
              { label: "Exclusive Reviews", value: "150+" },
              { label: "VIP Partners", value: "12" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-12 glass-card">
                <h3 className="text-6xl text-gold mb-4 font-serif">{stat.value}</h3>
                <span className="font-display text-[10px] tracking-widest uppercase text-white/50">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="glass-card p-12 md:p-20 border-gold/40">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl mb-12">Contact Our Editorial Team</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div className="flex flex-col items-center">
                  <Mail className="text-gold mb-4" size={24} />
                  <span className="text-sm text-white/70">editorial@gentinggrand.com</span>
                </div>
                <div className="flex flex-col items-center">
                  <Phone className="text-gold mb-4" size={24} />
                  <span className="text-sm text-white/70">+60 3 6101 1118</span>
                </div>
                <div className="flex flex-col items-center">
                  <Globe className="text-gold mb-4" size={24} />
                  <span className="text-sm text-white/70">www.gentinggrand.com</span>
                </div>
              </div>
              <div className="flex justify-center space-x-8">
                <a href="#" className="text-white/40 hover:text-gold transition-colors"><Instagram size={24} /></a>
                <a href="#" className="text-white/40 hover:text-gold transition-colors"><Twitter size={24} /></a>
                <a href="#" className="text-white/40 hover:text-gold transition-colors"><Linkedin size={24} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
