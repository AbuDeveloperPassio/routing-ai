import { Link } from 'react-router-dom';
import { CheckIcon } from '../assets/icons';

export default function Pricing() {
  return (
    <main className="space-y-12 pb-16">

      {/* Hero Header */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-14 text-center shadow-sm">
          <span className="inline-block rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-widest">Flexible Pricing</span>
          <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">Simple, transparent learning plans.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">Choose a plan that fits your career goals. Change or cancel anytime.</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Starter */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm flex flex-col justify-between transition hover:shadow-md">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Starter</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">Perfect for self-paced beginners exploring core skills.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">$29</span>
                <span className="text-sm font-medium text-slate-500">/ month</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-6">
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Access to 3 foundational courses</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Asynchronous community forum</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Weekly lesson drops</li>
              </ul>
            </div>
            <Link to="/contact" className="mt-8 block w-full rounded-full border border-slate-200/80 bg-slate-50 py-3 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-100">Choose Starter Plan</Link>
          </div>

          {/* Pro (Popular) */}
          <div className="relative rounded-3xl border-2 border-indigo-600 bg-white p-8 shadow-xl flex flex-col justify-between">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">Most Popular</div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Pro</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">For ambitious professionals seeking accelerated results.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">$79</span>
                <span className="text-sm font-medium text-slate-500">/ month</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-6">
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Unlimited access to 100+ courses</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Weekly live office hours &amp; Q&amp;A</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Verified completion certificates</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> 1-on-1 mentor code reviews</li>
              </ul>
            </div>
            <Link to="/contact" className="mt-8 block w-full rounded-full bg-indigo-600 py-3 text-center text-xs font-bold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700">Get Pro Access</Link>
          </div>

          {/* Enterprise */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm flex flex-col justify-between transition hover:shadow-md">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Teams &amp; Enterprise</h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">Custom cohorts for engineering, product, and leadership teams.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">Custom</span>
              </div>
              <ul className="mt-6 space-y-3 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-6">
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Dedicated team admin dashboard</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Private company cohorts</li>
                <li className="flex items-center gap-2.5"><CheckIcon className="h-4 w-4 text-indigo-600" /> Custom learning roadmaps</li>
              </ul>
            </div>
            <Link to="/contact" className="mt-8 block w-full rounded-full border border-slate-200/80 bg-slate-50 py-3 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-100">Contact Enterprise Sales</Link>
          </div>
        </div>
      </section>

      {/* Feature Matrix */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Detailed Plan Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-600 min-w-[500px]">
              <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
                <tr>
                  <th className="p-3.5 font-bold">Features</th>
                  <th className="p-3.5 font-bold">Starter</th>
                  <th className="p-3.5 font-bold">Pro</th>
                  <th className="p-3.5 font-bold">Teams</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="p-3.5 font-medium text-slate-900">On-demand Video Lessons</td><td className="p-3.5 text-indigo-600 font-bold">✓</td><td className="p-3.5 text-indigo-600 font-bold">✓</td><td className="p-3.5 text-indigo-600 font-bold">✓</td></tr>
                <tr><td className="p-3.5 font-medium text-slate-900">Live Mentor Q&amp;A</td><td className="p-3.5 text-slate-400">—</td><td className="p-3.5 text-indigo-600 font-bold">✓</td><td className="p-3.5 text-indigo-600 font-bold">✓</td></tr>
                <tr><td className="p-3.5 font-medium text-slate-900">Project Feedback</td><td className="p-3.5 text-slate-400">—</td><td className="p-3.5 text-indigo-600 font-bold">✓</td><td className="p-3.5 text-indigo-600 font-bold">✓</td></tr>
                <tr><td className="p-3.5 font-medium text-slate-900">Dedicated Account Manager</td><td className="p-3.5 text-slate-400">—</td><td className="p-3.5 text-slate-400">—</td><td className="p-3.5 text-indigo-600 font-bold">✓</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Guarantee CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Risk-Free Guarantee</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold">Try BrightPath for 30 days.</h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300">If you're not completely satisfied with your progress, receive a 100% refund—no questions asked.</p>
          </div>
          <Link to="/contact" className="rounded-full bg-indigo-600 px-7 py-3.5 text-center text-xs sm:text-sm font-bold text-white shadow-lg hover:bg-indigo-700 transition">Get Started Risk-Free</Link>
        </div>
      </section>
    </main>
  );
}
