import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { CaseStudyCard, CaseStudy } from '../components/ui/CaseStudyCard';
import DesignExpertise from '../components/sections/DesignExpertise';
import BrandCohesionBanner from '../components/sections/BrandCohesionBanner';
import Process from '../components/sections/Process';
import ContactSection from '../components/sections/ContactSection';

const cases: CaseStudy[] = [
  {
    client: "Grünenthal",
    industry: "Pharmaceutical",
    title: "Strategic Presentation Partnership",
    description: "Focus on pain management and strategic design partnership for global communication.",
    image: "https://picsum.photos/seed/grunenthal/800/600",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    client: "Galderma",
    industry: "Personal Care",
    title: "Global Event Excellence",
    description: "Elevating global event communications for a dermatology leader.",
    image: "https://picsum.photos/seed/galderma/800/600",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    client: "MMM Group",
    industry: "Medical Equipment",
    title: "Tailored Design Support",
    description: "Polished visuals for sterile processing solutions.",
    image: "https://picsum.photos/seed/mmm/800/600",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    client: "Beiersdorf",
    industry: "Personal Care",
    title: "NIVEA Strategy Presentations",
    description: "Expert design for annual results and strategy presentations.",
    image: "https://picsum.photos/seed/beiersdorf/800/600",
    span: "md:col-span-1 md:row-span-2"
  },
  {
    client: "L’Oréal",
    industry: "Personal Care",
    title: "Effective Internal Communication",
    description: "Enhancing internal engagement with clear, professional decks.",
    image: "https://picsum.photos/seed/loreal/800/600",
    span: "md:col-span-2 md:row-span-1"
  },
  {
    client: "Accuray",
    industry: "Medical Equipment",
    title: "Consistent Communication Excellence",
    description: "Long-term partnership for strategic, financial, and sales decks.",
    image: "https://picsum.photos/seed/accuray/800/600",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    client: "Alcon",
    industry: "Medical Equipment",
    title: "Align. Inspire. Deliver.",
    description: "Support for ABP 2024 internal events and strategic transformation decks.",
    image: "https://picsum.photos/seed/alcon/800/600",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    client: "Distalmotion",
    industry: "Medical Equipment",
    title: "Elevating Every Presentation",
    description: "Professionalizing internal decks into high-impact sales and strategy tools.",
    image: "https://picsum.photos/seed/distalmotion/800/600",
    span: "md:col-span-1 md:row-span-1"
  }
];

const filters = ["All", "Pharmaceutical", "Medical Equipment", "Personal Care"];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const filteredCases = activeFilter === "All" 
    ? cases 
    : cases.filter(c => c.industry === activeFilter);

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Portfolio Hero */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6"
          >
            Our Work: Elevating Presentations for the Healthcare Industry.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            We’re proud of the work we do and the results we help our clients achieve. Explore how we’ve transformed complex scientific content into impactful visual stories for global leaders.
          </motion.p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="pt-12 pb-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300 hover:text-emerald-600'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[300px] max-w-7xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredCases.map((item, index) => (
                <CaseStudyCard 
                  key={item.client} 
                  item={item} 
                  index={index} 
                  onClick={() => setSelectedCase(item)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/95 backdrop-blur-sm"
            onClick={() => setSelectedCase(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full p-2"
              onClick={() => setSelectedCase(null)}
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl overflow-hidden max-w-5xl w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video relative bg-slate-100">
                <img 
                  src={`https://picsum.photos/seed/${selectedCase.client.toLowerCase()}-slide/1200/675`} 
                  alt={`${selectedCase.client} Slide`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-slate-900/20">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-slate-900 shadow-lg">
                    Sample Slide Mockup
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                    {selectedCase.industry}
                  </span>
                  <h3 className="text-3xl font-bold text-slate-900">{selectedCase.client}</h3>
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-2">{selectedCase.title}</h4>
                <p className="text-slate-600 text-lg leading-relaxed">{selectedCase.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Our Expertise Feature Section */}
      <DesignExpertise />

      {/* Global Sections */}
      <BrandCohesionBanner />
      <Process />
      <ContactSection />
    </div>
  );
}
