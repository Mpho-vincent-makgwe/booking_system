"use client"

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, MapPin, Bed, Bath, Wifi, Wind, Car, Coffee, Utensils, 
  Calendar, ShieldCheck, CheckCircle, ArrowLeft, Loader2, X 
} from 'lucide-react'
import { properties } from '@/lib/data'
import { createBooking } from '@/app/actions'
import Link from 'next/link'

export default function PropertyPage() {
  const params = useParams()
  const property = properties.find(p => p.id === params.id) || properties[0]
  
  const [activeImage, setActiveImage] = useState(0)
  const [isBooking, setIsBooking] = useState(false)
  const [booked, setBooked] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    guests: '1 Guest',
    name: '',
    email: ''
  })

  if (!property) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  const handleBooking = async (e) => {
    e.preventDefault()
    setIsBooking(true)
    setError('')

    const data = new FormData()
    data.append('propertyId', property.id)
    data.append('startDate', formData.startDate)
    data.append('endDate', formData.endDate)
    data.append('customerName', formData.name)
    data.append('customerEmail', formData.email)

    try {
      const res = await createBooking(data)
      if (res.success) {
        setBooked(true)
      } else {
        setError(res.message || 'Something went wrong')
      }
    } catch (err) {
      setError('Failed to connect to service')
    } finally {
      setIsBooking(false)
    }
  }

  return (
    <main className="pt-48 pb-32 px-10 max-w-7xl mx-auto bg-bg">
      {/* Back Button */}
      <Link href="/" className="inline-flex items-center gap-4 text-secondary/40 hover:text-accent mb-20 transition-all hover:-translate-x-2 group">
        <ArrowLeft className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
        <span className="font-bold text-[10px] uppercase tracking-[0.4em]">Back to Collection</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
        {/* Left Column: Media & Details */}
        <div className="lg:col-span-8 space-y-24">
          {/* Gallery */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="relative aspect-[16/10] rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/5 border border-gray-light"
            >
              <img 
                src={property.images[activeImage]} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-3 gap-10">
              {property.images.map((img, idx) => (
                <motion.button 
                  key={idx}
                  whileHover={{ y: -5 }}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-video rounded-[2rem] overflow-hidden border transition-all duration-700 ${activeImage === idx ? 'border-accent shadow-xl' : 'border-gray-light opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Header Info */}
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="flex-grow">
                <span className="text-accent font-bold text-[10px] uppercase tracking-[0.5em] mb-6 block">{property.category}</span>
                <h1 className="text-6xl md:text-8xl font-bold text-primary tracking-tighter mb-10 leading-[0.85] italic">
                  {property.title.split(' ')[0]} <br />
                  <span className="not-italic font-bold">{property.title.split(' ').slice(1).join(' ')}</span>
                </h1>
                <div className="flex items-center gap-4 text-secondary/60">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span className="text-xl font-light tracking-wide">{property.location}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-white px-10 py-6 rounded-full border border-gray-light shadow-sm">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="text-2xl font-bold text-primary">{property.rating}</span>
                <span className="text-secondary/30 font-bold text-[10px] uppercase tracking-widest border-l border-gray-light pl-4">Expert Rating</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-16 py-16 border-y border-gray-light">
              {[
                { label: 'Living Space', value: `${property.beds} Bedrooms`, icon: Bed },
                { label: 'Experience', value: `${property.baths} Bathrooms`, icon: Bath },
                { label: 'Vintek Status', value: 'Elite Verified', icon: ShieldCheck, color: 'text-accent' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-8">
                  <div className="w-14 h-14 rounded-2xl bg-gray-light flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6 font-light" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-secondary/40 uppercase tracking-[0.3em] mb-1">{item.label}</p>
                    <p className={`font-bold text-xl tracking-tight ${item.color || 'text-primary'}`}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-16 rounded-[4rem] border border-gray-light relative overflow-hidden">
            <h2 className="text-2xl font-bold text-primary mb-10 tracking-widest uppercase text-[10px]">The Narrative</h2>
            <p className="text-secondary/70 leading-[2.2] text-xl font-light tracking-wide">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div className="space-y-16">
            <h2 className="text-[10px] font-bold text-primary tracking-[0.5em] uppercase">Signature Amenities</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: 'Connectivity', icon: Wifi },
                { label: 'Climate', icon: Wind },
                { label: 'Private Valet', icon: Car },
                { label: 'Artisan Barista', icon: Coffee },
                { label: 'Gourmet Kitchen', icon: Utensils },
                { label: 'Elite Security', icon: ShieldCheck },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex flex-col gap-8 p-12 rounded-[2.5rem] bg-white border border-gray-light transition-all duration-500 hover:border-accent hover:shadow-xl group"
                >
                  <item.icon className="w-8 h-8 text-primary font-light transition-colors group-hover:text-accent" />
                  <span className="font-bold text-primary uppercase text-[10px] tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Booking Card */}
        <div className="lg:col-span-4 mt-20 lg:mt-0">
          <div className="sticky top-48">
            <AnimatePresence mode="wait">
              {!booked ? (
                <motion.div 
                  key="booking-form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-primary rounded-[4rem] p-16 shadow-2xl relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-16">
                      <div>
                        <span className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-3 block">Per Night Selection</span>
                        <div className="flex items-end gap-3">
                          <span className="text-5xl font-bold text-white tracking-tighter leading-none">R{property.price}</span>
                          <span className="text-white/30 font-bold text-[10px] uppercase mb-1 tracking-widest">ZAR</span>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleBooking} className="space-y-6">
                      <div className="grid grid-cols-1 gap-4">
                        <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 focus-within:border-accent transition-all">
                          <label className="text-[9px] uppercase font-bold text-accent mb-3 block tracking-[0.2em]">Check-in / Check-out</label>
                          <div className="flex gap-4">
                             <input 
                              type="date" 
                              required
                              value={formData.startDate}
                              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                              className="bg-transparent w-full text-white font-medium outline-none cursor-pointer text-sm [color-scheme:dark]" 
                            />
                             <input 
                              type="date" 
                              required
                              value={formData.endDate}
                              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                              className="bg-transparent w-full text-white font-medium outline-none cursor-pointer text-sm [color-scheme:dark]" 
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 focus-within:border-accent transition-all">
                        <label className="text-[9px] uppercase font-bold text-accent mb-3 block tracking-[0.2em]">Full Legal Name</label>
                        <input 
                          type="text" 
                          placeholder="Your official identity"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="bg-transparent w-full text-white font-medium outline-none text-lg placeholder:text-white/10" 
                        />
                      </div>

                      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 focus-within:border-accent transition-all">
                        <label className="text-[9px] uppercase font-bold text-accent mb-3 block tracking-[0.2em]">Email Address</label>
                        <input 
                          type="email" 
                          placeholder="concierge@luxury.com"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="bg-transparent w-full text-white font-medium outline-none text-lg placeholder:text-white/10" 
                        />
                      </div>

                      {error && (
                        <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest p-4 bg-red-400/5 rounded-xl border border-red-400/20">
                          {error}
                        </p>
                      )}

                      <button 
                        disabled={isBooking}
                        className="w-full bg-accent hover:bg-white text-primary disabled:bg-white/10 py-8 rounded-full font-bold text-sm uppercase tracking-[0.4em] transition-all duration-500 mt-10 active:scale-95 flex items-center justify-center gap-4"
                      >
                        {isBooking ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          "Initiate Reservation"
                        )}
                      </button>
                    </form>

                    <div className="mt-16 pt-12 border-t border-white/5 space-y-6">
                      <div className="flex justify-between items-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
                        <span>Stay Duration (1 Night)</span>
                        <span className="text-white/60">R{property.price}</span>
                      </div>
                      <div className="flex justify-between items-center pt-8 border-t border-white/5">
                        <span className="text-accent text-[10px] font-bold uppercase tracking-[0.5em]">Total Commitment</span>
                        <span className="text-white text-3xl font-bold tracking-tighter">R{property.price}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-accent rounded-[4rem] p-20 text-center text-primary shadow-2xl"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-12 shadow-xl"
                  >
                    <CheckCircle className="w-10 h-10 text-accent" />
                  </motion.div>
                  <h3 className="text-4xl font-bold mb-8 tracking-tighter italic">Reserved.</h3>
                  <p className="text-primary/70 font-medium mb-16 leading-relaxed text-lg tracking-wide">
                    Your request for <strong>{property.title}</strong> has been secured. Our concierge will verify your selection shortly.
                  </p>
                  <button 
                    onClick={() => setBooked(false)}
                    className="w-full bg-primary text-white px-10 py-6 rounded-full font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-primary/90 transition-all"
                  >
                    Acknowledged
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  )
}
