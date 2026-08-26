import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, Heart, Shield, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center space-x-2 bg-brand-50 px-4 py-2 rounded-full mb-8 border border-brand-100">
            <Star className="w-4 h-4 text-brand-700 fill-brand-700" />
            <span className="text-sm font-medium text-brand-800">4.7 Google Rating (27 Reviews)</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl leading-[1.1] mb-6">
            Compassionate Dental Care for Every Smile.
          </h1>
          
          <p className="text-lg lg:text-xl text-charcoal/80 mb-10 max-w-lg">
            Professional dental care in Chinthal with patient-friendly treatment, clear explanations and personalized attention.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a 
              href="#contact"
              className="bg-brand-800 text-white px-8 py-4 rounded-full text-center font-medium hover:bg-brand-900 transition-colors shadow-lg shadow-brand-800/20"
            >
              Book an Appointment
            </a>
            <a 
              href="tel:09032448278"
              className="bg-white text-brand-900 border border-gray-200 px-8 py-4 rounded-full text-center font-medium hover:border-brand-700 transition-colors"
            >
              Call 090324 48278
            </a>
          </div>
          
          <div className="flex items-center space-x-3 text-sm text-charcoal/60 font-medium">
            <Shield className="w-5 h-5 text-brand-700" />
            <span>Clear guidance. Gentle care. A comfortable dental experience.</span>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative min-h-[450px] md:min-h-[500px] lg:min-h-[650px] rounded-[2rem] overflow-hidden bg-brand-50 w-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2000" 
            alt="Friendly dentist consulting with a patient" 
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/40 to-transparent"></div>
          
          {/* Trust Cards */}
          <div className="hidden sm:grid absolute bottom-8 left-8 right-8 grid-cols-2 gap-4">
            <div className="bg-white/95 backdrop-blur shadow-sm p-4 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-2 mb-1">
                <Heart className="w-5 h-5 text-brand-700 fill-brand-700" />
                <span className="font-display font-semibold text-brand-900">Patient-Friendly</span>
              </div>
              <p className="text-xs text-charcoal/70 font-medium">Comfortable Dental Care</p>
            </div>
            <div className="bg-white/95 backdrop-blur shadow-sm p-4 rounded-2xl border border-white/20">
              <div className="flex items-center space-x-2 mb-1">
                <Star className="w-5 h-5 text-brand-700 fill-brand-700" />
                <span className="font-display font-semibold text-brand-900">Family & Children</span>
              </div>
              <p className="text-xs text-charcoal/70 font-medium">Specialized gentle care</p>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    { icon: <Star className="w-6 h-6 fill-brand-700" />, title: "4.7 ★", subtitle: "Google Rating" },
    { icon: <MessageSquare className="w-6 h-6" />, title: "27", subtitle: "Google Reviews" },
    { icon: <Heart className="w-6 h-6" />, title: "Patient-Friendly", subtitle: "Approach" },
    { icon: <MapPin className="w-6 h-6" />, title: "Chinthal", subtitle: "Hyderabad" },
  ];

  return (
    <div className="bg-brand-900 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-brand-800/50">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`flex flex-col items-center text-center ${i % 2 !== 0 ? 'pl-4' : ''} ${i > 0 ? 'md:pl-8' : ''}`}
            >
              <div className="text-brand-100 mb-3">{item.icon}</div>
              <h3 className="text-white font-display text-xl lg:text-2xl font-semibold mb-1">{item.title}</h3>
              <p className="text-brand-100/70 text-sm font-medium">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
