import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, buttonVariants } from './components/ui/button';
import ScrollToTop from './components/ScrollToTop';

import Home from './pages/Home';
import SolutionsOverview from './pages/SolutionsOverview';
import Solutions from './pages/Solutions';
import OurOffer from './pages/OurOffer';
import PortfolioPage from './pages/PortfolioPage';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Footer from './components/sections/Footer';

const solutionsLinks = [
  { name: 'Medical Affairs & Medical Communication', path: '/solutions/medical-affairs' },
  { name: 'Sales & Marketing Tools', path: '/solutions/sales-marketing' },
  { name: 'Medical Learning & Training Materials', path: '/solutions/medical-learning' },
  { name: 'Internal Communication Documents', path: '/solutions/internal-communication' },
  { name: 'Congress and Conference Presentations', path: '/solutions/congress-presentations' },
  { name: 'Strategic and Financial Presentations', path: '/solutions/investor-relations' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSolutionsHovered, setIsSolutionsHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setIsSolutionsHovered(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  const isSolutionsActive = location.pathname.startsWith('/solutions');
  const showSolutionsDropdown = isSolutionsHovered;

  return (
    <nav className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled ? 'bg-background/95 shadow-sm border-border/40 backdrop-blur-md' : 'bg-background/80 border-transparent backdrop-blur-sm'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                M
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">Marvel Medical Communications</span>
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="ml-4 xl:ml-10 flex items-baseline space-x-4 xl:space-x-8">
              <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>Home</Link>

              <div className="relative group" onMouseEnter={() => setIsSolutionsHovered(true)} onMouseLeave={() => setIsSolutionsHovered(false)}>
                <Link to="/solutions" className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 ${isSolutionsActive ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>
                  Solutions <ChevronDown className={`h-4 w-4 transition-transform ${showSolutionsDropdown ? 'rotate-180' : ''}`} />
                </Link>
                <AnimatePresence>
                  {showSolutionsDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-72 rounded-xl border border-border bg-popover p-2 shadow-lg"
                    >
                      {solutionsLinks.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          onClick={() => setIsSolutionsHovered(false)}
                          className={`block rounded-lg px-4 py-3 text-sm transition-colors ${location.pathname === link.path ? 'bg-accent text-accent-foreground font-semibold' : 'text-popover-foreground hover:bg-accent hover:text-accent-foreground'}`}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/our-offer" className={`text-sm font-medium transition-colors ${isActive('/our-offer') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>Our Offer</Link>
              <Link to="/portfolio" className={`text-sm font-medium transition-colors ${isActive('/portfolio') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>Portfolio</Link>
              <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>About</Link>
              <Link to="/blog" className={`text-sm font-medium transition-colors ${isActive('/blog') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>Blog</Link>
              <Link to="/contact" className={`text-sm font-medium transition-colors ${isActive('/contact') ? 'text-primary' : 'text-foreground/80 hover:text-primary'}`}>Contact</Link>
            </div>
          </div>
          <div className="hidden lg:block shrink-0 ml-4 relative z-50">
            <Link to="/contact" onClick={() => window.scrollTo(0,0)} className={buttonVariants({ variant: "default", className: "rounded-full px-6 font-medium cursor-pointer" })}>
              Book A Free Consultation
            </Link>
          </div>
          <div className="-mr-2 flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-background"
          >
            <div className="space-y-1 px-4 pb-3 pt-2 sm:px-3">
              <Link to="/" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">Home</Link>
              <div className="space-y-1">
                <Link to="/solutions" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground" onClick={() => setIsOpen(false)}>Solutions Overview</Link>
                <div className="pl-6 space-y-1">
                  {solutionsLinks.map((link) => (
                    <Link key={link.path} to={link.path} className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground" onClick={() => setIsOpen(false)}>
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link to="/our-offer" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">Our Offer</Link>
              <Link to="/portfolio" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">Portfolio</Link>
              <Link to="/about" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">About</Link>
              <Link to="/blog" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">Blog</Link>
              <Link to="/contact" className="block rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent hover:text-accent-foreground">Contact</Link>
              <div className="pt-4 pb-2">
                <Link to="/contact" onClick={() => { setIsOpen(false); window.scrollTo(0,0); }} className={buttonVariants({ variant: "default", className: "w-full rounded-full cursor-pointer" })}>
                  Book A Free Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<SolutionsOverview />} />
          <Route path="/solutions/:id" element={<Solutions />} />
          <Route path="/our-offer" element={<OurOffer />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </Layout>
    </Router>
  );
}
