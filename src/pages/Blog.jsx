import { Link } from 'react-router-dom';

export default function Blog() {
  return (
    <main className="space-y-12 pb-16">

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-widest">BrightPath Blog</span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">Actionable insights for modern learning.</h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Perspectives on user experience, digital transformation, growth strategies, and career development.</p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 p-6 text-white shadow-xl lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">Featured Post</span>
              <h2 className="mt-2 text-xl font-bold">How to design a study routine that actually sticks</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">Sustainable skill building happens through micro-habits rather than weekend cramming.</p>
              <Link to="/blogDetails" className="mt-4 inline-block text-xs font-bold text-indigo-300 hover:text-white">Read Full Article &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid &amp; Sidebar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Articles */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Career</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">Why modern portfolios outperform resumes</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Case studies showing tangible problem-solving build trust far faster than bulleted lists.</p>
              </div>
              <Link to="/blogDetails" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</Link>
            </article>

            <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-600">Learning</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">Structuring 30-minute focus sessions</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Short, focused blocks prevent burnout and yield consistent long-term skill retention.</p>
              </div>
              <Link to="/blogDetails" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</Link>
            </article>

            <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">Leadership</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">How thoughtful feedback shapes strong teams</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Combining empathy with clear expectations creates high accountability without fear.</p>
              </div>
              <Link to="/blogDetails" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</Link>
            </article>

            <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">Product</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">Designing effortless learning interfaces</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Removing cognitive friction in web design lets users focus entirely on absorption.</p>
              </div>
              <Link to="/blogDetails" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</Link>
            </article>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Categories</h3>
              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600">
                <li><a href="#" className="hover:text-indigo-600 font-medium">Career Growth (14)</a></li>
                <li><a href="#" className="hover:text-indigo-600 font-medium">Learning Strategies (22)</a></li>
                <li><a href="#" className="hover:text-indigo-600 font-medium">Product Design (18)</a></li>
                <li><a href="#" className="hover:text-indigo-600 font-medium">Leadership (9)</a></li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Popular Reads</h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-600">
                <li><Link to="/blogDetails" className="hover:text-indigo-600 font-semibold">• Why habits beat pure motivation</Link></li>
                <li><Link to="/blogDetails" className="hover:text-indigo-600 font-semibold">• A better approach to learning in public</Link></li>
                <li><Link to="/blogDetails" className="hover:text-indigo-600 font-semibold">• Building technical confidence</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
