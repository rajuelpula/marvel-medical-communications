import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Presentation, GraduationCap, Stethoscope, Users, TrendingUp, LineChart, CheckCircle2 } from 'lucide-react';
import Process from '../components/sections/Process';
import FAQ from '../components/sections/FAQ';
import ContactSection from '../components/sections/ContactSection';
import SolutionsBanner from '../components/sections/SolutionsBanner';

const solutionsData: Record<string, any> = {
  'congress-presentations': {
    title: 'Congress and Conference Presentations',
    description: 'Capture attention and make a lasting impression at industry events. Whether you\'re delivering a keynote or presenting clinical data, our visually engaging presentations ensure your message resonates.',
    icon: Presentation,
    focusAreas: [
      { title: 'Keynote Design', desc: 'High-impact visuals for main stage presentations.' },
      { title: 'Scientific Posters', desc: 'Clear, readable, and engaging digital and print posters.' },
      { title: 'Live Presentation Polish', desc: 'Refining flow and animations for seamless live delivery.' }
    ]
  },
  'medical-learning': {
    title: 'Medical Learning & Training Materials',
    description: 'Equip your MSLs and internal teams with training tools that simplify complex science. From MoA videos to interactive e-learning modules, we deliver clarity and impact.',
    icon: GraduationCap,
    focusAreas: [
      { title: 'eLearning Modules', desc: 'LMS optimization and interactive quizzes for better retention.' },
      { title: 'Masterclasses', desc: 'Flipped classroom approach materials for advanced training.' }
    ]
  },
  'medical-affairs': {
    title: 'Medical Affairs & Medical Communication',
    description: 'Effectively communicate science with tailored visuals. From engaging slide decks for KOLs to clear MoA videos and patient education materials, we support medical teams.',
    icon: Stethoscope,
    focusAreas: [
      { title: 'Comprehensive Slide Decks', desc: 'Clinical studies and KOL decks designed for peer-to-peer engagement.' },
      { title: 'Medical Animations', desc: 'MoA and Pathophysiology visualized through high-end 3D and 2D animation.' }
    ]
  },
  'internal-communication': {
    title: 'Internal Communication Documents',
    description: 'Align your teams with polished internal communications. Whether for leadership updates or cross-departmental training, our presentations keep everyone on the same page.',
    icon: Users,
    focusAreas: [
      { title: 'Strategic Reports', desc: 'Townhalls and Change Management presentations.' },
      { title: 'Team Resources', desc: 'Handbooks, Job Aids, and internal training guides.' }
    ]
  },
  'sales-marketing': {
    title: 'Sales & Marketing Tools',
    description: 'Designing tools that make scientific and technical selling easier and more persuasive. Transform intricate data into visually compelling materials.',
    icon: TrendingUp,
    focusAreas: [
      { title: 'Sales Presentations & Pitch Decks', desc: 'Persuasive narratives that highlight product benefits and clinical efficacy.' },
      { title: 'Marketing Campaign Collaterals', desc: 'Brochures, Social Media assets, and digital campaign materials.' },
      { title: 'Interactive Engagement Tools', desc: 'eDetailing and Product Demos for field forces.' }
    ]
  },
  'investor-relations': {
    title: 'Strategic and Financial Presentations',
    description: 'Win over investors and stakeholders with data-driven, visually impactful presentations that convey strategy and build confidence.',
    icon: LineChart,
    focusAreas: [
      { title: 'Investor Decks', desc: 'Clear communication of pipeline, milestones, and market opportunity.' },
      { title: 'Quarterly Results', desc: 'Financial data visualization that tells a compelling story.' },
      { title: 'Fundraising Presentations', desc: 'Pitch decks designed to secure series funding and partnerships.' }
    ]
  }
};

const getSolutionImage = (id: string) => {
  const map: Record<string, string> = {
    'medical-affairs': '/images/pharmaceutical_bg.png',
    'sales-marketing': '/images/loreal_bg.png',
    'medical-learning': '/images/biotechnology_bg.png',
    'internal-communication': '/images/galderma_bg.png',
    'congress-presentations': '/images/blog_virtual_congress.png',
    'investor-relations': '/images/accuray_bg.png'
  };
  return map[id] || '/images/premium_medical_abstract.png';
};

export default function SolutionDetail() {
  const { id } = useParams<{ id: string }>();
  
  if (!id || !solutionsData[id]) {
    return <Navigate to="/solutions" replace />;
  }

  const data = solutionsData[id];
  const Icon = data.icon;

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Hero Section */}
      <section className="py-24 bg-white border-b border-slate-200 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 rounded-bl-[100px] -z-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              layoutId={`solution-card-${id}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 px-3 py-1 text-sm font-medium text-emerald-700 mb-8">
                <Icon className="w-4 h-4 mr-2" />
                Solutions
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6 leading-tight">
                {data.title}
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                {data.description}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              {/* Mockup Frame */}
              <div className="rounded-2xl border border-slate-200 bg-white shadow-2xl p-2 relative z-10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-slate-100 rounded-xl overflow-hidden aspect-video relative flex items-center justify-center">
                  <img 
                    src={getSolutionImage(id)} 
                    alt={data.title} 
                    className="w-full h-full object-cover opacity-80 mix-blend-multiply"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full font-semibold text-slate-800 shadow-lg flex items-center gap-2">
                       <Icon className="w-5 h-5 text-emerald-600" />
                       Presentation Preview
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-100 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Dive Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Focus Areas</h2>
            <p className="text-lg text-slate-600">
              Specific deliverables and expertise within {data.title.toLowerCase()}.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.focusAreas.map((area: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 flex items-start gap-4"
              >
                <div className="mt-1 shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{area.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{area.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Sections */}
      <SolutionsBanner />
      <Process />
      <FAQ />
      <ContactSection />
    </div>
  );
}
