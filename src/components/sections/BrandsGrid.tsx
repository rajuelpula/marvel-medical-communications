import { motion } from 'motion/react';

const partners = [
  { name: "Grünenthal", desc: "Pain Management Solutions" },
  { name: "Galderma", desc: "Dermatology Innovations" },
  { name: "MMM Group", desc: "Sterilization Technology" },
  { name: "Beiersdorf", desc: "Global Skin Care" },
  { name: "L’Oréal", desc: "Active Cosmetics" },
  { name: "Accuray", desc: "Radiotherapy Systems" },
  { name: "Alcon", desc: "Eye Care Products" },
  { name: "Distalmotion", desc: "Surgical Robotics" }
];

export default function BrandsGrid() {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Brands We Work With</h2>
          <p className="text-lg text-slate-400">
            Trusted by leading healthcare and life science organizations worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-800 hover:border-emerald-500/30 transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold text-slate-200 group-hover:text-white mb-2">{partner.name}</h3>
              <p className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">{partner.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
