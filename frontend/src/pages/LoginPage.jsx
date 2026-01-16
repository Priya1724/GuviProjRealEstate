import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const validationSchema = Yup.object({
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  password: Yup.string().required('Password is required')
});

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [formError, setFormError] = useState(null);

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  return (
    <section className="relative isolate overflow-hidden rounded-[40px] border border-slate-200/60 bg-white/60 px-4 py-12 shadow-[0_50px_120px_-60px_rgba(15,23,42,0.5)] backdrop-blur-lg sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="hidden flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-900 via-brand-800 to-brand-500 p-10 text-white shadow-xl lg:flex">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Welcome to RealNest
            </span>
            <h2 className="text-3xl font-semibold leading-snug">
              Unlock a streamlined dashboard for managing listings, leads, and approvals.
            </h2>
            <p className="text-sm text-white/70">
              RealNest helps agents and homeowners publish stunning listings, collaborate with administrators, and respond to interested buyers in real time.
            </p>
          </div>
          <div className="grid gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Highlights</p>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">01</span>
                Instant property publishing with image hosting
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">02</span>
                Admin approvals and status tracking built in
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">03</span>
                Smart search and filters for every visitor
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-sm rounded-[28px] border border-slate-200/60 bg-white/80 p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.5)] backdrop-blur">
            <div className="mb-8 space-y-2 text-center">
              <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
              <p className="text-sm text-slate-500">Sign in to manage your listings and connect with buyers.</p>
            </div>

            <Formik
              initialValues={{ email: '', password: '' }}
              validationSchema={validationSchema}
              onSubmit={async (values, { setSubmitting }) => {
                setFormError(null);
                try {
                  await login(values);
                  navigate(redirectTo, { replace: true });
                } catch (err) {
                  setFormError(err.response?.data?.message || 'Invalid email or password');
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-4" noValidate>
                  {formError && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      {formError}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="form-label" htmlFor="email">
                      Email address
                    </label>
                    <Field name="email" type="email" className="form-control" placeholder="you@example.com" />
                    <ErrorMessage component="div" className="form-error" name="email" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="form-label" htmlFor="password">
                      Password
                    </label>
                    <Field name="password" type="password" className="form-control" placeholder="••••••••" />
                    <ErrorMessage component="div" className="form-error" name="password" />
                  </div>

                  <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in…' : 'Login'}
                  </button>
                </Form>
              )}
            </Formik>

            <p className="mt-6 text-center text-sm text-slate-500">
              Need an account?{' '}
              <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
