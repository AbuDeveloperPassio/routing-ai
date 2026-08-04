import { Link } from 'react-router-dom';
import { ArrowRightIcon, BoltIcon, CareerGrowthIcon, GlobalNetworkIcon, SearchIcon, SparkleIcon, StarIcon } from '../assets/icons';

export default function Home() {
  return (
    <main className="space-y-16 lg:space-y-24">

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="glass-card overflow-hidden rounded-3xl border border-white/80 p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/80 px-4 py-1.5 text-xs font-semibold text-indigo-700">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
                <span>New • AI-powered learning paths</span>
              </div>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.15]">
                Learn faster with world-class education built for <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">modern careers</span>.
              </h1>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                Join premium programs taught by leaders from top universities and global tech innovators. Build future-ready skills with flexible, outcome-driven learning.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link to="/courses" className="btn-modern rounded-full px-7 py-3.5 text-center font-semibold text-white">Explore Courses</Link>
                <Link to="/about" className="rounded-full border border-slate-200 bg-white px-7 py-3.5 text-center font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600 shadow-sm">Why BrightPath</Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    <StarIcon className="h-5 w-5 fill-current" />
                  </div>
                  <span className="font-bold text-slate-800">4.9/5</span> rating
                </div>
                <div className="h-4 w-px bg-slate-200"></div>
                <div><span className="font-bold text-slate-800">120k+</span> learners</div>
                <div className="h-4 w-px bg-slate-200"></div>
                <div><span className="font-bold text-slate-800">24/7</span> live support</div>
              </div>
            </div>

            {/* Featured Hero Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-indigo-100 bg-gradient-to-b from-indigo-50/50 to-white p-6 shadow-xl shadow-indigo-500/10">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Featured Program</span>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">AI Product Design</h2>
                  </div>
                  <span className="rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-700">Popular</span>
                </div>
                <div className="relative overflow-hidden rounded-2xl">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" alt="Students collaborating" className="h-48 sm:h-56 w-full object-cover transition duration-300 hover:scale-105" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-white p-3.5 border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-400">Duration</p>
                    <p className="mt-0.5 font-bold text-slate-800">6 Weeks</p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-400">Mentorship</p>
                    <p className="mt-0.5 font-bold text-slate-800">Live Sessions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-100 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Course Search</span>
              <h3 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">Find your next learning experience</h3>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative w-full sm:w-80">
                <input className="w-full rounded-full border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="Search by skill or topic..." />
                <SearchIcon className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
              </div>
              <Link to="/courses" className="rounded-full bg-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-700 transition">Search</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-slate-200/60 bg-slate-50/50 p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Trusted Partners</p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">Backed by industry leaders and universities</h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-slate-600">
            <span className="rounded-xl bg-white px-5 py-2.5 shadow-sm border border-slate-200/60">Google</span>
            <span className="rounded-xl bg-white px-5 py-2.5 shadow-sm border border-slate-200/60">Microsoft</span>
            <span className="rounded-xl bg-white px-5 py-2.5 shadow-sm border border-slate-200/60">Coursera</span>
            <span className="rounded-xl bg-white px-5 py-2.5 shadow-sm border border-slate-200/60">HarvardX</span>
          </div>
        </div>
      </section>

      {/* Featured Courses Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Featured Programs</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">High-impact courses for every goal</h2>
          </div>
          <Link to="/courses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700">View all <ArrowRightIcon className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">Design</span>
              <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                <StarIcon className="h-4 w-4 fill-current" /> 4.9
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">UI/UX Excellence</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Master user research, prototyping, and modern product design workflows.</p>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <span>8 Weeks</span>
              <span>4.8k Learners</span>
            </div>
          </article>
          {/* Card 2 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">Business</span>
              <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                <StarIcon className="h-4 w-4 fill-current" /> 4.8
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Leadership Essentials</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Develop strategic thinking and leadership confidence for modern teams.</p>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <span>5 Weeks</span>
              <span>3.2k Learners</span>
            </div>
          </article>
          {/* Card 3 */}
          <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-600">Tech</span>
              <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                <StarIcon className="h-4 w-4 fill-current" /> 5.0
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition">Data Analytics for Teams</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">Turn complex data into meaningful decisions with hands-on analytics practice.</p>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              <span>10 Weeks</span>
              <span>6.5k Learners</span>
            </div>
          </article>
        </div>
      </section>

      {/* Learning Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-8 text-white shadow-xl lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Learning Categories</span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold leading-tight">Choose a path that fits your career goals.</h2>
              <p className="mt-4 text-sm sm:text-base text-indigo-100/90 leading-relaxed">From digital product design to strategic management, we offer curated learning paths for every milestone.</p>
            </div>
            <div className="mt-8">
              <Link to="/courses" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-900 shadow-md transition hover:bg-indigo-50">View All Categories &rarr;</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <CareerGrowthIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Career Growth</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">Advance your current role with high-demand practical skillsets.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <SparkleIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Expert Mindset</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">Learn directly from senior practitioners shaping industry trends.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <BoltIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Launch Fast</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">Build real portfolio projects in real-world environments.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <GlobalNetworkIcon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Global Network</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">Connect with ambitious peers across 40+ countries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 sm:gap-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">98%</p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">Completion Rate</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">35k+</p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">Projects Completed</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">92%</p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">Career Advancement</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-600">4.9/5</p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">Student Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Instructor Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">World-Class Mentors</span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Learn from top industry practitioners</h2>
          </div>
          <Link to="/instructors" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Meet All Mentors &rarr;</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" alt="Maya Chen" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Maya Chen</h3>
            <p className="text-xs font-semibold text-indigo-600">Product Design Lead</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Turning complex user problems into crisp digital products using scalable systems.</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" alt="Luis Alvarez" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Luis Alvarez</h3>
            <p className="text-xs font-semibold text-indigo-600">Growth Strategist</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Combining data analytics and high-impact storytelling to scale venture-backed products.</p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md sm:col-span-2 lg:col-span-1">
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80" alt="Nadia Singh" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-indigo-100" />
            <h3 className="mt-4 text-lg font-bold text-slate-900">Nadia Singh</h3>
            <p className="text-xs font-semibold text-indigo-600">AI Innovation Specialist</p>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Guiding practical machine learning and prompt engineering workflows for modern teams.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">FAQ</span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">Everything you need to know before enrolling.</h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">Have additional questions? Reach out to our student support team anytime.</p>
            </div>
            <div className="mt-6">
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300">Contact Support &rarr;</Link>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <details className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm" open>
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
                <span>How flexible is the learning schedule?</span>
                <span className="ml-2 text-indigo-600 transition group-open:rotate-180">&darr;</span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Our programs are 100% self-paced with weekly live office hours, asynchronous peer review, and lifetime access to lesson materials.</p>
            </details>
            <details className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
                <span>Do I receive a verified certificate?</span>
                <span className="ml-2 text-indigo-600 transition group-open:rotate-180">&darr;</span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">Yes! Every graduate earns an industry-recognized digital certificate shareable on LinkedIn and portfolios.</p>
            </details>
            <details className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between font-bold text-slate-900">
                <span>Are there enterprise or team packages?</span>
                <span className="ml-2 text-indigo-600 transition group-open:rotate-180">&darr;</span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">We offer customized team cohorts, volume billing, and private mentorship channels for corporate partners.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 p-8 sm:p-12 text-white shadow-2xl shadow-indigo-500/20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-200">Stay Ahead</span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold">Get weekly learning insights &amp; course drops.</h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row w-full lg:w-auto">
              <input className="rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/70 focus:bg-white/20 focus:outline-none w-full sm:w-72" placeholder="Enter your work email" />
              <button className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-indigo-900 shadow-lg hover:bg-slate-100 transition">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
