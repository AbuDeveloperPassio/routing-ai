import { Link } from 'react-router-dom';
import { SearchIcon, StarIcon } from '../assets/icons';

export default function Courses() {
  return (
    <main className="space-y-12 pb-16">

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/80 px-4 py-1.5 text-xs font-semibold text-indigo-700">Course Catalog</span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-900">Explore world-class learning programs.</h1>
              <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">Carefully designed curricula covering design systems, product strategy, artificial intelligence, and leadership.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/60 px-5 py-3.5 text-xs sm:text-sm font-semibold text-slate-600">
              12 Active Programs • Updated Weekly
            </div>
          </div>
        </div>
      </section>

      {/* Search &amp; Filters Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:w-96">
              <input className="w-full rounded-full border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="Filter by course keyword..." />
              <SearchIcon className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm">All</button>
              <button className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition">Design</button>
              <button className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition">Business</button>
              <button className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition">Tech &amp; AI</button>
              <button className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition">Leadership</button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Design</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">Beginner</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Visual Storytelling Studio</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Build compelling brand narratives with modern visual design systems and typography.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.9</span>
                <span>8 Weeks • 1.3k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>

          {/* Card 2 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">Business</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">Intermediate</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Executive Communication</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Lead high-stakes conversations with strategic poise and storytelling clarity.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.8</span>
                <span>6 Weeks • 2.1k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>

          {/* Card 3 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-600">Tech</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">Beginner</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">AI Foundations for Teams</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Understand AI capabilities, prompt engineering, and automated workflows.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 5.0</span>
                <span>10 Weeks • 4.6k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>

          {/* Card 4 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Design</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">Intermediate</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Product Design Systems</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Create scalable, cohesive component libraries for complex products.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.7</span>
                <span>7 Weeks • 1.9k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>

          {/* Card 5 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">Leadership</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">Advanced</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Leading High-Performers</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Build trust, clear metrics, and high velocity in distributed teams.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.9</span>
                <span>9 Weeks • 2.8k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>

          {/* Card 6 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-600">Tech</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">Intermediate</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Modern Web Development</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">Build dynamic web applications with modern frontend frameworks and APIs.</p>
            </div>
            <div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1 font-bold text-amber-500"><StarIcon className="h-4 w-4 fill-current" /> 4.8</span>
                <span>12 Weeks • 5.1k learners</span>
              </div>
              <Link to="/courseDetails" className="mt-4 block w-full rounded-full bg-slate-900 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-indigo-600">View Course Details</Link>
            </div>
          </article>
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center items-center gap-2">
          <button className="h-10 w-10 rounded-full border border-slate-200/80 bg-white font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600">1</button>
          <button className="h-10 w-10 rounded-full bg-indigo-600 font-semibold text-white shadow-sm">2</button>
          <button className="h-10 w-10 rounded-full border border-slate-200/80 bg-white font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600">3</button>
        </div>
      </section>
    </main>
  );
}
