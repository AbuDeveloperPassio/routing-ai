export default function BlogDetails() {
  return (
    <main className="space-y-12 pb-16">

      {/* Article Header */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-12 shadow-sm">
          <span className="rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-600">Learning Strategies</span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">How to build a learning routine that actually lasts.</h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 font-medium border-t border-slate-100 pt-6">
            <span>By Sarah Moore</span>
            <span>• 8 min read</span>
            <span>• Published April 18, 2026</span>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl">
            <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80" alt="Study space" className="h-64 sm:h-96 w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Content Breakdown */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Article Body */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm lg:col-span-8 space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
            <p className="text-lg font-medium text-slate-800 leading-relaxed">The strongest learning routines are not built on temporary bursts of motivation. They are built on structure, friction reduction, and predictable rhythms.</p>
            <p>When you protect small, dedicated time blocks each week, you avoid decision fatigue and accelerate your skill acquisition. Start with a single objective, set up an environment free of distractions, and track your momentum.</p>
            <blockquote className="rounded-2xl border-l-4 border-indigo-600 bg-indigo-50/50 p-6 text-base sm:text-lg font-bold text-slate-900 italic">
              "Consistency always beats intensity when building long-term career capabilities."
            </blockquote>
            <h2 className="text-xl font-bold text-slate-900 pt-4">1. Protect your study blocks</h2>
            <p>Treat your study time with the same respect as a client or team meeting. Set explicit calendar blocks and communicate them to peers.</p>
            <h2 className="text-xl font-bold text-slate-900 pt-4">2. Build public accountability</h2>
            <p>Share your weekly project outputs or takeaways on LinkedIn, GitHub, or peer communities. Public feedback fuels motivation.</p>
          </article>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">About Author</h3>
              <div className="mt-4 flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80" alt="Sarah Moore" className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-100" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Sarah Moore</p>
                  <p className="text-xs text-slate-500">Learning Experience Designer</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Recent Comments</h3>
              <div className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                  <p className="font-bold text-slate-900">Alicia V.</p>
                  <p className="mt-1 text-slate-600">"This 30-minute block strategy completely changed my learning habits!"</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                  <p className="font-bold text-slate-900">Jordan K.</p>
                  <p className="mt-1 text-slate-600">"Great article. Setting explicit calendar invites was key for me."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
