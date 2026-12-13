import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Building2,
  BookOpen,
  Landmark,
  CheckCircle2,
  Compass,
  Briefcase,
  Award,
  BarChart3,
  Layers,
  Users,
  Send,
  Info,
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';

const USER_CATEGORIES = [
  {
    role: 'student',
    title: 'Students',
    icon: Sparkles,
    description:
      'Assess technical and soft skills, analyze skill gaps, build a verified digital portfolio, and track internship & job applications.',
    highlights: ['Skill Mapping & Assessment', 'Digital Portfolio', 'Internship & Job Portal'],
  },
  {
    role: 'industry',
    title: 'Industries',
    icon: Building2,
    description:
      'Post internships, entry-level roles, and capstone projects, review verified candidate profiles, and launch training cohorts.',
    highlights: ['Post Opportunities', 'Applicant Management', 'Training Programs'],
  },
  {
    role: 'academician',
    title: 'Academicians',
    icon: BookOpen,
    description:
      'Join faculty internships and FDPs, propose joint R&D collaborations, request industry mentors, and host guest workshops.',
    highlights: ['Faculty Internships & FDPs', 'Research Collaborations', 'Guest Workshops'],
  },
  {
    role: 'institution',
    title: 'Institutions',
    icon: Landmark,
    description:
      'Monitor student skill readiness across departments, track internship participation, and review campus placement analytics.',
    highlights: ['Skill Analytics', 'Progress Monitoring', 'Placement Reports'],
  },
];

const KEY_FEATURES = [
  {
    icon: Compass,
    title: 'Role-Based Collaboration Portals',
    description:
      'Dedicated, structured workspaces tailored for students, industry recruiters, faculty members, institutions, and platform admins.',
  },
  {
    icon: Award,
    title: 'Skill Mapping & Assessments',
    description:
      'Interactive skill evaluations identify strengths and skill gaps, pairing students with targeted learning paths and career matches.',
  },
  {
    icon: Briefcase,
    title: 'Internships, Jobs & Live Projects',
    description:
      'Unified opportunity board connecting verified companies directly with campus talent and faculty-led capstone teams.',
  },
  {
    icon: Layers,
    title: 'Faculty & Research Sync',
    description:
      'Bridges curriculum and industry through Faculty Development Programs (FDPs), sabbaticals, and joint R&D proposals.',
  },
  {
    icon: BarChart3,
    title: 'Institution-Wide Analytics',
    description:
      'Department-level readiness metrics, internship participation rates, and exportable cohort progress summaries.',
  },
  {
    icon: Users,
    title: 'Verified Partner Governance',
    description:
      'Built-in administrative verification for industry partners and quality moderation of posted opportunities.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select Your Role & Onboard',
    description:
      'Register as a Student, Industry Partner, Academician, or Institution with role-specific profile fields.',
  },
  {
    step: '02',
    title: 'Map Skills or Publish Needs',
    description:
      'Students validate skills and build portfolios while companies and faculty publish internships, projects, and FDPs.',
  },
  {
    step: '03',
    title: 'Collaborate & Track Outcomes',
    description:
      'Apply, shortlist candidates, launch research partnerships, and monitor placement readiness from one shared platform.',
  },
];

const SAMPLE_STATS = [
  { label: 'Active Student Profiles (Sample)', value: '2,400+' },
  { label: 'Industry Partners (Sample)', value: '120+' },
  { label: 'Faculty Collaborations (Sample)', value: '85+' },
  { label: 'Partner Institutions (Sample)', value: '35+' },
];

