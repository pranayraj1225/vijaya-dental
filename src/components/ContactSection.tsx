import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl text-center mb-16">Clinic Environment</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, i) => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-brand-50">
              <img src={src} alt="Vijaya Dental Clinic Facility" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section className="py-24 bg-brand-50 border-y border-brand-100/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="max-w-lg">
            <h2 className="text-4xl lg:text-5xl mb-8">Visit Vijaya Dental Clinic in Chinthal</h2>
            
            <div className="space-y-8 mb-10">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <MapPin className="w-6 h-6 text-brand-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1 font-display">Address</h4>
                  <p className="text-charcoal/80 leading-relaxed">
                    Padma Nagar Phase II Lane,<br />
                    Chinthal, Quthbullapur,<br />
                    Hyderabad, Telangana 500054
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Phone className="w-6 h-6 text-brand-700" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1 font-display">Phone</h4>
                  <a href="tel:09032448278" className="text-brand-700 font-medium hover:text-brand-900 text-lg">090324 48278</a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://maps.google.com/?q=Vijaya+Dental+Clinic+Chinthal+Hyderabad" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-brand-800 text-white px-8 py-3.5 rounded-full font-medium hover:bg-brand-900 transition-colors"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </a>
              <a 
                href="tel:09032448278" 
                className="flex items-center justify-center bg-white text-brand-900 border border-gray-200 px-8 py-3.5 rounded-full font-medium hover:border-brand-700 transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Clinic
              </a>
            </div>
          </div>

          <div className="bg-white p-2 rounded-3xl shadow-sm border border-brand-100 h-[400px] w-full flex items-center justify-center">
            {/* Map Placeholder - Replace with actual Google Maps embed iframe when verified */}
            <div className="w-full h-full bg-brand-50 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-brand-100/50">
              <MapPin className="w-12 h-12 text-brand-300 mb-4" />
              <h3 className="font-display font-medium text-brand-900 text-lg mb-2">Vijaya Dental Clinic</h3>
              <p className="text-sm text-charcoal/60">Chinthal, Hyderabad</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-white" id="book">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl mb-4">Book Your Dental Appointment</h2>
          <p className="text-lg text-charcoal/70">
            Take the first step toward better dental care. Send us your details and the clinic can contact you to confirm your appointment.
          </p>
        </div>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-brand-50 p-10 rounded-3xl text-center border border-brand-100"
          >
            <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-700">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-display text-2xl font-semibold mb-3">Thank you!</h3>
            <p className="text-charcoal/70">
              Your appointment request has been received. The clinic will contact you to confirm the details.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-8 text-sm font-semibold text-brand-700 uppercase tracking-wider hover:text-brand-900"
            >
              Book Another Appointment
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-surface p-8 lg:p-12 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-900">Full Name</label>
                <input required type="text" className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-900">Phone Number</label>
                <input required type="tel" className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors" placeholder="090324 48278" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-900">Preferred Date (Optional)</label>
                <input type="date" className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors text-charcoal/80" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand-900">Patient Type</label>
                <select className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors text-charcoal/80 appearance-none">
                  <option>Adult</option>
                  <option>Child</option>
                  <option>Family</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-900">Reason for Visit</label>
              <select className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors text-charcoal/80 appearance-none">
                <option>Dental Check-up</option>
                <option>Dental Cavity</option>
                <option>Root Canal</option>
                <option>Child Dental Care</option>
                <option>Tooth Problem</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-900">Message (Optional)</label>
              <textarea rows={4} className="w-full bg-white px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-700 focus:ring-1 focus:ring-brand-700 transition-colors resize-none" placeholder="How can we help you?"></textarea>
            </div>

            <button type="submit" className="w-full bg-brand-800 text-white px-8 py-4 rounded-xl font-medium hover:bg-brand-900 transition-colors mt-4">
              Request Appointment
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-brand-900 overflow-hidden text-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="font-display text-4xl lg:text-6xl text-white mb-6">Give Your Smile the Care It Deserves.</h2>
        <p className="text-xl text-brand-100/90 mb-12 font-medium">
          Professional dental care with a patient-friendly approach in Chinthal, Hyderabad.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="#book"
            className="bg-white text-brand-900 px-8 py-4 rounded-full font-medium hover:bg-brand-50 transition-colors shadow-xl"
          >
            Book an Appointment
          </a>
          <a 
            href="tel:09032448278"
            className="bg-transparent text-white border border-white/30 px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors"
          >
            Call 090324 48278
          </a>
        </div>
      </div>
    </section>
  );
}
