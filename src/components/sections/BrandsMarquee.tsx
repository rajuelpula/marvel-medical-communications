import { motion } from 'motion/react';

const brands = [
  "Grünenthal",
  "Galderma",
  "MMM Group",
  "Beiersdorf",
  "L’Oréal",
  "Accuray",
  "Alcon",
  "Distalmotion"
];

export default function BrandsMarquee() {
  return (
    <section className="py-12 border-y border-border bg-slate-50/50 dark:bg-slate-900/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Trusted by leading healthcare & life science brands
        </p>
      </div>
      
      <div className="relative flex w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent"></div>
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent"></div>
        
        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
        >
          {/* Double the array for seamless looping */}
          {[...brands, ...brands].map((brand, index) => (
            <div 
              key={index} 
              className="mx-8 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <span className="text-2xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                {brand}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
