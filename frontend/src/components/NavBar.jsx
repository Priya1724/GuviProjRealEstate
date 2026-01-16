import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const NavBar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = useMemo(
    () =>
      ({ isActive }) =>
        [
          'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
          isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
        ].join(' '),
    []
  );

  const navClasses = [
    'absolute left-0 right-0 top-[72px] mx-4 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card transition-all duration-200',
    'lg:static lg:mx-0 lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none'
  ];

  if (isOpen) {
    navClasses.push('translate-y-0 opacity-100');
  } else {
    navClasses.push('-translate-y-3 opacity-0 lg:translate-y-0 lg:opacity-100');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-card">
            RN
          </span>
          RealNest
        </Link>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-600 transition lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <nav className={navClasses.join(' ')}>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <NavLink to="/" className={navLinkClasses} onClick={() => setIsOpen(false)}>
              Home
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" className={navLinkClasses} onClick={() => setIsOpen(false)}>
                My Listings
              </NavLink>
            )}
            {user?.role === 'ROLE_ADMIN' && (
              <NavLink to="/admin" className={navLinkClasses} onClick={() => setIsOpen(false)}>
                Admin
              </NavLink>
            )}
          </div>
          <div className="h-px bg-slate-100 lg:hidden" />
          <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-4">
            {!isAuthenticated && (
              <>
                <NavLink
                  to="/login"
                  className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
                  onClick={() => setIsOpen(false)}
                >
                  Create account
                </NavLink>
              </>
            )}
            {isAuthenticated && (
              <>
                <p className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 lg:bg-transparent lg:text-slate-500">
                  Hi, {user?.name}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-700"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
