import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectGallery() {
  const categories = ['All', 'Residential', 'Commercial', 'Metal Roofing', 'Storm Repair'];

  const projects = [
    {
      id: 1,
      title: 'Luxury Estate Asphalt Roof',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      location: 'West Lake Hills, Austin'
    },
    {
      id: 2,
      title: 'TPO Flat Commercial Roof',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      location: 'Downtown Austin'
    },
    {
      id: 3,
      title: 'Custom Standing Seam Roof',
      category: 'Metal Roofing',
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80',
      location: 'Tarrytown, Austin'
    },
    {
      id: 4,
      title: 'Emergency Wind Tarping & Repair',
      category: 'Storm Repair',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      location: 'Round Rock, TX'
    },
    {
      id: 5,
      title: 'Suburban Home Architectural Roof',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80',
      location: 'Pflugerville, TX'
    },
    {
      id: 6,
      title: 'Corporate Office Flat Roof Repair',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      location: 'North Austin tech hub'
    },
    {
      id: 7,
      title: 'Modern Matte-Black standing seam',
      category: 'Metal Roofing',
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80',
      location: 'Lakeway, Austin'
    },
    {
      id: 8,
      title: 'Hail Impact Decking Replacement',
      category: 'Storm Repair',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      location: 'Georgetown, TX'
    }
  ];

  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            Recent Work Gallery
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            Summit Peak Completed Projects
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            Explore photos of our high-quality installations across Austin and surrounding suburbs.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl font-display text-sm font-bold tracking-tight transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-slate-50 border border-slate-100 hover:border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-premium border border-slate-100 cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/25 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

                {/* Info Text */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-left flex flex-col justify-end h-full">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent mb-1.5 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    {project.category}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white tracking-tight leading-tight group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 font-medium transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
