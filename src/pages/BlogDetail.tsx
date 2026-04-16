import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import ContactSection from '../components/sections/ContactSection';
import Newsletter from '../components/sections/Newsletter';
import { allPosts } from './Blog';

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug) {
    return <Navigate to="/blog" replace />;
  }

  const post = allPosts.find(p => p.slug === slug);
  
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Article Header */}
      <section className="pt-24 pb-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
          </Link>
          
          <div className="mb-6">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-8 line-clamp-3"
          >
            {post.title}
          </motion.h1>
          
          <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm font-medium border-y border-slate-100 py-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-600" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="aspect-video w-full rounded-3xl overflow-hidden shadow-xl"
          >
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="prose prose-lg prose-slate prose-emerald max-w-none">
            <p className="lead text-xl text-slate-600 mb-8 font-medium">{post.excerpt}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vel dictum dui. Phasellus non justo id ligula consequat pharetra vel sed diam. Quisque id interdum purus. Morbi vitae varius mi. Nunc feugiat nisi at eros vulputate, sed consequat purus dapibus.</p>
            <h2>The Changing Landscape</h2>
            <p>Aenean ut lorem nec purus rhoncus lacinia. Duis sit amet ipsum eu neque ultrices tincidunt in ut urna. Suspendisse potenti. Integer fermentum leo mauris, sit amet eleifend ligula egestas eget.</p>
            <ul>
              <li>First major consideration regarding the topic.</li>
              <li>Secondary important insight for healthcare communications.</li>
              <li>Actionable takeaway for agencies or providers.</li>
            </ul>
            <h2>Key Takeaways</h2>
            <p>Vivamus consequat ex vitae est bibendum, efficitur commodo ex mollis. Suspendisse sed neque magna. Fusce feugiat in sapien egestas gravida.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
      
      <ContactSection />
    </div>
  );
}
