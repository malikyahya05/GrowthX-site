import { Link } from 'react-router-dom';
import { ArrowRight, Home, Stethoscope } from 'lucide-react';

export default function AudienceCards() {
  return (
    <section className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Who We Serve</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Built for Your Niche</h2>
          <p className="text-xl text-zinc-400 max-w-2xl">
            We work with two types of businesses. Choose your sector to see the specific problems we solve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Real Estate */}
          <Link to="/real-estate" className="reveal card-hover group bg-white/3 border border-white/8 rounded-2xl p-8 glow-border block">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
              <Home className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-300 transition-colors duration-300">Real Estate</h3>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Incomplete seller enquiries, unclear timelines and inconsistent follow-up. We build landing pages,
              lead capture, qualification and CRM workflows so every enquiry gets a clear next step.
            </p>
            <span className="inline-flex items-center gap-2 text-blue-400 text-sm font-medium">
              View real-estate details
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </Link>

          {/* Clinics */}
          <Link to="/clinics" className="reveal delay-100 card-hover group bg-white/3 border border-white/8 rounded-2xl p-8 glow-border block">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
              <Stethoscope className="w-6 h-6 text-violet-400" />
            </div>
            <h3 className="text-2xl font-semibold mb-3 group-hover:text-violet-300 transition-colors duration-300">Aesthetic Clinics</h3>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Enquiry handling gaps, booking friction and missed appointment follow-up. We build ads, landing pages,
              scheduling and automated reminders that turn interest into confirmed bookings.
            </p>
            <span className="inline-flex items-center gap-2 text-violet-400 text-sm font-medium">
              View clinic details
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
