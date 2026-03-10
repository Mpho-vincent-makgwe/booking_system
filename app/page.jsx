"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, Calendar, Star, ArrowRight, Bed } from 'lucide-react'
import { properties } from '../lib/data'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden bg-bg">
        {/* Subtle Textured Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')] opacity-20 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-accent font-bold text-xs uppercase tracking-[0.5em] mb-10"
          >
            Distinctive Hospitality
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-[7rem] font-light text-primary mb-12 tracking-tighter leading-[0.85] italic"
          >
            The Art of <br />
            <span className="font-bold not-italic">Living Well</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="text-lg md:text-xl text-secondary mb-20 font-light max-w-xl mx-auto tracking-wide leading-relaxed"
          >
            Curating the world's most exceptional residences for those who appreciate the finer details of travel.
          </motion.p>

          {/* Minimalist Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="bg-white p-2 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.03)] flex flex-col lg:flex-row items-center w-full max-w-4xl mx-auto border border-gray-light"
          >
            <div className="flex items-center gap-4 px-10 py-5 w-full lg:w-auto flex-grow border-r border-gray-light last:border-0">
              <MapPin className="text-accent w-5 h-5" />
              <input type="text" placeholder="Location" className="bg-transparent outline-none text-primary font-medium w-full placeholder:text-gray-300" />
            </div>
            <div className="flex items-center gap-4 px-10 py-5 w-full lg:w-auto flex-grow border-r border-gray-light last:border-0">
              <Calendar className="text-accent w-5 h-5" />
              <input type="text" placeholder="Schedule" className="bg-transparent outline-none text-primary font-medium w-full placeholder:text-gray-300" />
            </div>
            <button className="bg-primary text-white px-14 py-5 rounded-full transition-all duration-300 hover:bg-accent hover:text-primary font-bold text-sm uppercase tracking-widest ml-auto">
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="w-full max-w-7xl px-8 py-40">
        <div className="text-center mb-32">
          <span className="text-accent font-bold text-xs uppercase tracking-[0.4em] mb-6 block">Our Collection</span>
          <h2 className="text-5xl font-bold text-primary tracking-tight leading-none">SIGNATURE RESIDENCES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {properties.map((prop, idx) => (
            <Link key={prop.id} href={`/property/${prop.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="group flex flex-col h-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-light overflow-hidden rounded-[2rem] transition-all duration-500 hover:shadow-2xl"
              >
                <div className="relative h-[400px] overflow-hidden">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-6 right-6 bg-white/95 px-4 py-2 rounded-full text-[10px] font-bold text-primary uppercase tracking-widest shadow-sm">
                    {prop.category}
                  </div>
                </div>

                <div className="p-12 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">{prop.title}</h3>
                  </div>
                  <p className="text-secondary font-light mb-10 line-clamp-2 leading-relaxed flex-grow text-lg">{prop.description}</p>
                  
                  <div className="flex justify-between items-end pt-10 border-t border-gray-light">
                    <div>
                      <span className="text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-1 block">Rates from</span>
                      <span className="text-2xl font-bold text-primary leading-none">R{prop.price} <span className="text-xs text-secondary font-light uppercase">/ night</span></span>
                    </div>
                    <div className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                      View details <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full bg-primary py-48 relative overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <span className="text-accent font-bold text-xs uppercase tracking-[0.5em] mb-8 block">Our Philosophy</span>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-12 tracking-tighter leading-[0.9]">ESSENTIAL <br /><span className="italic font-light">ELEGANCE</span></h2>
            <p className="text-white/60 text-xl mb-16 leading-relaxed font-light">We believe that true luxury is not about excess, but about the quality of the details. Every property in our collection is meticulously vetted to ensure a standard of excellence that transcends the ordinary.</p>
            <button className="px-12 py-5 border border-white/20 text-white font-bold text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-primary transition-all duration-300">
              Discover Our Story
            </button>
          </motion.div>
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10"
            >
              <img
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80"
                className="w-full h-full object-cover grayscale opacity-80"
                alt="Luxury Villa"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full py-48 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-32">
            <span className="text-accent font-bold text-xs uppercase tracking-[0.5em] mb-8 block">Accommodations</span>
            <h2 className="text-5xl font-bold text-primary tracking-tight">TAILORED STAYS</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Rooms', 'Apartments', 'Lodges', 'Restaurants'].map((cat, i) => (
              <motion.div
                key={cat}
                whileHover={{ backgroundColor: '#1a1a1a', color: '#ffffff' }}
                className="p-16 border border-gray-light text-center transition-all duration-500 cursor-pointer group rounded-[2rem]"
              >
                <div className="text-4xl font-light mb-8 text-accent italic">0{i+1}</div>
                <h4 className="text-2xl font-bold uppercase tracking-widest">{cat}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
