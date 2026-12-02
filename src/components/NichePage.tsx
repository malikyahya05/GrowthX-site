import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Stethoscope } from 'lucide-react';
import { BOOKING_URL } from '../config';
import FAQ from '../components/FAQ';

export type NichePageData = {
  slug: string;
  title: string;
  metaDescription: string;
  heroBadge: string;
  heroHeadline: string;
  heroAccent: string;
  heroSub: string;
  icon: typeof Home;
  iconColor: string;
  iconBg: string;
  accentText: string;
  problems: { title: string; description: string }[];
  buildItems: { title: string; description: string }[];
  evidence: { name: string; status: string; metrics: { label: string; value: string }[]; detail: string }[];
  faqs: { question: string; answer: string }[];
};

export default function NichePage({ data }: { data: NichePageData }) {
  const Icon = data.icon;

  return (
    <>
      <SEO title={data.title} description={data.metaDescription} path={`/${data.slug}`} />

      {/* Hero */}
      <section className="relative min-h-[70vh] bg-black text-white flex items-center overflow-hidden pt-32 pb-16">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

        <div className="relative max-w-6xl mx-auto px-6 w-full">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <span className="accent-dot" />
            <span className="text-sm text-zinc-400 font-medium">{data.heroBadge}</span>
          </div>
          <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
            <Icon className={`w-7 h-7 ${data.iconColor}`} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.05] mb-6 tracking-tight max-w-3xl">
            {data.heroHeadline}{' '}
            <span className={data.heroAccent}>{data.heroAccentText}</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 leading-relaxed max-w-2xl">
            {data.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_32px_rgba(96,165,250,0.4)]">
              Book a Discovery Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-white/15 text-white px-8 py-4 rounded-full font-medium hover:bg-white/5 hover:border-white/30 transition-all duration-300">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-6xl mx-auto">
          <div className="mb-16 reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">The Problems</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Enquiry Problems We Address</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {data.problems.map((p, i) => (
              <div key={i} className="reveal card-hover bg-white/3 border border-white/8 rounded-2xl p-7 glow-border" style={{ transitionDelay: `${i * 80}ms` }}>
                <h3 className="text-lg font-semibold mb-3 text-white">{p.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="relative bg-black text-white py-28 px-6 overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <div className="mb-16 reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">What We Build</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Systems We Implement</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.buildItems.map((b, i) => (
              <div key={i} className="reveal card-hover bg-white/3 border border-white/8 rounded-2xl p-7 glow-border" style={{ transitionDelay: `${i * 80}ms` }}>
                <h3 className="text-lg font-semibold mb-3 text-white">{b.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence */}
      <section className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-6xl mx-auto">
          <div className="mb-16 reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Evidence</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Project Evidence</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {data.evidence.map((e, i) => (
              <div key={i} className="reveal card-hover relative bg-white/3 border border-white/8 rounded-2xl p-8 glow-border overflow-hidden" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{e.status}</span>
                </div>
                <h3 className="text-lg font-semibold mb-4 text-white">{e.name}</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {e.metrics.map((m) => (
                    <div key={m.label} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                      <div className="text-lg font-bold text-white">{m.value}</div>
                      <div className="text-xs text-zinc-500">{m.label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative bg-black text-white py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative max-w-6xl mx-auto">
          <div className="mb-16 reveal">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">How We Work</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">The Process</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { number: '01', title: 'Review', description: 'Review the current enquiry journey to find where enquiries stall or go unanswered.' },
              { number: '02', title: 'Agree Scope', description: 'Agree on scope, priorities and the specific systems to build.' },
              { number: '03', title: 'Build', description: 'Build ads, landing pages, lead capture, qualification, CRM workflows and scheduling.' },
              { number: '04', title: 'Test', description: 'Test the full flow end-to-end before going live.' },
              { number: '05', title: 'Improve', description: 'Monitor and refine based on real enquiry data.' },
            ].map((step, index) => (
              <div key={index} className="reveal card-hover relative bg-white/3 border border-white/8 rounded-2xl p-6 glow-border group overflow-hidden" style={{ transitionDelay: `${index * 80}ms` }}>
                <div className="absolute top-2 right-3 text-6xl font-black text-white/4 leading-none select-none group-hover:text-blue-400/10 transition-colors duration-500">{step.number}</div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/15 border border-blue-500/25 mb-5">
                  <span className="text-xs font-bold text-blue-400">{step.number}</span>
                </div>
                <h3 className="text-base font-semibold mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={data.faqs} />

      {/* CTA */}
      <section className="relative bg-black text-white py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/12 via-transparent to-violet-600/12 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/12 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            See if GrowthX is <span className="text-gradient-accent">a fit</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Book a discovery call to discuss your current enquiry journey and goals.
          </p>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 bg-blue-500 hover:bg-blue-400 text-white px-10 py-5 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-[0_0_48px_rgba(96,165,250,0.4)]">
            Book a Discovery Call
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </div>
      </section>
    </>
  );
}
