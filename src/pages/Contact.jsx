import { LocationPinIcon, MailIcon, PhoneIcon } from '../assets/icons';

export default function Contact() {
  return (
    <main className="space-y-12 pb-16">

      {/* Hero Header */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-indigo-50 border border-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-widest">Get In Touch</span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">Let’s start a conversation.</h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Whether you have questions about course enrollment, team training, or partnership opportunities, our advisors are here to help.</p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Email Us</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">support@brightpath.edu</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Call Us</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">+1 (800) 555-0148</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <LocationPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Headquarters</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">Seattle, Washington, USA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form &amp; Sidebar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-sm lg:col-span-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Send us a message</h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">Fill out the form below and an advisor will respond within 24 hours.</p>
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
                  <input required className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="Alex Morgan" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Email</label>
                  <input required type="email" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="alex@company.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                <input className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="Course inquiry or enterprise plan" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                <textarea required rows="4" className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20" placeholder="How can we help you achieve your goals?"></textarea>
              </div>
              <button type="submit" className="w-full sm:w-auto rounded-full bg-indigo-600 px-8 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-indigo-500/25 hover:bg-indigo-700 transition">Send Message</button>
            </form>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Office Hubs</h3>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-center gap-2 font-medium">• Seattle, USA (HQ)</li>
                <li className="flex items-center gap-2 font-medium">• London, United Kingdom</li>
                <li className="flex items-center gap-2 font-medium">• Toronto, Canada</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">Support Hours</h3>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600">
                <li>Monday–Friday: 8:00 AM – 8:00 PM EST</li>
                <li>Saturday: 10:00 AM – 4:00 PM EST</li>
                <li>Sunday: Asynchronous Email Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
