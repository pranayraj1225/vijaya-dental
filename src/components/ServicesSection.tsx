import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, 
  SmilePlus, 
  Sparkles, 
  Baby, 
  ClipboardPlus,
  ShieldCheck,
  Check
} from 'lucide-react';

export function Treatments() {
  const treatments = [
    { name: "Dental Cavities", desc: "Professional care for dental cavities with clear explanations and personalized treatment planning.", icon: ShieldCheck },
    { name: "Root Canal Treatment", desc: "Careful root canal treatment with clear communication throughout the treatment process.", icon: Stethoscope },
    { name: "Children's Dental Care", desc: "Patient-focused dental care designed to help children feel comfortable during their visit.", icon: Baby },
    { name: "General Dental Care", desc: "Comprehensive examinations and routine dental health maintenance.", icon: ClipboardPlus },
    { name: "Teeth Cleaning", desc: "Professional scaling and cleaning to maintain optimal oral hygiene.", icon: Sparkles },
    { name: "Dental Fillings", desc: "Restorative treatment for damaged or decayed teeth.", icon: SmilePlus },
    { name: "Dental Check-ups", desc: "Thorough assessments to catch and prevent future dental issues.", icon: ClipboardPlus },
    { name: "Preventive Dentistry", desc: "Guidance and care to protect teeth from decay and disease.", icon: ShieldCheck },
  ];

  return (
    <section className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6">Comprehensive Dental Care</h2>
          <p className="text-lg text-charcoal/70 max-w-2xl">
            Professional treatments guided by a commitment to clear communication and personalized patient care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-100 hover:shadow-lg hover:shadow-brand-900/5 transition-all group flex flex-col h-full"
            >
              <div className="w-12 h-12 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-700 group-hover:text-white transition-colors">
                <treatment.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{treatment.name}</h3>
              <p className="text-sm text-charcoal/70 mb-6 flex-grow leading-relaxed">{treatment.desc}</p>
              <a href="#contact" className="text-sm font-semibold text-brand-700 uppercase tracking-wide hover:text-brand-900">
                Book Consultation →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RootCanalFocus() {
  return (
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl mb-6">Root Canal Treatment With Clear Guidance</h2>
          <p className="text-lg text-charcoal/70">
            Root canal treatment is specifically mentioned in patient reviews. The website should emphasize understanding, communication and personalized treatment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-brand-100"></div>

          {[
            { num: "01", title: "Consultation", desc: "Understand the dental concern with a thorough evaluation." },
            { num: "02", title: "Treatment Planning", desc: "Discuss the recommended treatment and steps involved clearly." },
            { num: "03", title: "Treatment", desc: "Receive professional dental care and follow-up guidance." }
          ].map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center px-4">
              <div className="w-24 h-24 bg-surface border-4 border-white shadow-sm rounded-full flex items-center justify-center mb-6">
                <span className="font-display text-3xl font-semibold text-brand-700">{step.num}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">{step.title}</h3>
              <p className="text-charcoal/70">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="#contact" className="inline-block bg-brand-800 text-white px-8 py-4 rounded-full font-medium hover:bg-brand-900 transition-colors">
            Discuss Root Canal Treatment
          </a>
        </div>
      </div>
    </section>
  );
}

export function PatientFriendly() {
  return (
    <section className="py-24 lg:py-32 bg-brand-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-5xl mb-12">A Dentist Who Takes the Time to Explain</h2>
        
        <figure className="max-w-3xl mx-auto mb-16">
          <blockquote className="font-display text-2xl lg:text-4xl leading-snug text-brand-900 mb-8 italic">
            "He explains the problem of yours very patiently and treats it very well."
          </blockquote>
          <figcaption className="text-sm font-semibold text-brand-700 uppercase tracking-widest">
            — Patient Review Theme
          </figcaption>
        </figure>
        
        <p className="text-lg text-charcoal/80 max-w-2xl mx-auto mb-16">
          Patients appreciate the clinic's patient-friendly approach and the time taken to explain dental concerns clearly.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          {[
            { title: "Listens", desc: "Takes time to understand the patient's concern." },
            { title: "Explains", desc: "Provides clear and patient explanations." },
            { title: "Treats", desc: "Provides professional treatment based on the patient's needs." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-brand-100/50">
              <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-4 h-4 text-brand-800" />
              </div>
              <h4 className="font-display text-xl font-semibold mb-2">{item.title}</h4>
              <p className="text-charcoal/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