export default function HomePage() {
  const { quickLoginByRole } = useAuth();
  const navigate = useNavigate();

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleDemoPreview = (role) => {
    quickLoginByRole(role);
    navigate(`/dashboard/${role}`);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required.';
    if (!contactForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      errors.email = 'Valid email address is required.';
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }

    setContactErrors(errors);
    if (Object.keys(errors).length === 0) {
      setContactSubmitted(true);
      setContactForm({ name: '', email: '', organization: '', message: '' });
    }
  };

  return (
    <div id="home" className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 animate-slide-up">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="teal">TALVEXIS • SIH26044</Badge>
                <span className="text-xs font-semibold text-teal-700">
                  Turning Potential into Opportunity.
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-5xl lg:text-[50px] lg:leading-[1.12]">
                Bridging the Gap Between Academia and Industry.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="text-navy-900">
                  TALVEXIS – Intelligent Academia–Industry Collaboration Platform
                </strong>{' '}
                unites students, employers, academicians, and institutions for structured skill
                mapping, verified internships, and campus placement readiness.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 text-teal-400" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition hover:border-teal-400 hover:bg-teal-50/40"
                >
                  Sign In to Portal
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  5 Role-Specific Dashboards
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  Skill Mapping & Gap Analytics
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  Live Application Tracking
                </span>
              </div>
            </div>

            {/* Clean Platform Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                      Quick Interactive Demo
                    </p>
                    <h2 className="mt-0.5 text-base font-bold text-navy-900">
                      Explore TALVEXIS Workspaces
                    </h2>
                  </div>
                  <Badge variant="teal">Demo Mode</Badge>
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  Jump directly into any role dashboard with realistic sample data:
                </p>

                <div className="mt-4 space-y-2.5">
                  {[
                    { role: 'student', label: 'Student Dashboard', sub: 'Skills, assessments, portfolio & internships' },
                    { role: 'industry', label: 'Industry Dashboard', sub: 'Post roles, projects & manage applicants' },
                    { role: 'academician', label: 'Academician Dashboard', sub: 'FDPs, research & faculty internships' },
                    { role: 'institution', label: 'Institution Dashboard', sub: 'Campus analytics & placement tracking' },
                    { role: 'admin', label: 'Admin Dashboard', sub: 'Verify partners & manage platform' },
                  ].map((item) => (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => handleDemoPreview(item.role)}
                      className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:border-teal-400 hover:bg-teal-50/40"
                    >
                      <div>
                        <p className="text-sm font-semibold text-navy-900">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.sub}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-teal-600" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four User Category Cards */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="teal">Built for Four Core Stakeholders</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              One Platform. Tailored Workspaces for Every Role.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              TALVEXIS aligns academic preparation with real industry requirements across students,
              employers, faculty, and campus placement cells.
            </p>
            <div className="mt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
              >
                About TALVEXIS & Team THE VISIONARIES (SIH26044)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {USER_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.role}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-teal-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-navy-900">{cat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {cat.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    <Link
                      to={`/register?role=${cat.role}`}
                      className="flex-1 rounded-lg bg-navy-900 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-navy-800"
                    >
                      Join as {cat.title.slice(0, -1)}
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDemoPreview(cat.role)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 hover:border-teal-400 hover:bg-teal-50/40"
                    >
                      Demo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="navy">Key Features</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Practical SaaS Workflows Without Unnecessary Complexity
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Every module is designed around measurable outcomes—skill mapping, matching,
              collaboration, and placement tracking.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900/5 text-teal-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-900">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="teal">Workflow</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              How TALVEXIS Works
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-teal-400">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section (Explicitly Sample / Demo Figures) */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-800 px-3 py-1 text-xs font-semibold text-teal-300 border border-teal-500/30">
                <Info className="h-3.5 w-3.5" />
                Sample / Demo Portal Figures
              </span>
              <h2 className="mt-2 text-2xl font-bold">Platform Capacity & Demo Metrics</h2>
            </div>
            <p className="max-w-md text-xs text-slate-300">
              Disclaimer: The figures below are illustrative sample/demo targets used for
              demonstrating portal scale, not live real-world production claims.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAMPLE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-navy-700 bg-navy-800/70 p-5"
              >
                <p className="text-3xl font-extrabold text-teal-400">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-50 py-16 sm:py-20 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge variant="teal">Contact Us</Badge>
              <h2 className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl">
                Partner With TALVEXIS
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have questions about institutional onboarding, industry partnerships, or academic
                collaborations? Send us an inquiry using the form.
              </p>
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 space-y-2">
                <p>
                  <span className="font-semibold text-navy-900">Support Desk:</span>{' '}
                  contact@talvexis.demo
                </p>
                <p>
                  <span className="font-semibold text-navy-900">Team:</span> THE VISIONARIES
                  (SIH26044)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                {contactSubmitted && (
                  <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                    Thank you! Your inquiry has been recorded on the TALVEXIS demo portal.
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g., Dr. Ananya Rao"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                    />
                    {contactErrors.name && (
                      <p className="mt-1 text-xs text-rose-600">{contactErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Email Address *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="name@institution.edu"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                    />
                    {contactErrors.email && (
                      <p className="mt-1 text-xs text-rose-600">{contactErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700">
                    Institution / Company (Optional)
                  </label>
                  <input
                    type="text"
                    value={contactForm.organization}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, organization: e.target.value })
                    }
                    placeholder="e.g., NIT Pune or NexaCloud Systems"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-slate-700">Message *</label>
                  <textarea
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="How would you like to collaborate?"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:outline-none"
                  />
                  {contactErrors.message && (
                    <p className="mt-1 text-xs text-rose-600">{contactErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  <Send className="h-4 w-4 text-teal-400" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
