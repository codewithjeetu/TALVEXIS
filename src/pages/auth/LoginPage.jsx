import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, AlertCircle, UserCheck } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useAuth } from '../../context/AuthContext';

const DEMO_ACCOUNTS = [
  { role: 'student', label: 'Student', email: 'aarav.student@demo.edu' },
  { role: 'industry', label: 'Industry', email: 'priya.hr@nexacloud.demo' },
  { role: 'academician', label: 'Academician', email: 'meera.iyer@nit.demo.edu' },
  { role: 'institution', label: 'Institution', email: 'placement@nit.demo.edu' },
  { role: 'admin', label: 'Admin', email: 'admin@talvexis.demo' },
];

export default function LoginPage() {
  const { login, quickLoginByRole } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (!validate()) return;

    const result = login({ email, password, role: role || undefined });
    if (!result.ok) {
      setAuthError(result.error);
      return;
    }
    navigate(`/dashboard/${result.user.role}`);
  };

  const handleQuickDemo = (demoRole) => {
    const result = quickLoginByRole(demoRole);
    if (result.ok) {
      navigate(`/dashboard/${result.user.role}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-12">
          {/* Login Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              Turning Potential into Opportunity.
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy-900">Sign In to TALVEXIS</h1>
            <p className="mt-1 text-sm text-slate-500">
              Access your student, industry, academician, institution, or admin portal.
            </p>

            {authError && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Email Address</label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.edu"
                    className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                </div>
                {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Role (Optional check)
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                >
                  <option value="">Auto-detect from account</option>
                  <option value="student">Student</option>
                  <option value="industry">Industry</option>
                  <option value="academician">Academician</option>
                  <option value="institution">Institution</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Sign In
                <ArrowRight className="h-4 w-4 text-teal-400" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              Don’t have an account?{' '}
              <Link to="/register" className="font-semibold text-teal-700 hover:underline">
                Register here
              </Link>
            </p>
          </div>

          {/* 1-Click Demo Role Access */}
          <div className="lg:col-span-5 rounded-2xl border border-navy-800 bg-navy-900 p-6 text-white shadow-sm sm:p-7">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-teal-400" />
              <h2 className="text-base font-bold">Quick Demo Accounts</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              For evaluation, click any role below to sign in immediately, or use its email with
              password <code className="rounded bg-navy-800 px-1.5 py-0.5 text-teal-300">password123</code>.
            </p>

            <div className="mt-5 space-y-2.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => handleQuickDemo(acc.role)}
                  className="flex w-full items-center justify-between rounded-xl border border-navy-700 bg-navy-800/80 px-4 py-3 text-left transition hover:border-teal-400/50 hover:bg-navy-800"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{acc.label} Portal</p>
                    <p className="text-[11px] text-teal-300">{acc.email}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-teal-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
