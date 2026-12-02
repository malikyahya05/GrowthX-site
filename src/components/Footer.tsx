import { Link } from 'react-router-dom';
import { Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { SOCIAL } from '../config';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/8 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" className="flex items-center gap-1">
            <span className="text-xl font-bold text-white">Growth</span>
            <span className="text-xl font-bold text-blue-400">X</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/real-estate" className="text-sm text-zinc-500 hover:text-white transition-colors duration-200">Real Estate</Link>
            <Link to="/clinics" className="text-sm text-zinc-500 hover:text-white transition-colors duration-200">Clinics</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-600 hidden sm:inline">Social</span>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-200">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} GrowthX. Predictable client acquisition systems.
          </p>
          <p className="text-xs text-zinc-700">Social link destinations are unconfirmed and may be updated.</p>
        </div>
      </div>
    </footer>
  );
}
