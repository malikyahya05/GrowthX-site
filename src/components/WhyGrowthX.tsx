const reasons = [
  {
    number: '01',
    title: 'Clarity Over Complexity',
    description: 'We cut through noise and build systems based on what actually drives enquiries and bookings for your business.',
  },
  {
    number: '02',
    title: 'Systems Over Guesswork',
    description: 'Every component is designed to work together. No fragmented campaigns, no disconnected tools, no gaps in your funnel.',
  },
  {
    number: '03',
    title: 'Measured by Outcomes',
    description: 'We track enquiries, qualification outcomes, booked appointments and follow-up completion — not vanity metrics.',
  },
  {
    number: '04',
    title: 'Built to Be Measured',
    description: 'Everything we build has tracking in place so you can see what is working and make informed decisions.',
  },
];

export default function WhyGrowthX() {
  return (
    <section className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Principles</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Why GrowthX</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`reveal bg-zinc-950 p-10 group hover:bg-white/3 transition-colors duration-300`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-start gap-6">
                <span className="text-4xl font-black text-white/10 group-hover:text-blue-400/30 transition-colors duration-300 leading-none mt-1 flex-shrink-0">
                  {reason.number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-300 transition-colors duration-300">{reason.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
