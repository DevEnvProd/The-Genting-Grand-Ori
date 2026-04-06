import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Crown, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', path: '/destinations' },
    { name: 'Hotels', path: '/hotels' },
    { name: 'Dining', path: '/dining' },
    { name: 'VIP', path: '/vip' },
    { name: 'Travel Tips', path: '/travel-tips' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500",
      scrolled ? "bg-midnight/90 backdrop-blur-lg border-b border-gold/20 py-4" : "bg-transparent py-8"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-center group">
          <span className="font-serif text-2xl md:text-3xl tracking-[0.3em] font-bold gold-gradient-text uppercase">The Genting Grand</span>
          <span className="font-display text-[8px] md:text-[10px] tracking-[0.5em] text-gold/60 uppercase group-hover:text-gold transition-colors">For those who play at the highest level</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={cn(
                "font-display text-[10px] tracking-[0.2em] uppercase transition-all hover:text-gold",
                location.pathname === link.path ? "text-gold" : "text-white/70"
              )}
            >
              {link.name}
            </Link>
          ))}
          <button className="text-gold hover:text-white transition-colors">
            <Search size={18} />
          </button>
          <Link to="/vip/platinum-casino" className="btn-gold !px-6 !py-2 text-[9px]">
            Platinum VIP
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-gold" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-midnight border-b border-gold/20 lg:hidden"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-xs tracking-[0.2em] uppercase text-white/70 hover:text-gold"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/vip/platinum-casino" onClick={() => setIsOpen(false)} className="btn-gold text-center">
                Platinum VIP
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-gold/20 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex flex-col mb-6">
            <span className="font-serif text-2xl tracking-[0.3em] font-bold gold-gradient-text uppercase">The Genting Grand</span>
            <span className="font-display text-[10px] tracking-[0.5em] text-gold/60 uppercase">High Roller Lifestyle & Travel</span>
          </Link>
          <p className="text-white/50 font-body text-sm max-w-md leading-relaxed">
            The Genting Grand is the definitive guide to the world's most exclusive casino resorts, luxury travel experiences, and the high-roller lifestyle. From the peaks of Malaysia to the neon of Macau, we curate the extraordinary.
          </p>
        </div>
        
        <div>
          <h4 className="font-display text-[10px] tracking-[0.3em] uppercase text-gold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm text-white/60 font-sans">
            <li><Link to="/destinations" className="hover:text-gold transition-colors">Destinations</Link></li>
            <li><Link to="/hotels" className="hover:text-gold transition-colors">Hotels & Suites</Link></li>
            <li><Link to="/dining" className="hover:text-gold transition-colors">Fine Dining</Link></li>
            <li><Link to="/vip" className="hover:text-gold transition-colors">VIP Experiences</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-[10px] tracking-[0.3em] uppercase text-gold mb-6">Partners</h4>
          <ul className="space-y-4 text-sm text-white/60 font-sans">
            <li><Link to="/vip/platinum-casino" className="hover:text-gold transition-colors">Platinum Casino VIP</Link></li>
            <li><a href="#" className="hover:text-gold transition-colors">Resorts World Genting</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Marina Bay Sands</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">The Venetian Macao</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-[10px] tracking-widest uppercase text-white/30">
          © 2026 The Genting Grand. All Rights Reserved.
        </p>
        <div className="flex space-x-8 text-[10px] tracking-widest uppercase text-white/30">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors">Editorial Policy</a>
        </div>
      </div>
    </footer>
  );
};

export const ArticleCard: React.FC<{ article: any }> = ({ article }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <Link to={`/hotels/${article.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden mb-6 border border-gold/10 group-hover:border-gold/40 transition-colors">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-burgundy/80 backdrop-blur-sm text-[8px] font-display tracking-[0.2em] uppercase text-white">
              {article.category}
            </span>
          </div>
        </div>
        <h3 className="text-xl md:text-2xl mb-3 group-hover:text-gold transition-colors leading-tight">
          {article.title}
        </h3>
        <p className="text-white/50 text-sm font-body line-clamp-2 mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-display tracking-widest uppercase text-gold">Read Article</span>
          <span className="text-[10px] font-display tracking-widest uppercase text-white/30">{article.date}</span>
        </div>
      </Link>
    </motion.div>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
