import { useForm, ValidationError } from '@formspree/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { BOOKING_URL, FORMSPREE_ID } from '../config';

export default function GetInTouch() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID);

  const inputClass = "w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all duration-200 text-sm";
  const labelClass = "block text-xs font-medium text-zinc-400 mb-2";

  return (
    <section id="contact" className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div className="reveal-left">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">Discovery Call</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Book a Discovery Call
            </h2>
            <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
              We'll discuss your current enquiry journey, your goals, and whether GrowthX is a fit.
              No pressure, no sales pitch.
            </p>
            <div className="gradient-line mb-8" />

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_32px_rgba(96,165,250,0.35)] mb-12"
            >
              <Calendar className="w-5 h-5" />
              Open the scheduler
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            <p className="text-sm text-zinc-500 leading-relaxed">
              Prefer to send a message? Use the form. We use your enquiry details solely to assess fit
              and respond — we do not share them with third parties.
            </p>
            <p className="text-sm text-zinc-600 mt-2">
              No privacy policy page is published yet. One will be linked here when available.
            </p>
          </div>

          {/* Right — form */}
          <div className="reveal-right">
            <div className="bg-white/3 border border-white/8 rounded-2xl p-8 glow-border">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className={labelClass}>Name</label>
                  <input id="name" type="text" name="name" required placeholder="Your name" className={inputClass} />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input id="email" type="email" name="email" required placeholder="you@example.com" className={inputClass} />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>Phone <span className="text-zinc-600">(optional)</span></label>
                  <input id="phone" type="tel" name="phone" placeholder="+1 555 000 0000" className={inputClass} />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label htmlFor="website" className={labelClass}>Website URL <span className="text-zinc-600">(optional)</span></label>
                  <input id="website" type="url" name="website" placeholder="https://yoursite.com" className={inputClass} />
                  <ValidationError prefix="Website" field="website" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Message <span className="text-zinc-600">(optional)</span></label>
                  <textarea id="message" name="message" rows={4} placeholder="Tell us about your enquiry journey" className={`${inputClass} resize-none`} />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-xs mt-1" />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="group w-full bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_32px_rgba(96,165,250,0.35)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {state.submitting ? 'Sending…' : 'Send Enquiry'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                {state.succeeded && (
                  <div className="text-center py-3 px-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <p className="text-emerald-400 text-sm font-medium">
                      Thanks! We've received your request and will get back to you shortly.
                    </p>
                  </div>
                )}

                {state.errors && state.errors.length > 0 && !state.succeeded && (
                  <div className="text-center py-3 px-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <p className="text-red-400 text-sm font-medium">
                      Something went wrong. Please try again or email us directly.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
