import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, ArrowLeft, Sparkles, CheckCircle, AlertTriangle, Lightbulb, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProgressCircular from '../components/ProgressCircular';
import LoadingSpinner from '../components/LoadingSpinner';

const JobMatch = () => {
  const { id } = useParams();
  const { api } = useAuth();
  const [resume, setResume] = useState(null);
  const [loadingResume, setLoadingResume] = useState(true);
  const [matching, setMatching] = useState(false);
  const [matchResult, setMatchResult] = useState(null);
  
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await api.get(`/resumes/${id}`);
        setResume(res.data.data);
      } catch (err) {
        setError('Failed to fetch resume details.');
      } finally {
        setLoadingResume(false);
      }
    };
    fetchResume();
  }, [id, api]);

  const handleMatch = async (e) => {
    e.preventDefault();
    if (!jobDescription.trim()) return;

    setMatching(true);
    setMatchResult(null);
    setError('');

    try {
      const res = await api.post(`/resumes/${id}/match`, {
        jobTitle,
        jobDescription
      });
      setMatchResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to compare resume with job description.');
    } finally {
      setMatching(false);
    }
  };

  if (loadingResume) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to={`/resumes/${id}`}
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-primary-600 dark:hover:text-primary-400 gap-1"
          >
            <ArrowLeft size={14} /> Back to Analysis
          </Link>
        </div>

        {/* Heading */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl border border-indigo-200/40 dark:border-indigo-800/30 shadow-sm">
            <Briefcase size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Job Description Matching</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Compare <span className="font-semibold text-slate-700 dark:text-slate-200">{resume?.fileName}</span> against target role expectations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Inputs Form */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Role details</h3>

            <form onSubmit={handleMatch} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Job Title (Optional)
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  className="block w-full px-4 py-2.5 border border-slate-200 dark:border-dark-800 rounded-xl bg-slate-50/50 dark:bg-dark-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Job Description Requirements
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the key qualification list, tech stack, and role duties from the job listing here..."
                  rows={8}
                  required
                  className="block w-full p-4 border border-slate-200 dark:border-dark-800 rounded-2xl bg-slate-50/50 dark:bg-dark-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm leading-relaxed"
                />
              </div>

              {error && (
                <div className="p-3.5 bg-red-50 dark:bg-red-950/20 text-red-600 rounded-xl text-xs flex items-center gap-2 border border-red-200/50 dark:border-red-800/30">
                  <AlertTriangle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={matching || !jobDescription.trim()}
                className="w-full py-3.5 rounded-xl gradient-bg font-semibold text-white flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {matching ? (
                  <>
                    <LoadingSpinner size="sm" /> Matching resume...
                  </>
                ) : (
                  <>
                    Analyze Alignment <Sparkles size={16} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Panel: Match Results Output */}
          <div className="lg:col-span-7 space-y-6">
            {matching ? (
              <div className="glass-panel p-12 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col items-center justify-center text-center space-y-4 shadow-sm min-h-[400px]">
                <div className="h-10 w-10 border-4 border-primary-100 dark:border-primary-950/40 border-t-primary-600 animate-spin rounded-full"></div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">Comparing Qualifications</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                    Aligning resume bullets and technologies with requirements to generate matching score...
                  </p>
                </div>
              </div>
            ) : matchResult ? (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Score and Overview */}
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
                  <ProgressCircular score={matchResult.matchPercentage} size={110} strokeWidth={9} label="Job Match" />
                  <div className="text-center sm:text-left space-y-2">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                      Match Grade: {matchResult.matchPercentage}%
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
                      {matchResult.matchPercentage >= 75
                        ? 'Excellent qualification overlap. Your resume is well-tailored for this target role.'
                        : matchResult.matchPercentage >= 50
                        ? 'Moderate match. Consider adding missing skills and keywords listed below to boost compliance.'
                        : 'Low match. Significant revisions or qualification additions are needed for this opening.'}
                    </p>
                  </div>
                </div>

                {/* Missing Skills and Keywords Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Missing Skills Card */}
                  <div className="glass-panel p-6 rounded-3xl border border-rose-100 dark:border-rose-950/20 bg-rose-50/10 dark:bg-rose-950/5">
                    <h4 className="text-sm font-bold text-rose-800 dark:text-rose-400 flex items-center gap-1.5 mb-3">
                      <AlertTriangle size={18} /> Missing Skills
                    </h4>
                    <ul className="space-y-2.5">
                      {matchResult.missingSkills?.map((skill, idx) => (
                        <li key={idx} className="text-xs text-slate-655 dark:text-slate-350 flex items-start gap-2 leading-relaxed">
                          <ChevronRight size={14} className="text-rose-500 flex-shrink-0 mt-0.5" />
                          <span>{skill}</span>
                        </li>
                      ))}
                      {(!matchResult.missingSkills || matchResult.missingSkills.length === 0) && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle size={14} /> Full skills overlap!
                        </p>
                      )}
                    </ul>
                  </div>

                  {/* Suggested Keywords Card */}
                  <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
                    <h4 className="text-sm font-bold text-slate-850 dark:text-slate-200 flex items-center gap-1.5 mb-3">
                      <Sparkles size={18} className="text-primary-500" /> Keywords to Add
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {matchResult.suggestedKeywords?.map((kw, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-dark-800 text-[10px] font-bold text-slate-600 dark:text-slate-350 rounded-lg"
                        >
                          + {kw}
                        </span>
                      ))}
                      {(!matchResult.suggestedKeywords || matchResult.suggestedKeywords.length === 0) && (
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle size={14} /> Keyword optimizations checked!
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tailoring Recommendations */}
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5 mb-4">
                    <Lightbulb size={18} className="text-amber-500" /> Tailoring Checklist
                  </h4>
                  <ul className="space-y-3.5">
                    {matchResult.tailoringRecommendations?.map((rec, idx) => (
                      <li key={idx} className="text-xs text-slate-650 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed">
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-dark-600 mt-2 flex-shrink-0"></div>
                        <span>{rec}</span>
                      </li>
                    ))}
                    {(!matchResult.tailoringRecommendations || matchResult.tailoringRecommendations.length === 0) && (
                      <p className="text-xs text-slate-400">No specific improvements recommended.</p>
                    )}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="glass-panel p-12 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col items-center justify-center text-center space-y-4 shadow-sm min-h-[400px]">
                <div className="p-4 bg-slate-100 dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/50 rounded-2xl text-slate-400 dark:text-slate-500 shadow-inner">
                  <Briefcase size={28} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">Awaiting Job Requirements</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                    Enter the job title and requirements on the left, then click analyze to scan matching compliance.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobMatch;
