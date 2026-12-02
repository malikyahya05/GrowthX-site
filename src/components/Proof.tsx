import { Link } from 'react-router-dom';

const projects = [
  {
    name: 'Private Seller Review — Real Estate',
    status: 'Completed',
    metrics: [
      { label: 'Landing page', value: 'Live' },
      { label: 'Form & timeline capture', value: 'Implemented' },
    ],
    detail: 'Landing-page implementation for a private seller review offer, including enquiry form and timeline capture. No sales or conversion results claimed.',
    accent: 'bg-blue-400',
    color: 'from-blue-500/20 to-transparent',
  },
  {
    name: 'GritFit — Content Distribution',
    status: 'Completed',
    metrics: [
      { label: 'Views', value: '19,071' },
      { label: 'Interactions', value: '458' },
      { label: 'Shares', value: '81' },
      { label: 'Saves', value: '20' },
    ],
    detail: 'Paid and organic content distribution. These are content engagement metrics, not memberships or sales.',
    accent: 'bg-emerald-400',
    color: 'from-emerald-500/20 to-transparent',
  },
  {
    name: 'Aesthetic Clinic — Bookings',
    status: 'Completed',
    metrics: [
      { label: 'Confirmed bookings', value: '54' },
      { label: 'Period', value: '33 days' },
    ],
    detail: 'Owner-reported 54 confirmed bookings in 33 days. Revenue figures are not published as the recorded amount and currency have not been confirmed.',
    accent: 'bg-violet-400',
    color: 'from-violet-500/20 to-transparent',
  },
  {
    name: 'Pulse Room — Event & Audience',
    status: 'Completed',
    metrics: [
      { label: 'Attendees', value: '100' },
      { label: 'Organic followers', value: '1,000+' },
      { label: 'Period', value: '3 weeks' },
    ],
    detail: 'Owner-reported 100 attendees and 1,000+ organic followers within three weeks of event launch.',
    accent: 'bg-cyan-400',
    color: 'from-cyan-500/20 to-transparent',
  },
];

const inProgress = [
  {
    name: 'Additional Real-Eestate Funnel',
    detail: 'Building lead-qualification and CRM workflow for a real-estate team. In progress — no outcomes yet.',
  },
  {
    name: 'Additional Clinic Campaign',
    detail: 'Setting up paid ads and booking automation for an aesthetic clinic. In progress — no outcomes yet.',
  },
];

export default function Proof() {
  return (
    <section id="work" className="relative bg-black text-white py-28 px-6 overflow-hidden">
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Evidence</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Work & Results</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, index) => (
            <div
              key={index}
              className="reveal card-hover relative bg-white/3 border border-white/8 rounded-2xl p-8 glow-border overflow-hidden group"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${p.color} opacity-60 pointer-events-none`} />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${p.accent}`} />
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">{p.status}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-4 text-white">{p.name}</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                      <div className="text-lg font-bold text-white">{m.value}</div>
                      <div className="text-xs text-zinc-500">{m.label}</div>
                    </div>
                  ))}
                </div>
                <div className="gradient-line mb-4" />
                <p className="text-zinc-400 text-sm leading-relaxed">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* In progress */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-600 mb-4">In Progress</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {inProgress.map((p, i) => (
              <div key={i} className="reveal bg-white/3 border border-white/8 border-dashed rounded-2xl p-6">
                <h4 className="text-base font-semibold mb-2 text-zinc-300">{p.name}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 reveal">
          <Link to="/real-estate" className="text-blue-400 hover:text-blue-300 text-sm font-medium mr-6">Real-estate evidence →</Link>
          <Link to="/clinics" className="text-violet-400 hover:text-violet-300 text-sm font-medium">Clinic evidence →</Link>
        </div>
      </div>
    </section>
  );
}
