import { Link } from 'react-router-dom';

export default function Instructors() {
  return (
    <main className="space-y-12 pb-16">

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-14 text-white shadow-2xl">
          <span className="inline-block rounded-full bg-indigo-500/20 border border-indigo-400/30 px-4 py-1.5 text-xs font-semibold text-indigo-300 uppercase tracking-widest">Faculty &amp; Mentors</span>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">Learn from industry practitioners.</h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">Our mentors bring active, real-world experience from top companies, venture firms, and design studios.</p>
        </div>
      </section>

      {/* Instructors Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Instructor 1 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" alt="Maya Chen" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Maya Chen</h2>
            <p className="text-xs font-semibold text-indigo-600">Product Design Lead</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">15+ years experience teaching visual systems, design thinking, and practical AI workflow tools.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>12 Courses</span>
              <span>18k Students</span>
            </div>
          </article>

          {/* Instructor 2 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" alt="Luis Alvarez" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Luis Alvarez</h2>
            <p className="text-xs font-semibold text-indigo-600">Growth Strategist</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Specializes in go-to-market strategy, retention loops, and metric-driven leadership frameworks.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>9 Courses</span>
              <span>14k Students</span>
            </div>
          </article>

          {/* Instructor 3 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" alt="Nadia Singh" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Nadia Singh</h2>
            <p className="text-xs font-semibold text-indigo-600">AI Innovation Mentor</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Brings machine learning models into live, hands-on software development cohorts.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>7 Courses</span>
              <span>11k Students</span>
            </div>
          </article>

          {/* Instructor 4 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80" alt="Sofia Martin" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Sofia Martin</h2>
            <p className="text-xs font-semibold text-indigo-600">Leadership Coach</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Helps team leaders build resilience, psychological safety, and clear performance accountability.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>10 Courses</span>
              <span>9k Students</span>
            </div>
          </article>

          {/* Instructor 5 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80" alt="Jordan Park" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Jordan Park</h2>
            <p className="text-xs font-semibold text-indigo-600">Frontend Engineering Lead</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Teaches modern JavaScript, responsive CSS layouts, and component architecture for web applications.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>8 Courses</span>
              <span>13k Students</span>
            </div>
          </article>

          {/* Instructor 6 */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80" alt="Rina Okafor" className="h-20 w-20 rounded-2xl object-cover ring-4 ring-indigo-50" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">Rina Okafor</h2>
            <p className="text-xs font-semibold text-indigo-600">Brand Strategy Director</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Guides founders and creatives in building distinct visual identity systems and brand value.</p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 font-medium">
              <span>6 Courses</span>
              <span>8k Students</span>
            </div>
          </article>
        </div>
      </section>

      {/* Become Instructor CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Join Faculty</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">Teach with BrightPath Academy</h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">Are you an industry leader with a passion for teaching? Share your expertise with a global audience of high-performing learners.</p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 lg:justify-end">
              <Link to="/contact" className="rounded-full bg-indigo-600 px-6 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-700 transition">Apply as Instructor</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
