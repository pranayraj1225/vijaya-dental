import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    { title: "Patient-Friendly Doctor", desc: "Patients consistently highlight the friendly and approachable nature of the doctor." },
    { title: "Clear Explanations", desc: "Patients appreciate having their dental problems explained patiently." },
    { title: "Child-Friendly Care", desc: "Reviews specifically mention positive experiences with children's dental treatment." },
    { title: "Personalized Attention", desc: "Treatment is approached with individual patient needs in mind." },
    { title: "Positive Treatment Experiences", desc: "Patients have shared positive experiences regarding their treatment." },
    { title: "Reasonable Cost", desc: "Some reviews specifically mention reasonable treatment costs." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl lg:text-5xl text-center mb-16">Why Patients Choose Vijaya Dental Clinic</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <div key={i} className="p-8 rounded-2xl bg-surface border border-gray-100 hover:border-brand-100 transition-colors">
              <h3 className="font-display text-xl font-semibold mb-3 text-brand-900">{reason.title}</h3>
              <p className="text-charcoal/70 leading-relaxed text-sm">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  const reviews = [
    {
      text: "Dr. Sangeetha garu treated my son for dental cavities with great care and patience. She is very friendly with kids and made my child feel comfortable. The treatment was smooth and we are very satisfied. Highly recommended for Vijaya Dental Clinic.",
      author: "Chiruvolu Divyasree"
    },
    {
      text: "Hello everyone Dr Sangeetha mam is very helpful, experienced. He explains the problem of yours very patiently and treats it very well.",
      author: "Sunitha Gongalreddy"
    },
    {
      text: "My kid is of 2years old had teeth broken many doctors said it is difficulty to handle 2years kid but Dr Sangeetha treated him well and had root canal and tooth implantation, now we are very happy to see his smile beautiful thank you so much mam",
      author: "Kalyani Talluri"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-brand-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-4 flex flex-col justify-center">
            <h2 className="text-4xl lg:text-5xl mb-6">Trusted by Patients in Chinthal</h2>
            <p className="text-brand-100/80 mb-10">
              Real experiences shared by patients of Vijaya Dental Clinic.
            </p>
            
            <div className="bg-brand-800 p-8 rounded-2xl border border-brand-700">
              <div className="flex items-end space-x-3 mb-2">
                <span className="text-5xl font-display font-semibold">4.7</span>
                <div className="flex text-brand-100 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : 'fill-current opacity-50'}`} />)}
                </div>
              </div>
              <p className="text-brand-50 font-medium mb-6">Google Rating • 27 Reviews</p>
              
              <div className="space-y-3">
                {['Patient-Friendly Doctor', 'Clear Explanations', 'Good Treatment'].map((theme, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-t border-brand-700/50 pt-3">
                    <span className="text-brand-100/90">{theme}</span>
                    <div className="flex text-brand-100/50">
                      {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6 items-start">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`bg-white text-charcoal p-8 rounded-2xl shadow-xl ${i === 2 ? 'sm:col-span-2 md:col-span-1 lg:col-span-2 xl:col-span-1' : ''}`}
              >
                <div className="flex text-brand-700 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-display text-lg leading-relaxed mb-6 italic">"{review.text}"</p>
                <p className="font-semibold text-sm uppercase tracking-wider text-brand-900">— {review.author}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}

export function PatientJourney() {
  const steps = [
    { num: "01", title: "Book", desc: "Schedule your visit." },
    { num: "02", title: "Consult", desc: "Discuss your dental concerns." },
    { num: "03", title: "Understand", desc: "Receive clear explanations." },
    { num: "04", title: "Treat", desc: "Proceed with the recommended treatment." },
    { num: "05", title: "Follow Up", desc: "Receive appropriate guidance after treatment." }
  ];

  return (
    <section className="py-24 bg-surface border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl text-center mb-16">Your Patient Journey</h2>
        
        <div className="flex flex-col md:flex-row justify-between relative max-w-5xl mx-auto">
          <div className="hidden md:block absolute top-6 left-10 right-10 h-px bg-brand-200"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-row md:flex-col items-center md:text-center mb-8 md:mb-0 px-2 group">
              <div className="w-12 h-12 bg-white border-2 border-brand-100 rounded-full flex items-center justify-center font-display font-semibold text-brand-700 mb-0 md:mb-6 mr-6 md:mr-0 group-hover:border-brand-700 transition-colors shadow-sm">
                {step.num}
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg mb-1">{step.title}</h4>
                <p className="text-sm text-charcoal/70">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
