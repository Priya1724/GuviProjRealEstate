import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

const validationSchema = Yup.object({
  name: Yup.string().min(3, 'Name is too short').required('Name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm your password')
});

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formError, setFormError] = useState(null);

  return (
    <section className="relative isolate overflow-hidden rounded-[40px] border border-slate-200/60 bg-white/60 px-4 py-12 shadow-[0_50px_120px_-60px_rgba(15,23,42,0.5)] backdrop-blur-lg sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-slate-900/10 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <aside className="hidden overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-500 via-brand-600 to-slate-900 p-10 text-white shadow-xl lg:flex lg:flex-col lg:justify-between">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Build your portfolio
            </span>
            <h2 className="text-3xl font-semibold leading-snug">
              Create your RealNest account and publish your first property in minutes.
            </h2>
            <p className="text-sm text-white/75">
              Upload high-impact visuals, craft compelling descriptions, and connect with potential buyers. RealNest combines modern marketing tools with admin workflows you can trust.
            </p>
          </div>
          <div className="grid gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Why agents choose us</p>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">01</span>
                Cloudinary-powered image management for crisp galleries
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">02</span>
                Insightful dashboard with approval and performance signals
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">03</span>
                Secure JWT-based access for teams and administrators
              </li>
            </ul>
          </div>
        </aside>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-xl rounded-[28px] border border-slate-200/60 bg-white/85 p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.5)] backdrop-blur">
            <div className="mb-8 space-y-2 text-center">
              <h2 className="text-2xl font-semibold text-slate-900">Create your RealNest account</h2>
              <p className="text-sm text-slate-500">
                List properties, manage leads, and connect with serious buyers from a single dashboard.
              </p>
            </div>

            <Formik
              initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
              validationSchema={validationSchema}
              onSubmit={async ({ name, email, password }, { setSubmitting }) => {
                setFormError(null);
                try {
                  await register({ name, email, password });
                  navigate('/dashboard', { replace: true });
                } catch (err) {
                  setFormError(err.response?.data?.message || 'Unable to register');
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-5" noValidate>
                  {formError && (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      {formError}
                    </div>
                  )}

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="form-label" htmlFor="name">
                        Full name
                      </label>
                      <Field name="name" type="text" className="form-control" placeholder="Jane Doe" />
                      <ErrorMessage component="div" className="form-error" name="name" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="form-label" htmlFor="email">
                        Email address
                      </label>
                      <Field name="email" type="email" className="form-control" placeholder="you@example.com" />
                      <ErrorMessage component="div" className="form-error" name="email" />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="form-label" htmlFor="password">
                        Password
                      </label>
                      <Field name="password" type="password" className="form-control" placeholder="Create a password" />
                      <ErrorMessage component="div" className="form-error" name="password" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="form-label" htmlFor="confirmPassword">
                        Confirm password
                      </label>
                      <Field name="confirmPassword" type="password" className="form-control" placeholder="Repeat password" />
                      <ErrorMessage component="div" className="form-error" name="confirmPassword" />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating account…' : 'Register'}
                  </button>
                </Form>
              )}
            </Formik>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
