type FAQItem = { question: string; answer: string };

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="relative bg-black text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-3xl mx-auto">
        <div className="mb-16 reveal">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Questions</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">FAQs</h2>
        </div>
        <div className="space-y-4">
          {items.map((item, i) => (
            <details key={i} className="reveal group bg-white/3 border border-white/8 rounded-2xl p-6 glow-border">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="text-lg font-semibold text-white pr-4">{item.question}</span>
                <span className="text-2xl text-zinc-600 group-open:rotate-45 transition-transform duration-200 flex-shrink-0">+</span>
              </summary>
              <p className="text-zinc-400 leading-relaxed mt-4">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
