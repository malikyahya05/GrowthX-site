import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = "text-sm text-zinc-400 hover:text-white transition-colors duration-200";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/95 backdrop-blur-md border-b border-white/8 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-white">Growth</span>
          <span className="text-xl font-bold tracking-tight text-blue-400">X</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/real-estate" className={navLinkClass}>Real Estate</Link>
          <Link to="/clinics" className={navLinkClass}>Clinics</Link>
          <button onClick={() => scrollTo('services')} className={navLinkClass}>Services</button>
          <button onClick={() => scrollTo('work')} className={navLinkClass}>Work & Results</button>
        </div>
        <button
          onClick={() => scrollTo('contact')}
          className="group relative inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_24px_rgba(255,255,255,0.2)]"
        >
          <span className="relative z-10">Get Started</span>
          <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </div>
    </nav>
  );
}
