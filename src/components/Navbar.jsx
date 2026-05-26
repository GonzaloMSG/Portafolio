import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

import { navLinks, personalInfo } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    window.addEventListener('scroll', handleScroll);

    // Observe sections after a short delay to ensure they're mounted
    const timer = setTimeout(() => {
      document.querySelectorAll('section[id]').forEach((section) => {
        observer.observe(section);
      });
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out flex justify-center px-4',
        scrolled ? 'py-4' : 'py-8'
      )}
    >
      <nav
        className={cn(
          'flex items-center justify-between w-full max-w-2xl px-6 py-2 rounded-full transition-all duration-500 border',
          scrolled
            ? 'bg-zinc-950/40 backdrop-blur-md border-white/10 shadow-2xl'
            : 'bg-transparent border-transparent'
        )}
      >
        <a href="#home" className="text-zinc-100 font-bold tracking-tight text-sm flex items-center gap-2 group">
          <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-black text-[10px] font-black group-hover:scale-110 transition-transform">GM</div>
          <span className="hidden sm:inline opacity-80 group-hover:opacity-100 transition-opacity">{personalInfo.name}</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300',
                activeSection === link.href.slice(1)
                  ? 'text-zinc-100 bg-white/10'
                  : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile */}
        <button
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-20 left-4 right-4 bg-zinc-950/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-3 flex flex-col md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-zinc-100 px-4 py-2.5 rounded-xl hover:bg-zinc-800/50 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
