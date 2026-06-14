import React from 'react';
import { Link } from 'react-router-dom';
import { FileUp, Search, Cpu, Sparkles, CheckCircle, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-24">
        {/* Abstract Blur Backgrounds */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-400/20 dark:bg-primary-600/10 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-600/10 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-100/50 dark:bg-primary-950/30 border border-primary-200/40 dark:border-primary-800/30 mb-8 animate-in fade-in duration-300">
            <Sparkles size={16} className="text-primary-600 dark:text-primary-400" />
            <span className="text-xs font-semibold text-primary-800 dark:text-primary-300">
              Powered by advanced GPT-4 & Gemini AI Models
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight mb-6">
            Land more interviews with <span className="bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent dark:from-primary-400 dark:to-indigo-300">AI-powered resume feedback</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            Upload your resume and immediately scan it against ATS filters, find missing keywords, evaluate your experience depth, and match jobs in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-700 hover:to-indigo-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-primary-500/10 hover:shadow-primary-700/20 transition-all hover:-translate-y-0.5">
              Grade Your Resume Free <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-800 text-slate-700 dark:text-slate-200 font-semibold flex items-center justify-center hover:bg-slate-50 dark:hover:bg-dark-800 transition-colors">
              Sign In
            </Link>
          </div>

          {/* Feature Badge Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-20 text-slate-500 dark:text-slate-400 border-t border-slate-200/50 dark:border-dark-800/40 pt-10">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">100%</span>
              <span className="text-xs uppercase font-bold tracking-wider">ATS Compliant</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">&lt; 10s</span>
              <span className="text-xs uppercase font-bold tracking-wider">Analysis Time</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">98%</span>
              <span className="text-xs uppercase font-bold tracking-wider">Accuracy rate</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">24/7</span>
              <span className="text-xs uppercase font-bold tracking-wider">Career Coaching</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="py-20 bg-white dark:bg-dark-900/40 border-y border-slate-200/50 dark:border-dark-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Complete AI Resume Suite</h2>
            <p className="text-slate-600 dark:text-slate-400">Everything you need to optimize your application, beat automated ATS screening, and get hired faster.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-card p-8 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6">
                  <FileUp size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Instant Grading</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Upload PDF or DOCX resumes. Our system immediately extracts details and grades overall, skills, experience, and grammar sections.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Circular progress scores</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Formatting evaluations</li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                  <Search size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Job Description Matching</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Paste target job requirements and analyze alignment instantly. Find missing skills, suggested keywords, and tailor suggestions.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Match percentage display</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Missing keyword warnings</li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col justify-between">
              <div>
                <div className="h-12 w-12 rounded-2xl bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-6">
                  <Cpu size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">AI Career Utilities</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  Create optimized cover letters and prepare for technical interviews with questions generated from your experience background.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Tailored cover letters</li>
                <li className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Custom interview prep panels</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
