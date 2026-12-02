import { Check, X } from 'lucide-react';

export default function WhoThisIsFor() {
  const ideal = [
    'Real-estate teams handling seller and buyer enquiries',
    'Aesthetic clinics managing appointment bookings',
    'Businesses serving clients in the US, UK or UAE',
    'Teams with capacity to handle more enquiries',
    'Companies committed to measuring and improving',
  ];

  const notFor = [
    'Businesses looking for quick fixes or guaranteed results',
    'Companies without clear service delivery',
    'Brands not ready to invest in systems',
    'Organisations resistant to data-driven decisions',
  ];

  return (
    <section className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Fit Check</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Who This Is For</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="reveal delay-100 bg-white/3 border border-white/8 rounded-2xl p-8 glow-border card-hover">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center">
                <Check className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold">Ideal Clients</h3>
            </div>
            <div className="space-y-4">
              {ideal.map((item, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className="text-zinc-300 group-hover:text-white transition-colors duration-200">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal delay-200 bg-white/3 border border-white/8 rounded-2xl p-8 glow-border card-hover">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-red-500/15 flex items-center justify-center">
                <X className="w-4 h-4 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold">Not a Fit</h3>
            </div>
            <div className="space-y-4">
              {notFor.map((item, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-zinc-300 group-hover:text-white transition-colors duration-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
