import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold">B</span>
            <span>BrightPath</span>
          </Link>
          <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">Empowering ambitious professionals with world-class online courses and career-accelerating skills.</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600">
            <li><Link to="/about" className="hover:text-indigo-600 transition">About Us</Link></li>
            <li><Link to="/courses" className="hover:text-indigo-600 transition">Courses</Link></li>
            <li><Link to="/blog" className="hover:text-indigo-600 transition">Latest Blog</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 transition">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Top Programs</h4>
          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600">
            <li><Link to="/courseDetails" className="hover:text-indigo-600 transition">AI Product Design</Link></li>
            <li><Link to="/courseDetails" className="hover:text-indigo-600 transition">UI/UX Excellence</Link></li>
            <li><Link to="/courseDetails" className="hover:text-indigo-600 transition">Leadership Essentials</Link></li>
            <li><Link to="/courseDetails" className="hover:text-indigo-600 transition">Data Analytics</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Contact</h4>
          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600">
            <li>Email: support@brightpath.edu</li>
            <li>Phone: +1 (800) 555-0148</li>
            <li>Location: Seattle, WA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-6 text-center text-xs text-slate-500">
        © <span>{year}</span> BrightPath Academy. All rights reserved.
      </div>
    </footer>
  );
}
