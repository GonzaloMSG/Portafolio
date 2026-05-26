import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projects } from '../data/portfolio';

function ProjectCard({ project, index }) {
  const [activeImage, setActiveImage] = useState(0);

  const handlePrevImage = (e) => {
    e.preventDefault();
    setActiveImage((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.preventDefault();
    setActiveImage((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative p-6 sm:p-8 lg:p-10 rounded-[2.5rem] border border-white/5 bg-zinc-900/10 hover:bg-zinc-900/30 hover:border-white/10 transition-all duration-500 overflow-hidden"
    >
      {/* Hover Glow Background */}
      <div className="absolute -inset-x-20 -top-20 h-40 bg-white/5 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: Project Text & Meta */}
        <div className="lg:col-span-7 flex flex-col justify-between min-w-0 h-full">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-100 group-hover:text-white transition-colors font-display tracking-tight">
                {project.title}
              </h3>
              {project.live && (
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black uppercase text-emerald-400 tracking-widest">
                  Live
                </span>
              )}
            </div>
            
            <p className="text-zinc-400 leading-relaxed mb-6 text-[15px] sm:text-[16px]">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t) => (
                <span 
                  key={t} 
                  className="px-3 py-1 rounded-full bg-white/5 text-zinc-500 text-[10px] font-black uppercase tracking-widest border border-white/5 group-hover:border-white/10 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-white transition-all duration-300 px-5 py-2.5 rounded-full border border-white/5 hover:border-white/20 bg-white/5"
            >
              <GithubIcon size={16} />
              <span>Code</span>
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-bold text-black bg-white hover:bg-zinc-200 transition-all duration-300 px-5 py-2.5 rounded-full shadow-lg shadow-white/5"
              >
                <ExternalLink size={16} />
                <span>View Site</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Side: Interactive Mockup Device */}
        <div className="lg:col-span-5 w-full">
          <div className="relative aspect-[16/10] w-full rounded-[1.5rem] border border-white/10 bg-black/40 overflow-hidden shadow-2xl group/mockup flex flex-col backdrop-blur-sm">
            {/* Browser Header Bar */}
            <div className="h-7 bg-white/5 border-b border-white/10 flex items-center px-4 gap-1.5 shrink-0 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              <div className="mx-auto bg-white/5 rounded px-4 py-0.5 text-[9px] text-zinc-500 font-mono max-w-[150px] truncate border border-white/5">
                {project.live ? project.live.replace(/^https?:\/\//, '') : `${project.title.toLowerCase().replace(/\s+/g, '-')}.local`}
              </div>
            </div>

            {/* Viewport showing project screenshots */}
            <div className="relative flex-1 overflow-hidden bg-zinc-950 flex items-center justify-center">
              {project.images && project.images.length > 0 ? (
                <div className="w-full h-full relative group">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage}
                      src={project.images[activeImage]}
                      alt={`${project.title} screenshot ${activeImage + 1}`}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  </AnimatePresence>

                  {/* Left & Right Arrow Toggles (shown on hover over device) */}
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 border border-white/10 text-white opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 hover:bg-black/80 hover:scale-110 active:scale-95 cursor-pointer z-20"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 border border-white/10 text-white opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 hover:bg-black/80 hover:scale-110 active:scale-95 cursor-pointer z-20"
                        aria-label="Next image"
                      >
                        <ChevronRight size={16} />
                      </button>

                      {/* Pagination Dots */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                        {project.images.map((_, i) => (
                          <button
                            key={i}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveImage(i);
                            }}
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              activeImage === i ? 'bg-white w-3' : 'bg-white/40 hover:bg-white/60'
                            }`}
                            aria-label={`Go to slide ${i + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-zinc-700 text-xs uppercase tracking-widest font-black select-none">
                  No Preview
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">Projects</p>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-4 font-display">
          Selected work
        </h2>
        <p className="text-zinc-500 max-w-xl mb-12 text-lg leading-relaxed">
          Things I've built. Each project taught me something new.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
