import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BlogCard, BlogPost } from '../components/ui/BlogCard';
import Newsletter from '../components/sections/Newsletter';
import Process from '../components/sections/Process';
import FAQ from '../components/sections/FAQ';
import ContactSection from '../components/sections/ContactSection';
import { Button } from '../components/ui/button';

// Extracted and placeholder content
export const allPosts: BlogPost[] = [
  {
    title: "The Art of Data Visualization in Oncology",
    slug: "the-art-of-data-visualization-in-oncology",
    excerpt: "How to present complex Kaplan-Meier curves and clinical trial data without overwhelming your audience. Learn the key principles of visual hierarchy in oncology decks.",
    date: "Oct 24, 2025",
    readTime: "5 min read",
    category: "Design Trends",
    image: "/images/blog_oncology_data.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "5 Ways to Simplify Clinical Trial Data",
    slug: "5-ways-to-simplify-clinical-trial-data",
    excerpt: "Clinical trial results are often dense and difficult to parse. Discover five actionable strategies to streamline your data presentation for maximum impact.",
    date: "Oct 18, 2025",
    readTime: "4 min read",
    category: "Pharma Tips",
    image: "/images/blog_clinical_trial.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "The Future of Virtual Medical Congresses",
    slug: "the-future-of-virtual-medical-congresses",
    excerpt: "As hybrid events become the norm, how can you ensure your presentation stands out? We explore the latest trends in virtual engagement and interactive slides.",
    date: "Oct 10, 2025",
    readTime: "6 min read",
    category: "Medical Affairs",
    image: "/images/blog_virtual_congress.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "Case Study: Revamping a Global Product Launch",
    slug: "case-study-revamping-a-global-product-launch",
    excerpt: "See how we transformed a 150-slide dermatology product launch deck into a cohesive, engaging narrative that captivated global stakeholders.",
    date: "Sep 28, 2025",
    readTime: "7 min read",
    category: "Case Studies",
    image: "/images/biotechnology_bg.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "Designing for Accessibility in Healthcare",
    slug: "designing-for-accessibility-in-healthcare",
    excerpt: "Ensuring your presentations are readable for color-blind audiences and meet accessibility standards is no longer optional. Here is your comprehensive guide.",
    date: "Sep 15, 2025",
    readTime: "5 min read",
    category: "Design Trends",
    image: "/images/premium_medical_abstract.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "Preparing Your Pitch Deck for Biotech Investors",
    slug: "preparing-your-pitch-deck-for-biotech-investors",
    excerpt: "What life science investors actually want to see in your presentation. Avoid common pitfalls and focus on the metrics that drive funding decisions.",
    date: "Sep 02, 2025",
    readTime: "8 min read",
    category: "Pharma Tips",
    image: "/images/accuray_bg.png",
    author: "By Marvel Medical Communications Editorial Team"
  },
  {
    title: "Translating Mechanism of Action (MoA) into Animation",
    slug: "translating-mechanism-of-action-moa-into-animation",
    excerpt: "A step-by-step guide on how we turn complex biological processes into engaging 3D animations that educate and inspire.",
    date: "Aug 20, 2025",
    readTime: "6 min read",
    category: "Case Studies",
    image: "/images/pharmaceutical_bg.png",
    author: "By Marvel Medical Communications Editorial Team"
  }
];

const featuredPost = allPosts[0];
const remainingPosts = allPosts.slice(1);

const categories = ["All Articles", "Pharma Tips", "Design Trends", "Case Studies", "Medical Affairs"];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [visiblePosts, setVisiblePosts] = useState(6);
  const [isLoading, setIsLoading] = useState(false);

  const filteredPosts = remainingPosts.filter(post => {
    const matchesCategory = activeCategory === "All Articles" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedPosts = filteredPosts.slice(0, visiblePosts);
  const hasMorePosts = visiblePosts < filteredPosts.length;

  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate network delay for smooth UX
    setTimeout(() => {
      setVisiblePosts(prev => prev + 3);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Blog Hero */}
      <section className="pt-24 pb-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6"
          >
            Insights & Innovation in <span className="text-emerald-600">Medical Communication.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed mb-12"
          >
            Explore our latest thoughts on scientific storytelling, data visualization, and the evolving landscape of healthcare presentations.
          </motion.p>
        </div>
      </section>

      {/* Sticky Search & Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-md border-y border-slate-200 py-4 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Categories */}
            <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setVisiblePosts(6); // Reset pagination on filter change
                  }}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72 shrink-0">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Featured Article (Hero Layout) */}
      {activeCategory === "All Articles" && searchQuery === "" && (
        <section className="py-12 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <Link to={`/blog/${featuredPost.slug}`} className="block focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-3xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:border-emerald-200 transition-all duration-500 flex flex-col lg:flex-row cursor-pointer"
              >
                {/* Image Container with Shimmer */}
                <div className="relative w-full lg:w-3/5 h-64 lg:h-auto overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] z-10"></div>
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Content */}
                <div className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                      Featured Post • {featuredPost.category}
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 mb-3 font-medium flex items-center gap-2">
                    <span>{featuredPost.date}</span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-medium text-slate-500">{featuredPost.author}</span>
                    <span className="flex items-center text-emerald-600 font-medium group-hover:translate-x-1 transition-transform">
                      Read More <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </section>
      )}

      {/* Article Grid - Part 1 */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {displayedPosts.slice(0, 3).map((post, index) => (
                <BlogCard key={post.title} post={post} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Block */}
      <Newsletter />

      {/* Article Grid - Part 2 & Pagination */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <AnimatePresence mode="popLayout">
              {displayedPosts.slice(3).map((post, index) => (
                <BlogCard key={post.title} post={post} index={index + 3} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {displayedPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-slate-500">No articles found matching your criteria.</p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Articles");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Load More Pagination */}
          {hasMorePosts && (
            <div className="flex justify-center mt-12">
              <Button 
                onClick={handleLoadMore} 
                disabled={isLoading}
                variant="outline"
                className="rounded-full px-8 h-12 border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Load More Articles"
                )}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Global Sections */}
      <Process />
      <FAQ />
      <ContactSection />
    </div>
  );
}
