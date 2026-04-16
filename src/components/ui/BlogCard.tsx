import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './card';

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
  slug: string;
}

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link to={`/blog/${post.slug}`} className="block h-full rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500">
        <Card className="h-full overflow-hidden border-slate-200 bg-white hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-600/5 transition-all duration-300 group cursor-pointer flex flex-col">
          <div className="relative h-56 overflow-hidden">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-300"></div>
            <div className="absolute top-4 left-4">
              <span className="bg-white/95 backdrop-blur-sm text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                {post.category}
              </span>
            </div>
          </div>
          <CardHeader className="pt-6 pb-2">
            <div className="text-sm text-slate-500 mb-3 font-medium flex items-center gap-2">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <CardTitle className="text-xl leading-tight text-slate-900 group-hover:text-emerald-600 transition-colors font-bold">
              {post.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-between">
            <p className="text-slate-600 line-clamp-3 leading-relaxed mb-6 text-base">
              {post.excerpt}
            </p>
            <div className="text-sm font-medium text-slate-500 mt-auto pt-4 border-t border-slate-100">
              {post.author}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
