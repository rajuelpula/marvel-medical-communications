import { motion } from 'motion/react';
import { Pill, Dna, Stethoscope, Sparkles, Dog, Heart } from 'lucide-react';

const industries = [
  {
    title: "Pharmaceutical",
    icon: Pill,
    description: "Clear communication of clinical trial data, mode of action, and drug efficacy for healthcare professionals.",
    span: "md:col-span-2 md:row-span-2",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Biotechnology",
    icon: Dna,
    description: "Visualizing complex biological processes, genetic research, and innovative therapeutic approaches.",
    span: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Medical Equipment",
    icon: Stethoscope,
    description: "Highlighting device features, surgical techniques, and patient outcomes with precision.",
    span: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Personal Care",
    icon: Sparkles,
    description: "Translating dermatological science and ingredient efficacy into appealing consumer and B2B presentations.",
    span: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Animal Health",
    icon: Dog,
    description: "Tailored visual solutions for veterinary pharmaceuticals, nutrition, and care products.",
    span: "md:col-span-1 md:row-span-1",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80"
  }
];

export default function IndustryFocus() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Industries We Serve</h2>
          <p className="text-lg text-slate-600">
            We understand the unique language, compliance requirements, and visual standards of the life sciences sector.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto auto-rows-[200px]">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${industry.span} rounded-3xl p-6 md:p-8 border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-end group relative overflow-hidden`}
              >
                <img 
                  src={industry.image} 
                  alt={industry.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                
                <div className="relative z-10">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 md:mb-4 text-white group-hover:bg-emerald-500 transition-all duration-300">
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">{industry.title}</h3>
                  <p className="text-slate-200 text-xs md:text-sm leading-relaxed line-clamp-2 md:line-clamp-none">{industry.description}</p>
                </div>
              </motion.div>
            );
          })}
          
          {/* Amazing Team Blurb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:col-span-1 md:row-span-1 bg-slate-900 rounded-3xl p-8 border border-slate-800 flex flex-col justify-center text-white relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl"></div>
            <Heart className="w-8 h-8 text-emerald-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Amazing Team</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Our dedicated professionals bring a wealth of experience and passion to every project, ensuring your success.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
