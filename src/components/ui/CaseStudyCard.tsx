import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export interface CaseStudy {
  client: string;
  industry: string;
  title: string;
  description: string;
  image: string;
  span: string;
}

interface CaseStudyCardProps {
  item: CaseStudy;
  index: number;
  onClick: () => void;
}

export function CaseStudyCard({ item, index, onClick }: CaseStudyCardProps) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-3xl bg-slate-100 cursor-pointer block w-full text-left focus:outline-none focus:ring-4 focus:ring-emerald-500 focus:ring-offset-2 ${item.span}`}
      onClick={onClick}
    >
      <img 
        src={item.image} 
        alt={item.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 bg-emerald-600/80 backdrop-blur-md px-3 py-1 rounded-full">
              {item.industry}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{item.client}</h3>
          <p className="text-slate-300 text-sm mb-4 line-clamp-2">
            <span className="font-semibold text-white">{item.title}:</span> {item.description}
          </p>
          
          <span className="flex items-center gap-2 text-emerald-400 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 group-focus:opacity-100">
            View Project <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
