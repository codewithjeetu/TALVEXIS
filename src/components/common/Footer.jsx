import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo light showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              <strong className="text-white">
                TALVEXIS – Intelligent Academia–Industry Collaboration Platform
              </strong>{' '}
              connects students, industry partners, academicians, and educational institutions for
              structured skill mapping, internships, research, and placement readiness.
            </p>
            <div className="mt-4 rounded-xl border border-navy-800 bg-navy-900/70 p-3.5 text-xs text-slate-300">
              <p>
                <span className="font-semibold text-teal-400">SIH26044</span> • Team{' '}
                <span className="font-semibold text-white">THE VISIONARIES</span>
              </p>
              <p className="mt-1 text-slate-400">
                Jeetu Choudhary • Aditya Choudhary • Divyansh
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Platform</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-teal-300 transition-colors">
                  About TALVEXIS
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-teal-300 transition-colors">
                  Portal Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-teal-300 transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <a href="/#features" className="hover:text-teal-300 transition-colors">
                  Key Features
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact Info</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-400" />
                <span>contact@talvexis.demo</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-400" />
                <span>+91 80 4000 1200 (Demo)</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-400" />
                <span>Bengaluru & Pune Innovation Hub</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} TALVEXIS — Turning Potential into Opportunity. Built by THE
            VISIONARIES.
          </p>
          <p>Problem Statement ID: SIH26044 • Sample demonstration figures clearly labeled.</p>
        </div>
      </div>
    </footer>
  );
}
