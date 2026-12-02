const steps = [
  {
    number: '01',
    title: 'Review',
    description: 'Review the current enquiry journey to find where enquiries stall or go unanswered.',
  },
  {
    number: '02',
    title: 'Agree Scope',
    description: 'Agree on scope, priorities and the specific systems to build.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Build ads, landing pages, lead capture, qualification, CRM workflows and scheduling.',
  },
  {
    number: '04',
    title: 'Test & Improve',
    description: 'Test the full flow end-to-end, then monitor and refine based on real enquiry data.',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">The Process</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`reveal card-hover relative bg-white/3 border border-white/8 rounded-2xl p-7 glow-border group overflow-hidden`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-3 right-4 text-7xl font-black text-white/4 leading-none select-none group-hover:text-blue-400/10 transition-colors duration-500">
                {step.number}
              </div>
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/15 border border-blue-500/25 mb-6">
                <span className="text-xs font-bold text-blue-400">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
