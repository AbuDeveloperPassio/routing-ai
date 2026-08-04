import { Link } from 'react-router-dom';
import { BoltIcon, EyeIcon, HeartIcon } from '../assets/icons';

export default function About() {
  return (
    <main className="space-y-16 lg:space-y-24">

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-8 sm:p-14 text-white shadow-2xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold text-indigo-200 uppercase tracking-wider">About BrightPath</span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">Education designed for bold, modern futures.</h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-indigo-100/90">We believe high-quality education should feel personal, practical, and transformative. That is the cornerstone of every course and community we build.</p>
          </div>
        </div>
      </section>

      {/* Story &amp; Quick Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Our Story</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">Built by educators, designers, and industry operators.</h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">BrightPath began with a simple vision: bridge the gap between academic theory and fast-moving industry demands. We combine structured mentorship with hands-on projects so every learner builds actionable, real-world experience.</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 shadow-sm lg:col-span-5 flex flex-col justify-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              <div className="rounded-2xl bg-white p-4 border border-slate-200/60 shadow-sm">
                <p className="text-xs font-medium text-slate-400">Founded</p>
                <p className="mt-1 text-xl font-bold text-slate-900">2018</p>
              </div>
              <div className="rounded-2xl bg-white p-4 border border-slate-200/60 shadow-sm">
                <p className="text-xs font-medium text-slate-400">Global Learners</p>
                <p className="mt-1 text-xl font-bold text-indigo-600">120k+</p>
              </div>
              <div className="rounded-2xl bg-white p-4 border border-slate-200/60 shadow-sm">
                <p className="text-xs font-medium text-slate-400">Countries Served</p>
                <p className="mt-1 text-xl font-bold text-slate-900">42 Global Regions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md transition">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <BoltIcon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Make top-tier, practical learning accessible and deeply relevant for ambitious professionals globally.</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md transition">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <EyeIcon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Pioneer a modern education framework where individual growth is paired with genuine community support.</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm hover:shadow-md transition">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
              <HeartIcon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Values</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Excellence, empathy, continuous iteration, and purposeful career advancement guide all our programs.</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Journey</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">A timeline of steady growth &amp; innovation</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
              <span className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">2018</span>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">BrightPath launched with a pilot cohort of 50 UI/UX designers.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
              <span className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">2020</span>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Expanded into leadership, software strategy, and data analytics streams.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
              <span className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">2023</span>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Introduced AI-assisted learning tracks and real-time live office hours.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-6 border border-slate-100">
              <span className="inline-block rounded-lg bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">2026</span>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Scaled globally with enterprise cohorts and 120,000+ active learners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Leadership</span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Meet our leadership team</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" alt="Alicia Hart" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Alicia Hart</h3>
            <p className="text-xs font-semibold text-indigo-600">Founder &amp; CEO</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" alt="Noah Brooks" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Noah Brooks</h3>
            <p className="text-xs font-semibold text-indigo-600">Head of Learning</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:col-span-2 md:col-span-1">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" alt="Sana Patel" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Sana Patel</h3>
            <p className="text-xs font-semibold text-indigo-600">Community Director</p>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Student Impact</span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">Learners grow with momentum and confidence.</h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">We measure success by career mobility, tangible portfolio output, and lifelong peer relationships.</p>
            </div>
            <div className="mt-6">
              <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300">Explore All Programs &rarr;</Link>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h4 className="font-bold text-slate-900">Career Transitions</h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">89% of graduates report receiving a promotion or landing a new role within 6 months.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h4 className="font-bold text-slate-900">1-on-1 Mentor Support</h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Personalized project reviews ensure learners remain on track and master key concepts.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h4 className="font-bold text-slate-900">Active Peer Alumni</h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">Access to private Slack and Discord channels for ongoing networking and collaboration.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
