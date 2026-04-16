import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Briefing & Discovery",
    description: "We start by understanding your scientific data, target audience, and presentation goals."
  },
  {
    number: "02",
    title: "Quote & Timeline",
    description: "You receive a transparent quote and a clear timeline for the project delivery."
  },
  {
    number: "03",
    title: "Mockup Phase",
    description: "We create initial design concepts to align on the visual direction and layout."
  },
  {
    number: "04",
    title: "Rounds of Feedback",
    description: "Iterative refinement based on your feedback to ensure complete accuracy and satisfaction."
  },
  {
    number: "05",
    title: "Final Deliverables",
    description: "You receive the final, fully editable presentation files ready for your audience."
  }
];

export default function Process() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Our Streamlined Process</h2>
          <p className="text-lg text-slate-600">
            A proven methodology to transform your complex data into compelling visual narratives, efficiently and accurately.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-slate-200 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center text-2xl font-bold text-emerald-600 mb-6 group-hover:border-emerald-600 group-hover:bg-emerald-50 transition-all duration-300 shadow-sm relative">
                  {step.number}
                  {/* Active dot indicator */}
                  <div className="absolute -bottom-2 w-4 h-4 rounded-full bg-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
