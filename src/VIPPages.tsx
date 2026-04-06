import React from 'react';
import { motion } from 'framer-motion';
import { Layout } from './components/Common';
import { Crown, Star, Shield, Zap, Gift, UserCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const VIP = () => {
  const experiences = [
    {
      title: "Private Gaming Salons",
      description: "Access the world's most exclusive baccarat and blackjack tables, where privacy and high stakes are the only rules.",
      icon: <Crown size={32} className="text-gold" />,
      image: "https://picsum.photos/seed/salon/800/600"
    },
    {
      title: "Helicopter Transfers",
      description: "Arrive in style. We arrange private helicopter transfers from major hubs directly to the resort's rooftop helipad.",
      icon: <Zap size={32} className="text-gold" />,
      image: "https://picsum.photos/seed/heli/800/600"
    },
    {
      title: "Personal Butler Service",
      description: "A dedicated professional at your service 24/7, handling everything from dinner reservations to private jet charters.",
      icon: <UserCheck size={32} className="text-gold" />,
      image: "https://picsum.photos/seed/butler/800/600"
    },
    {
      title: "Exclusive Tournaments",
      description: "Invitations to the most prestigious high-stakes tournaments with multi-million dollar prize pools.",
      icon: <Star size={32} className="text-gold" />,
      image: "https://picsum.photos/seed/tourney/800/600"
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
            <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">The Ultimate Privilege</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight gold-gradient-text uppercase">VIP EXPERIENCES</h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg font-body italic">
              Experience the world of high-stakes gaming without limits. We unlock the doors that remain closed to the public.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden group"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10">
                <div className="mb-6">{exp.icon}</div>
                <h3 className="text-3xl mb-4 group-hover:text-gold transition-colors">{exp.title}</h3>
                <p className="text-white/60 font-body leading-relaxed mb-8">{exp.description}</p>
                <button className="btn-outline-gold !px-6 !py-2 !text-[8px]">Inquire Now</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Platinum Casino Partnership Section */}
      <section className="py-32 bg-black px-6 border-t border-gold/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="w-full md:w-1/2">
              <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Premier Partner</span>
              <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
                Platinum Casino's <br />
                <span className="italic gold-gradient-text">Elite VIP Program</span>
              </h2>
              <p className="text-white/60 text-lg mb-10 font-body leading-relaxed">
                As the premier partner of The Genting Grand, Platinum Casino offers an unparalleled loyalty program designed specifically for high rollers. From instant VIP status to exclusive tournament access, discover the rewards of playing at the highest level.
              </p>
              <Link to="/vip/platinum-casino" className="btn-gold">Learn More About Platinum VIP</Link>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-6">
              {[
                { label: "Private Hosts", icon: <UserCheck size={20} /> },
                { label: "Exclusive Bonuses", icon: <Gift size={20} /> },
                { label: "Fast Withdrawals", icon: <Zap size={20} /> },
                { label: "Secure Play", icon: <Shield size={20} /> }
              ].map((item, idx) => (
                <div key={idx} className="glass-card p-8 flex flex-col items-center text-center group hover:border-gold transition-colors">
                  <div className="text-gold mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <span className="font-display text-[10px] tracking-widest uppercase text-white/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const PlatinumCasino = () => {
  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-12 md:p-24 border-gold/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <span className="font-serif text-[400px] text-gold select-none">P</span>
            </div>
            
            <div className="relative z-10 max-w-3xl">
              <div className="flex items-center space-x-3 mb-8">
                <Crown className="text-gold" size={32} />
                <span className="font-display text-sm tracking-[0.5em] text-gold uppercase">Platinum Casino VIP</span>
              </div>
              <h1 className="text-5xl md:text-8xl mb-10 leading-tight gold-gradient-text font-bold">
                THE GOLD STANDARD <br /> OF GAMING
              </h1>
              <p className="text-white/70 text-xl mb-12 font-body italic leading-relaxed">
                "Platinum Casino isn't just a place to play; it's a destination for those who demand excellence in every hand, every spin, and every interaction."
              </p>
              
              <div className="space-y-12 mb-16">
                <div>
                  <h3 className="text-2xl font-serif text-gold mb-4 italic">Exclusive VIP Benefits</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      "Dedicated 24/7 VIP Host",
                      "Higher Table Limits",
                      "Exclusive High Roller Tournaments",
                      "Luxury Gift Shop Access",
                      "Private Jet & Helicopter Arrangements",
                      "Bespoke Bonus Packages"
                    ].map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-3 text-white/60">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                        <span className="text-sm font-sans tracking-wide uppercase text-[10px]">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-2xl font-serif text-gold mb-4 italic">The Platinum Experience</h3>
                  <p className="text-white/60 font-body leading-relaxed">
                    Our VIP program is tiered to reward our most loyal players. From the moment you join, you'll experience a level of service that is unmatched in the industry. Whether you're playing at our partner resorts or online, your Platinum status follows you.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6">
                <a href="https://platinum-casino.com/vip" target="_blank" rel="noopener noreferrer" className="btn-gold flex items-center justify-center space-x-3">
                  <span>Join Platinum VIP</span>
                  <ExternalLink size={14} />
                </a>
                <button className="btn-outline-gold">Download VIP Brochure</button>
              </div>
            </div>
          </div>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "High Roller Diaries",
                excerpt: "An inside look at the lives of Platinum Casino's most successful players.",
                image: "https://picsum.photos/seed/diary/800/600"
              },
              {
                title: "The VIP Host Interview",
                excerpt: "Meet Marcus, the man who makes the impossible happen for our VIPs.",
                image: "https://picsum.photos/seed/host/800/600"
              },
              {
                title: "Genting x Platinum",
                excerpt: "How to combine your next Genting trip with Platinum VIP rewards.",
                image: "https://picsum.photos/seed/gentingplatinum/800/600"
              }
            ].map((article, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 border border-gold/10 group-hover:border-gold/40 transition-colors">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-xl mb-3 group-hover:text-gold transition-colors">{article.title}</h4>
                <p className="text-white/50 text-sm font-body mb-4">{article.excerpt}</p>
                <span className="text-[10px] font-display tracking-widest uppercase text-gold flex items-center space-x-2">
                  <span>Read Article</span>
                  <ArrowRight size={12} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
