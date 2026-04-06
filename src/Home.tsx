import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout, ArticleCard } from './components/Common';
import { ARTICLES, DESTINATIONS } from './constants';
import { Crown, Star, ArrowRight, MapPin } from 'lucide-react';

export const Home = () => {
  const featuredArticle = ARTICLES.find(a => a.featured) || ARTICLES[0];
  const latestArticles = ARTICLES.filter(a => !a.featured).slice(0, 3);
  const featuredDestination = DESTINATIONS[0];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/gentinghero/1920/1080" 
            alt="The Genting Grand Hero"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-midnight" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="font-display text-xs md:text-sm tracking-[0.5em] text-gold uppercase mb-6 block">
              Exclusive Digital Publication
            </span>
            <h1 className="text-5xl md:text-8xl lg:text-9xl mb-8 leading-none font-bold gold-gradient-text">
              FOR THOSE WHO PLAY <br /> AT THE HIGHEST LEVEL
            </h1>
            <p className="max-w-2xl mx-auto text-white/70 text-lg md:text-xl font-body italic mb-12">
              Curating the world's most extraordinary casino resorts, VIP experiences, and high-roller lifestyle.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <Link to="/destinations" className="btn-gold">Explore Destinations</Link>
              <Link to="/vip/platinum-casino" className="btn-outline-gold">Join Platinum VIP</Link>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
          <span className="font-display text-[8px] tracking-[0.3em] uppercase text-white/30 mb-2">Scroll to Explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" />
        </div>
      </section>

      {/* Featured Destination Section */}
      <section className="py-32 bg-midnight px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gold mb-4 block">Featured Destination</span>
              <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
                Genting Highlands — <br />
                <span className="italic font-light">Asia's Legendary Casino Resort</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10 font-body">
                Perched 6,000 feet above sea level, Resorts World Genting is Malaysia's premier integrated resort, offering world-class gaming, luxury hotels, and high-altitude entertainment. Experience the thrill of the clouds.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                {featuredDestination.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <Star className="text-gold" size={16} />
                    <span className="text-sm tracking-wide text-white/80">{highlight}</span>
                  </div>
                ))}
              </div>
              <Link to="/destinations/genting" className="btn-gold inline-block">Read the Full Guide</Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden border border-gold/20">
                <img 
                  src={featuredDestination.image} 
                  alt={featuredDestination.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-card p-8 max-w-xs hidden md:block">
                <div className="flex items-center space-x-2 text-gold mb-3">
                  <MapPin size={14} />
                  <span className="text-[10px] font-display tracking-widest uppercase">Pahang, Malaysia</span>
                </div>
                <p className="text-sm italic text-white/80 mb-4">"The ultimate high-altitude gaming destination in Southeast Asia."</p>
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Articles Grid */}
      <section className="py-32 bg-charcoal/30 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
            <div>
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gold mb-4 block">Editorial Selection</span>
              <h2 className="text-4xl md:text-5xl">Latest from the Grand</h2>
            </div>
            <Link to="/hotels" className="group flex items-center space-x-3 text-gold font-display text-[10px] tracking-widest uppercase">
              <span>View All Articles</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {latestArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Platinum VIP Spotlight */}
      <section className="py-32 bg-black px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_70%)] blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glass-card p-12 md:p-20 border-gold/40 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-3 mb-6">
                <Crown className="text-gold" size={24} />
                <span className="font-display text-xs tracking-[0.4em] uppercase text-gold">Platinum Casino Partnership</span>
              </div>
              <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
                Platinum Casino Presents: <br />
                <span className="italic gold-gradient-text">The High Roller Diary</span>
              </h2>
              <p className="text-white/60 text-lg mb-10 font-body leading-relaxed">
                Step into the world of elite gaming with our exclusive Platinum Casino partnership. Gain access to private tournaments, personal VIP hosts, and the most prestigious gaming salons across the globe.
              </p>
              <Link to="/vip/platinum-casino" className="btn-gold">Explore Platinum VIP</Link>
            </div>
            <div className="w-full md:w-1/3 aspect-square relative">
              <div className="absolute inset-0 border-2 border-gold/20 rotate-45 scale-75 animate-pulse" />
              <div className="absolute inset-0 border border-gold/40 -rotate-12 scale-90" />
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-serif text-8xl md:text-9xl text-gold/20 select-none">P</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editor's Pick */}
      <section className="py-32 bg-midnight px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[21/9] overflow-hidden group border border-gold/20">
            <img 
              src={featuredArticle.image} 
              alt="Editor's Pick"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent flex items-center p-12 md:p-20">
              <div className="max-w-xl">
                <span className="px-4 py-1 bg-gold text-midnight text-[10px] font-display tracking-[0.3em] uppercase font-bold mb-6 inline-block">Editor's Pick</span>
                <h2 className="text-3xl md:text-5xl mb-6 leading-tight group-hover:text-gold transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-white/70 mb-8 font-body italic text-lg">
                  {featuredArticle.excerpt}
                </p>
                <Link to={`/hotels/${featuredArticle.slug}`} className="btn-outline-gold">Read Full Review</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
