import { ArrowRight, Calendar } from 'lucide-react';
import { BOOKING_URL } from '../config';

export default function CTASection() {
  return (
    <section className="relative bg-black text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/12 via-transparent to-violet-600/12 pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/12 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="reveal">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            See if GrowthX is
            <br />
            <span className="text-gradient-accent">a fit for your business</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Book a discovery call to discuss your current enquiry journey, your goals, and whether
            GrowthX can help. No pressure, no sales pitch.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-blue-500 hover:bg-blue-400 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-[0_0_48px_rgba(96,165,250,0.4)]"
          >
            <Calendar className="w-5 h-5" />
            Book a Discovery Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </div>
      </div>
    </section>
  );
}
