import { motion } from 'motion/react';
import { PenTool, Image as ImageIcon, Video, Layers } from 'lucide-react';

export default function DesignExpertise() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Our Design Expertise</h2>
          <p className="text-lg text-slate-600">
            Beyond standard slides, we offer a comprehensive suite of visual services to elevate your scientific communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Infographic Design */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-slate-50 p-10 border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 text-emerald-600">
              <Layers className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Infographic Design</h3>
            <p className="text-slate-600 leading-relaxed">
              We distill complex scientific data, clinical trial results, and mode-of-action pathways into clear, visually engaging infographics that your audience can instantly comprehend.
            </p>
          </motion.div>

          {/* Custom Illustrations */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl bg-slate-50 p-10 border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 text-emerald-600">
              <PenTool className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Custom Illustrations</h3>
            <p className="text-slate-600 leading-relaxed">
              Bespoke medical illustrations, anatomical drawings, and cellular representations tailored to your exact scientific narrative, ensuring accuracy and visual appeal.
            </p>
          </motion.div>

          {/* Video Production */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl bg-emerald-600 text-white p-10 shadow-lg shadow-emerald-600/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-emerald-700 opacity-90"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 text-white">
                <Video className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">Video Production</h3>
              <p className="text-emerald-50 leading-relaxed">
                Engaging motion graphics and animated presentations for congress booths, investor pitches, and digital campaigns that bring your science to life.
              </p>
            </div>
          </motion.div>

          {/* Photo Editing & Enhancement */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl bg-slate-50 p-10 border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 text-emerald-600">
              <ImageIcon className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Photo Editing & Enhancement</h3>
            <p className="text-slate-600 leading-relaxed">
              High-end retouching, color correction, and composition for clinical photography, product shots, and corporate portraits to ensure a polished, premium brand image.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
