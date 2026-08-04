import { useState } from 'react';
import { Link } from 'react-router-dom';


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Courses', to: '/courses' },
    { name: 'Instructors', to: '/instructors' },
    { name: 'Pricing', to: '/pricing' },
    { name: 'Blog', to: '/blog' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white shadow-md shadow-indigo-500/20">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </span>
          <span>Bright<span className="text-indigo-600">Path</span></span>
        </Link>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={toggleMenu}
          className="rounded-xl border border-slate-200/80 p-2.5 text-slate-700 hover:bg-slate-100 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Navigation Links Container */}
        <div
          className={`${
            menuOpen ? 'block' : 'hidden'
          } absolute left-0 right-0 top-full border-b border-slate-200/80 bg-white/95 backdrop-blur-2xl p-6 shadow-2xl shadow-slate-900/10 transition-all duration-200 md:static md:flex md:w-auto md:border-none md:bg-transparent md:p-0 md:shadow-none`}
        >
          <div className="flex flex-col gap-4 font-medium text-slate-600 md:flex-row md:items-center md:gap-7 md:text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition hover:text-indigo-600"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 pt-4 border-t border-slate-100 md:mt-0 md:flex-row md:items-center md:gap-3 md:pt-0 md:border-none md:ml-6">
            <Link
              to="/"
              className="rounded-full border border-slate-200/80 px-5 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
            >
              Login
            </Link>
            <Link
              to="/"
              className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2 text-center text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:shadow-indigo-500/40 hover:-translate-y-0.5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
