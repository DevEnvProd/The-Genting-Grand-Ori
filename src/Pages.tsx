import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout, ArticleCard } from './components/Common';
import { DESTINATIONS, ARTICLES, HOTELS } from './constants';
import { MapPin, Star, ArrowLeft, Calendar, User, Share2, Bookmark } from 'lucide-react';

export const Destinations = () => {
  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Global High Roller Guides</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight gold-gradient-text">DESTINATIONS</h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg font-body italic">
              From the high-altitude clouds of Malaysia to the neon-lit Cotai Strip, we curate the world's most prestigious gaming capitals.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {DESTINATIONS.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative aspect-[16/10] overflow-hidden border border-gold/20"
            >
              <Link to={`/destinations/${dest.slug}`}>
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-10">
                  <span className="font-display text-[10px] tracking-[0.3em] uppercase text-gold mb-3">{dest.tagline}</span>
                  <h2 className="text-3xl md:text-5xl mb-4 group-hover:text-gold transition-colors">{dest.name}</h2>
                  <p className="text-white/60 text-sm font-body line-clamp-2 max-w-md mb-6">{dest.description}</p>
                  <div className="flex items-center space-x-4">
                    <span className="btn-outline-gold !px-4 !py-2 !text-[8px]">Explore Guide</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const Hotels = () => {
  return (
    <Layout>
      <section className="pt-40 pb-20 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="font-display text-xs tracking-[0.4em] text-gold uppercase mb-6 block">Exclusive Reviews</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight gold-gradient-text">HOTELS & SUITES</h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg font-body italic">
              Where you sleep is as important as where you play. We review the most prestigious suites and villas in the world.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {ARTICLES.filter(a => a.category === 'Hotel Reviews' || a.category === 'Featured').map((article, idx) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const ArticleDetail = () => {
  const { slug } = useParams();
  const article = ARTICLES.find(a => a.slug === slug) || ARTICLES[0];

  return (
    <Layout>
      <article className="bg-midnight">
        {/* Article Hero */}
        <section className="relative h-[70vh] min-h-[500px] flex items-end pb-20 px-6">
          <div className="absolute inset-0 z-0">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto w-full">
            <Link to="/hotels" className="flex items-center space-x-2 text-gold font-display text-[10px] tracking-widest uppercase mb-8 hover:text-white transition-colors">
              <ArrowLeft size={14} />
              <span>Back to Reviews</span>
            </Link>
            <span className="px-4 py-1 bg-burgundy text-white text-[10px] font-display tracking-[0.3em] uppercase mb-6 inline-block">
              {article.category}
            </span>
            <h1 className="text-4xl md:text-7xl mb-8 leading-tight font-bold">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-8 text-white/50 font-display text-[10px] tracking-widest uppercase">
              <div className="flex items-center space-x-2">
                <User size={14} className="text-gold" />
                <span>By {article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={14} className="text-gold" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center space-x-4 ml-auto">
                <button className="hover:text-gold transition-colors"><Share2 size={16} /></button>
                <button className="hover:text-gold transition-colors"><Bookmark size={16} /></button>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-invert prose-gold max-w-none font-body text-lg leading-relaxed text-white/80">
              <p className="text-2xl font-serif italic text-gold mb-12 leading-relaxed">
                "{article.excerpt}"
              </p>
              
              <p className="mb-8">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              
              <h2 className="text-3xl font-serif text-white mb-6 mt-12">The Experience</h2>
              <p className="mb-8">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              
              <div className="my-12 p-8 glass-card border-gold/40 italic font-serif text-xl text-center text-gold">
                "An unparalleled level of service that redefines what it means to be a high roller in the 21st century."
              </div>
              
              <p className="mb-8">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
              
              <h2 className="text-3xl font-serif text-white mb-6 mt-12">Verdict</h2>
              <p className="mb-8">
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
              </p>
            </div>
            
            <div className="mt-20 pt-10 border-t border-gold/20 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif text-xl">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <p className="text-[10px] font-display tracking-widest uppercase text-gold">Written By</p>
                  <p className="font-serif text-lg">{article.author}</p>
                </div>
              </div>
              <button className="btn-outline-gold !px-6 !py-2 !text-[8px]">Follow Author</button>
            </div>
          </div>
        </section>
      </article>
    </Layout>
  );
};
