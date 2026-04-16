import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Presentation, GraduationCap, Stethoscope, Users, TrendingUp, LineChart, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Process from '../components/sections/Process';
import FAQ from '../components/sections/FAQ';
import ContactSection from '../components/sections/ContactSection';

const solutions = [
  {
    id: 'congress-presentations',
    title: 'Congress and Conference Presentations',
    description: 'Capture attention and make a lasting impression at industry events. Whether you\'re delivering a keynote or presenting clinical data, our visually engaging presentations ensure your message resonates.',
    icon: Presentation
  },
  {
    id: 'medical-learning',
    title: 'Medical Learning & Training Materials',
    description: 'Equip your MSLs and internal teams with training tools that simplify complex science. From MoA videos to interactive e-learning modules, we deliver clarity and impact.',
    icon: GraduationCap
  },
  {
    id: 'medical-affairs',
    title: 'Medical Affairs & Medical Communication',
    description: 'Effectively communicate science with tailored visuals. From engaging slide decks for KOLs to clear MoA videos and patient education materials, we support medical teams.',
    icon: Stethoscope
  },
  {
    id: 'internal-communication',
    title: 'Internal Communication Documents',
    description: 'Align your teams with polished internal communications. Whether for leadership updates or cross-departmental training, our presentations keep everyone on the same page.',
    icon: Users
  },
  {
    id: 'sales-marketing',
    title: 'Sales & Marketing Tools',
    description: 'Designing tools that make scientific and technical selling easier and more persuasive. Transform intricate data into visually compelling materials.',
    icon: TrendingUp
  },
  {
    id: 'investor-relations',
    title: 'Strategic and Financial Presentations',
    description: 'Win over investors and stakeholders with data-driven, visually impactful presentations that convey strategy and build confidence.',
    icon: LineChart
  }
];

export default function SolutionsOverview() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Hero Section */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6"
          >
            Tailored Presentations for All Your Needs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            From engaging conference presentations to strategic investor decks, Marvel Medical Communications offers comprehensive solutions to help you communicate effectively.
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={solution.id}
                  layoutId={`solution-card-${solution.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/solutions/${solution.id}`} className="block h-full">
                    <Card className="h-full border-slate-200 bg-white hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300 group flex flex-col">
                      <CardHeader>
                        <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-7 h-7" />
                        </div>
                        <CardTitle className="text-xl text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                          {solution.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col justify-between">
                        <p className="text-slate-600 mb-6 leading-relaxed">
                          {solution.description}
                        </p>
                        <div className="flex items-center text-emerald-600 font-medium mt-auto">
                          Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Process />
      <FAQ />
      <ContactSection />
    </div>
  );
}
