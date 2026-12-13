import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  Building2,
  BookOpen,
  Landmark,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useAuth } from '../../context/AuthContext';

const ROLE_OPTIONS = [
  {
    id: 'student',
    title: 'Student',
    icon: Sparkles,
    orgLabel: 'College / University Name',
    orgPlaceholder: 'e.g., National Institute of Technology',
  },
  {
    id: 'industry',
    title: 'Industry',
    icon: Building2,
    orgLabel: 'Company Name',
    orgPlaceholder: 'e.g., NexaCloud Systems',
  },
  {
    id: 'academician',
    title: 'Academician',
    icon: BookOpen,
    orgLabel: 'Institution / University',
    orgPlaceholder: 'e.g., NIT Pune',
  },
  {
    id: 'institution',
    title: 'Institution',
    icon: Landmark,
    orgLabel: 'Official Institution Name',
    orgPlaceholder: 'e.g., Pune Institute of Engineering',
  },
];

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role');
  const validInitialRole = ROLE_OPTIONS.some((r) => r.id === initialRole)
    ? initialRole
    : 'student';

  const [role, setRole] = useState(validInitialRole);
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    department: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialRole && ROLE_OPTIONS.some((r) => r.id === initialRole)) {
      setRole(initialRole);
    }
  }, [initialRole]);

  const activeRoleMeta = ROLE_OPTIONS.find((r) => r.id === role) || ROLE_OPTIONS[0];

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Full name is required (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.organization.trim()) {
      next.organization = `${activeRoleMeta.orgLabel} is required.`;
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      role,
      organization: form.organization,
      department: form.department,
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    navigate(`/dashboard/${result.user.role}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Turning Potential into Opportunity.
          </p>
          <h1 className="mt-1 text-2xl font-bold text-navy-900">Create Your TALVEXIS Account</h1>
          <p className="mt-1 text-sm text-slate-500">
            Select your user role and fill in your profile details to get started.
          </p>

          {submitError && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Role Selection Cards */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                1. Select Your Role *
              </label>
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ROLE_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const selected = role === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRole(opt.id)}
                      className={`flex flex-col items-center justify-center rounded-xl border p-3.5 text-center transition ${
                        selected
                          ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-teal-50/40'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${selected ? 'text-teal-400' : 'text-navy-900'}`} />
                      <span className="mt-2 text-xs font-semibold">{opt.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@organization.edu"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {activeRoleMeta.orgLabel} *
                </label>
                <input
                  type="text"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder={activeRoleMeta.orgPlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
                {errors.organization && (
                  <p className="mt-1 text-xs text-rose-600">{errors.organization}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {role === 'industry' ? 'Industry Sector' : 'Department / Specialization'}
                </label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  placeholder={
                    role === 'industry' ? 'e.g., Cloud & SaaS' : 'e.g., Computer Science'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Password *</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Minimum 6 characters"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
                {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="Re-enter password"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Create {activeRoleMeta.title} Account
              <ArrowRight className="h-4 w-4 text-teal-400" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-teal-700 hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
