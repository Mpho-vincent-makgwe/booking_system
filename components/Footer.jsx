import React from 'react'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white text-primary pt-48 pb-20 px-10 relative overflow-hidden border-t border-gray-light">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32 relative z-10">
        {/* Brand */}
        <div className="space-y-12">
          <Link href="/" className="group">
            <div className="text-3xl font-bold tracking-[0.2em] text-primary group-hover:text-accent transition-colors duration-500 mb-2">
              VINTEK
            </div>
            <span className="text-[10px] font-bold tracking-[0.4em] text-accent uppercase">Estate Management</span>
          </Link>
          <p className="text-secondary/60 leading-relaxed font-light text-lg italic">
            "Redefining the art of living through curated excellence and timeless hospitality."
          </p>
          <div className="flex gap-8">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="text-secondary hover:text-accent transition-all duration-300">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Collections */}
        <div>
          <h4 className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-12">Collection</h4>
          <ul className="space-y-6">
            {['Signature Stays', 'Urban Retreats', 'Lodge Selection', 'Elite Dining'].map((link) => (
              <li key={link}>
                <Link href="#" className="text-secondary/50 hover:text-accent transition-all duration-300 font-medium text-sm tracking-wide">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-12">Details</h4>
          <ul className="space-y-6">
            {['Philosophy', 'Terms of Use', 'Privacy Policy', 'Concierge', 'Inquiries'].map((link) => (
              <li key={link}>
                <Link href="#" className="text-secondary/50 hover:text-accent transition-all duration-300 font-medium text-sm tracking-wide">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-12">Headquarters</h4>
          <div className="space-y-8 text-secondary/60 font-light text-sm leading-relaxed tracking-wide">
            <p className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              123 Vintek Plaza, Sandton,<br />Johannesburg, South Africa
            </p>
            <p className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-accent shrink-0" />
              +27 12 345 6789
            </p>
            <p className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-accent shrink-0" />
              concierge@vintek.co.za
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-20 border-t border-gray-light flex flex-col md:flex-row justify-between items-center gap-10">
        <p className="text-[9px] font-bold text-secondary/30 uppercase tracking-[0.5em]">© {new Date().getFullYear()} VINTEK. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-12">
           {['Archive', 'Contact', 'Legal'].map((item) => (
             <a key={item} href="#" className="text-[9px] font-bold text-secondary/30 hover:text-accent transition-colors uppercase tracking-[0.4em]">{item}</a>
           ))}
        </div>
      </div>
    </footer>
  )
}
