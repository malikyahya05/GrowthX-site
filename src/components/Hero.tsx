import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BOOKING_URL } from '../config';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black text-white flex items-center overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="accent-dot" />
          <span className="text-sm text-zinc-400 font-medium">Real Estate & Aesthetic Clinics</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-[80px] font-bold leading-[1.05] mb-6 tracking-tight animate-fade-up max-w-4xl">
          Give every enquiry
          <br />
          <span className="text-gradient-accent">a clear next step.</span>
        </h1>

        <p className="text-xl md:text-2xl text-zinc-400 mb-12 leading-relaxed max-w-2xl animate-fade-up" style={{ animationDelay: '0.15s', opacity: 0, animationFillMode: 'forwards' }}>
          GrowthX builds ads, landing pages and follow-up systems for real-estate teams and aesthetic clinics.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.25s', opacity: 0, animationFillMode: 'forwards' }}>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_32px_rgba(96,165,250,0.4)]"
          >
            Book a Discovery Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <Link
            to="/real-estate"
            className="inline-flex items-center justify-center gap-2 border border-white/15 text-white px-8 py-4 rounded-full font-medium hover:bg-white/5 hover:border-white/30 transition-all duration-300"
          >
            How It Works
          </Link>
        </div>

        <div className="mt-20 pt-10 border-t border-white/8 grid grid-cols-3 gap-8 max-w-xl animate-fade-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
          <div>
            <div className="text-2xl font-bold text-white">2</div>
            <div className="text-sm text-zinc-500 mt-1">Niches served</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">4+</div>
            <div className="text-sm text-zinc-500 mt-1">Projects delivered</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">US · UK · UAE</div>
            <div className="text-sm text-zinc-500 mt-1">Markets supported</div>
          </div>
        </div>
      </div>
    </section>
  );
}
