import { motion } from 'motion/react';
import { Globe, Zap, Palette, ShieldCheck, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const features = [
  {
    title: "Industry Focused",
    icon: Target,
    description: "Tailored design solutions specifically for the healthcare and life sciences sectors, ensuring compliance and accuracy."
  },
  {
    title: "Multilingual Expertise",
    icon: Globe,
    description: "Native speakers in English, German, French, and Spanish to ensure your global reach is seamless and culturally accurate."
  },
  {
    title: "Visual Storytelling",
    icon: Palette,
    description: "Transforming dense, complex data into clear, engaging visual narratives that captivate your audience."
  },
  {
    title: "Fast Turnaround",
    icon: Zap,
    description: "Delivering high-quality presentations in less than 24 hours when needed, without compromising on quality."
  },
  {
    title: "Brand Cohesion",
    icon: ShieldCheck,
    description: "Ensuring every slide aligns perfectly with your corporate identity, guidelines, and visual standards."
  }
];

export default function ExpertiseIntro() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">Our Expertise</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            At Marvel Medical Communications, we specialize in transforming complex scientific information into compelling, visually appealing presentations that drive results for your industry. Our team of expert designers and medical writers work together to ensure your message is not only beautiful but scientifically accurate and engaging for any audience, from KOLs to investors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={index === 3 ? "lg:col-start-1 lg:col-span-1.5" : index === 4 ? "lg:col-start-2 lg:col-span-1.5" : ""}
              >
                <Card className="h-full border-slate-200 bg-slate-50 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl text-slate-900">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
