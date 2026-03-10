"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Search, Calendar, User, Phone } from 'lucide-react'
import Link from 'next/link'

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Properties', href: '#properties', icon: Search },
  { name: 'Bookings', href: '#bookings', icon: Calendar },
  { name: 'Contact', href: '#contact', icon: Phone },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-bg/90 backdrop-blur-xl shadow-sm py-4 border-b border-gray-light' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-10 md:px-16 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="text-3xl font-bold tracking-[0.2em] text-primary group-hover:text-accent transition-colors duration-500">
            VINTEK
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`text-[10px] font-bold tracking-[0.3em] uppercase transition-all hover:text-accent ${scrolled ? 'text-primary' : 'text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <button className={`px-10 py-3.5 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] transition-all duration-500 ${scrolled ? 'bg-primary text-white hover:bg-accent hover:text-primary shadow-lg shadow-primary/5' : 'bg-white text-primary hover:bg-accent hover:text-primary'}`}>
            Reservations
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 rounded-xl transition-colors ${scrolled ? 'text-primary hover:bg-gray-light' : 'text-white hover:bg-white/10'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="md:hidden fixed inset-0 bg-bg z-40 px-10 py-24 flex flex-col items-center justify-center gap-10"
          >
            <button className="absolute top-10 right-10 text-primary" onClick={() => setIsOpen(false)}>
              <X className="w-10 h-10" />
            </button>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="w-full text-center"
              >
                <Link 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-3xl font-light text-primary hover:text-accent transition-colors py-4 italic"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="w-full bg-primary text-white py-6 rounded-full font-bold text-sm uppercase tracking-[0.3em] shadow-2xl mt-10"
            >
              Book Your Stay
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
