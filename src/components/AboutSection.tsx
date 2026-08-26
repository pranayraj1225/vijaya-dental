import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, UserCircle, Baby, Star } from 'lucide-react';

export function About() {
  const features = [
    {
      title: "Clear Explanations",
      desc: "Understand your dental concern and treatment options through clear, patient explanations."
    },
    {
      title: "Patient-Friendly Care",
      desc: "A warm and approachable environment designed to help patients feel comfortable."
    },
    {
      title: "Personalized Attention",
      desc: "Treatment focused on the individual needs of every patient."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl mb-6">Where Dental Care Meets Patience and Understanding</h2>
          <p className="text-lg text-charcoal/70">
            Vijaya Dental Clinic focuses on providing professional dental care in a friendly and patient-focused environment. Reviews from patients consistently highlight the doctor's patience, clear explanations, friendly approach and quality of treatment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white p-8 lg:p-10 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6 text-brand-700" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-charcoal/70">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DoctorProfile() {
  return (
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-brand-50"
          >
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=1000" 
              alt="Dr. Sangeetha at Vijaya Dental Clinic" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="max-w-xl">
            <h2 className="text-4xl lg:text-5xl mb-3">Meet Dr. Sangeetha</h2>
            <p className="text-xl text-brand-700 font-medium mb-8">Patient-Focused Dental Care</p>
            
            <p className="text-lg text-charcoal/80 mb-12">
              Patients frequently mention Dr. Sangeetha for her friendly nature, patience and ability to explain dental problems clearly. Her approachable manner helps patients and families feel more comfortable during treatment.
            </p>

            <div className="space-y-4">
              {[
                { icon: UserCircle, text: "Patient & Approachable" },
                { icon: MessageCircle, text: "Clear Explanations" },
                { icon: Baby, text: "Child-Friendly Approach" }
              ].map((trust, i) => (
                <div key={i} className="flex items-center space-x-4 bg-brand-50 px-6 py-4 rounded-xl border border-brand-100/50">
                  <trust.icon className="w-6 h-6 text-brand-700" />
                  <span className="font-display font-semibold text-brand-900 tracking-wide uppercase text-sm">{trust.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChildrenDentistry() {
  return (
    <section className="py-24 lg:py-32 bg-brand-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="max-w-xl lg:order-2">
          <div className="inline-flex items-center space-x-2 bg-brand-800 px-4 py-2 rounded-full mb-8">
            <Baby className="w-4 h-4 text-brand-100" />
            <span className="text-sm font-medium text-brand-50 uppercase tracking-wider">Pediatric Focus</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl mb-6 text-white">Special Care for Little Smiles</h2>
          <p className="text-lg text-brand-100/80 mb-12">
            Children can feel nervous about dental visits. Vijaya Dental Clinic is appreciated by parents for its patient and friendly approach toward young children.
          </p>

          <div className="space-y-8 mb-12">
            {[
              { title: "Patient With Children", desc: "A calm and patient approach that helps children feel more comfortable." },
              { title: "Gentle Communication", desc: "Simple explanations designed to make children and parents feel more at ease." },
              { title: "Family-Friendly Care", desc: "Supportive dental care for children and families." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col">
                <h4 className="font-display text-xl font-semibold mb-2">{item.title}</h4>
                <p className="text-brand-100/70">{item.desc}</p>
              </div>
            ))}
          </div>

          <a 
            href="#contact"
            className="inline-block bg-brand-100 text-brand-900 px-8 py-4 rounded-full font-semibold hover:bg-white transition-colors"
          >
            Book a Child's Dental Visit
          </a>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] overflow-hidden aspect-square lg:order-1"
        >
          <img 
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=1000" 
            alt="Dentist interacting with a child patiently" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-900/20 mix-blend-multiply"></div>
          
          {/* Review Highlight Overlay */}
          <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur text-brand-900 p-6 rounded-2xl shadow-xl">
            <div className="flex text-brand-700 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="font-display font-medium text-lg leading-snug mb-3">
              "Dr. Sangeetha garu treated my son for dental cavities with great care and patience. She is very friendly with kids..."
            </p>
            <p className="text-sm font-semibold text-brand-700 uppercase tracking-wider">— Chiruvolu Divyasree</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
