import { Target, Workflow, Calendar, Database, TrendingUp } from 'lucide-react';

const systems = [
  {
    icon: Target,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    title: 'Paid Acquisition Systems',
    description: 'Strategic ad campaigns across platforms designed to generate qualified leads at predictable costs.',
  },
  {
    icon: Workflow,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    title: 'Conversion-Focused Funnels',
    description: 'Landing pages, forms, and user flows engineered to move prospects from interest to booking.',
  },
  {
    icon: Calendar,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    title: 'Appointment Booking Infrastructure',
    description: 'Automated scheduling systems that reduce friction and maximize show rates for sales calls.',
  },
  {
    icon: Database,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    title: 'CRM and Automation',
    description: 'Pipeline management and follow-up sequences that ensure no opportunity falls through the cracks.',
  },
  {
    icon: TrendingUp,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    title: 'Lead Qualification and Pipelines',
    description: 'Filtering and scoring systems that prioritize high-value prospects for your team.',
  },
];

export default function WhatWeBuild() {
  return (
    <section id="services" className="relative bg-black text-white py-28 px-6 overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Services</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">What GrowthX Builds</h2>
          <p className="text-xl text-zinc-400 max-w-2xl">
            We design systems, not services. Each component works together to create
            predictable, scalable client acquisition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {systems.map((system, index) => (
            <div
              key={index}
              className={`reveal card-hover bg-white/3 border border-white/8 rounded-2xl p-7 glow-border group`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl ${system.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                <system.icon className={`w-6 h-6 ${system.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-white">{system.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">{system.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
