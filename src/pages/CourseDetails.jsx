import { CheckIcon, StarIcon } from '../assets/icons';

export default function CourseDetails() {
  return (
    <main className="space-y-12 pb-16">

      {/* Course Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Content Info */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm lg:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-600">AI Product Design</span>
                <span className="rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-600">Popular Cohort</span>
              </div>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">Create digital product experiences that truly delight users.</h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Master strategic design systems, practical generative AI integrations, and rapid experimentation workflows used by modern product teams.</p>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium text-slate-600 border-t border-slate-100 pt-6">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.9 Rating</span>
                <span>• 12,300 Enrolled</span>
                <span>• 6 Weeks Duration</span>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80" alt="Maya Chen" className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-200" />
              <div>
                <p className="text-sm font-bold text-slate-900">Maya Chen</p>
                <p className="text-xs text-slate-500">Lead Product Designer at Northstar</p>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-6 text-white text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-200">Enrollment Fee</span>
                <p className="mt-2 text-4xl font-extrabold">$149</p>
                <p className="mt-1 text-xs text-indigo-100">One-time payment • Lifetime access</p>
              </div>
              <button className="mt-6 block w-full rounded-full bg-indigo-600 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition">Enroll in Course</button>
              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-500" /> 24/7 Unlimited course access</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-500" /> Weekly live office hours &amp; reviews</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-500" /> Verified completion certificate</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-500" /> 30-day money-back guarantee</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Details Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Breakdown */}
          <div className="space-y-8 lg:col-span-8">
            {/* Learning Outcomes */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">What you’ll learn</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs sm:text-sm font-medium text-slate-700">Design research and discovery frameworks</div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs sm:text-sm font-medium text-slate-700">AI-assisted prototyping &amp; wireframing workflows</div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs sm:text-sm font-medium text-slate-700">UX copywriting &amp; high-fidelity visual polish</div>
                <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs sm:text-sm font-medium text-slate-700">Launching A/B experiments with confidence</div>
              </div>
            </div>

            {/* Curriculum Accordions */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Course Curriculum</h2>
              <div className="mt-6 space-y-4">
                <details className="group rounded-2xl border border-slate-200/80 p-5" open>
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-sm sm:text-base">
                    <span>Module 1 • Discovery and framing</span>
                    <span className="text-indigo-600 transition group-open:rotate-180">&darr;</span>
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Understand user pain points, synthesize qualitative feedback, and formulate strategic design goals.</p>
                </details>
                <details className="group rounded-2xl border border-slate-200/80 p-5">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-sm sm:text-base">
                    <span>Module 2 • Prototyping with AI</span>
                    <span className="text-indigo-600 transition group-open:rotate-180">&darr;</span>
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Leverage generative AI models to accelerate wireframing while maintaining human-centric design quality.</p>
                </details>
                <details className="group rounded-2xl border border-slate-200/80 p-5">
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900 text-sm sm:text-base">
                    <span>Module 3 • Delivery and product launch</span>
                    <span className="text-indigo-600 transition group-open:rotate-180">&darr;</span>
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Package design specs for engineering handover and set up feedback loops for continuous product iteration.</p>
                </details>
              </div>
            </div>

            {/* Student Reviews */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Student Reviews</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-700 italic">“The course was practical, structured, and gave me frameworks I use daily at work.”</p>
                  <p className="mt-3 font-bold text-slate-900 text-xs sm:text-sm">— Elena, Product Manager</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-700 italic">“I leveled up my AI prototyping speed by 3x within 3 weeks of taking this cohort.”</p>
                  <p className="mt-3 font-bold text-slate-900 text-xs sm:text-sm">— Marcus, Lead UX Designer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Extra Meta Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Prerequisites</h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2">• Basic familiarity with Figma or design tools</li>
                <li className="flex items-center gap-2">• Curiosity about emerging AI interfaces</li>
                <li className="flex items-center gap-2">• 5–7 hours per week for project work</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Course Resources</h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2">• Downloadable Figma design kit</li>
                <li className="flex items-center gap-2">• AI Prompt engineering cheat sheets</li>
                <li className="flex items-center gap-2">• Real-world case study templates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
