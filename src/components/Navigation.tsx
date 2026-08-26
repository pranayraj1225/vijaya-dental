import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Treatments', href: '#treatments' },
    { name: "Children's Dentistry", href: '#children' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-surface/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex flex-col">
          <a href="#home" className="font-display text-2xl font-semibold text-brand-900">
            Vijaya Dental Clinic
          </a>
          <span className="text-xs text-brand-700 font-medium tracking-wider uppercase">
            Chinthal • Hyderabad
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-charcoal/80 hover:text-brand-700 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center space-x-4">
          <a 
            href="tel:09032448278" 
            className="flex items-center text-sm font-medium text-brand-900 hover:text-brand-700 transition-colors"
          >
            <Phone className="w-4 h-4 mr-2" />
            090324 48278
          </a>
          <a 
            href="#contact"
            className="bg-brand-800 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-brand-900 transition-colors"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-brand-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-surface shadow-xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-brand-900 border-b border-brand-100/50 pb-4"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-4">
                <a 
                  href="tel:09032448278" 
                  className="flex items-center justify-center bg-brand-50 text-brand-900 px-6 py-3 rounded-xl font-medium border border-brand-100"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call 090324 48278
                </a>
                <a 
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center bg-brand-800 text-white px-6 py-3 rounded-xl font-medium"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-50 py-16 pb-32 sm:pb-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="font-display text-2xl text-white">Vijaya Dental Clinic</h3>
          <p className="text-brand-100/80 leading-relaxed text-sm pr-4">
            Patient-friendly dental care in Chinthal, Hyderabad. Professional treatment with clear explanations.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-semibold text-white uppercase tracking-wider text-sm">Navigation</h4>
          <nav className="flex flex-col space-y-3">
            {['Home', 'About', 'Treatments', "Children's Dentistry", 'Reviews', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase().split(' ')[0]}`} className="text-sm text-brand-100/80 hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-white uppercase tracking-wider text-sm">Contact</h4>
          <div className="flex flex-col space-y-3 text-sm text-brand-100/80">
            <a href="tel:09032448278" className="hover:text-white transition-colors">Phone: 090324 48278</a>
            <p className="leading-relaxed">
              Padma Nagar Phase II Lane,<br />
              Chinthal, Quthbullapur,<br />
              Hyderabad, Telangana 500054
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <a 
            href="#contact"
            className="inline-block bg-white text-brand-900 px-8 py-3 rounded-full text-sm font-semibold hover:bg-brand-50 transition-colors"
          >
            Book Appointment
          </a>
          <div className="flex flex-col space-y-2 text-xs text-brand-100/60">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-brand-800 text-center text-sm text-brand-100/60">
        © 2026 Vijaya Dental Clinic. All Rights Reserved.
      </div>
    </footer>
  );
}

export function MobileBottomBar() {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 flex items-stretch p-3 gap-3">
      <a 
        href="tel:09032448278"
        className="flex-1 flex items-center justify-center bg-brand-50 text-brand-900 py-3.5 rounded-xl font-medium border border-brand-100"
      >
        <Phone className="w-5 h-5 mr-2" />
        Call Now
      </a>
      <a 
        href="#contact"
        className="flex-[1.5] flex items-center justify-center bg-brand-800 text-white py-3.5 rounded-xl font-medium shadow-md shadow-brand-800/20"
      >
        Book Appointment
      </a>
    </div>
  );
}
