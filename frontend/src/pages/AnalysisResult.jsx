import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FileText, CheckCircle, AlertTriangle, Lightbulb, Key, ShieldAlert,
  Sparkles, FileCode, HelpCircle, Briefcase, Download, ArrowRight, CornerDownRight, ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScoreCards from '../components/ScoreCards';
import ProgressCircular from '../components/ProgressCircular';
import LoadingSpinner from '../components/LoadingSpinner';

const AnalysisResult = () => {
  const { id } = useParams();
  const { api } = useAuth();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Extra AI generation features states
  const [activeTab, setActiveTab] = useState('feedback'); // 'feedback', 'coverletter', 'interview'
  const [coverLetterJD, setCoverLetterJD] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [generatingCL, setGeneratingCL] = useState(false);
  
  const [interviewJD, setInterviewJD] = useState('');
  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [generatingIQ, setGeneratingIQ] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/resumes/${id}`);
        setResume(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch analysis details.');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id, api]);

  // Handler for Cover Letter Generation
  const handleGenerateCoverLetter = async (e) => {
    e.preventDefault();
    if (!coverLetterJD.trim()) return;
    
    setGeneratingCL(true);
    try {
      const res = await api.post(`/resumes/${id}/cover-letter`, { jobDescription: coverLetterJD });
      setCoverLetter(res.data.data.coverLetter);
    } catch (err) {
      alert('Failed to generate cover letter. ' + (err.response?.data?.message || ''));
    } finally {
      setGeneratingCL(false);
    }
  };

  // Handler for Interview Questions Generation
  const handleGenerateInterviewQuestions = async (e) => {
    e.preventDefault();
    setGeneratingIQ(true);
    try {
      const res = await api.post(`/resumes/${id}/interview-prep`, { jobDescription: interviewJD });
      setInterviewQuestions(res.data.data.questions || []);
    } catch (err) {
      alert('Failed to generate interview questions. ' + (err.response?.data?.message || ''));
    } finally {
      setGeneratingIQ(false);
    }
  };

  // Export report as simple printable window/PDF
  const handlePrint = () => {
    window.print();
  };

  if (loading) {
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

  if (error || !resume) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950">
        <Navbar />
        <div className="flex-grow max-w-md mx-auto flex flex-col justify-center items-center p-6 text-center">
          <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 rounded-full mb-4">
            <AlertTriangle size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Analysis not found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{error || 'The grading records could not be fetched.'}</p>
          <Link to="/dashboard" className="gradient-bg px-6 py-2.5 rounded-xl font-semibold text-sm mt-6">
            Back to Dashboard
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200 print:bg-white print:text-black">
      <Navbar className="print:hidden" />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Printable / Export Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 print:hidden">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-2xl border border-primary-200/40 dark:border-primary-800/30">
              <FileText size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white truncate max-w-md">
                {resume.fileName}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Analyzed on {new Date(resume.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link
              to={`/resumes/${resume._id}/match`}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-850 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-700 dark:text-slate-200 text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Briefcase size={16} /> Match Job Description
            </Link>
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-dark-900 dark:hover:bg-dark-800 text-white text-sm font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Download size={16} /> Export PDF Report
            </button>
          </div>
        </div>

        {/* Score cards & overall score */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 items-start">
          <div className="lg:col-span-3 glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 flex flex-col items-center justify-center text-center h-full">
            <ProgressCircular score={resume.overallScore} size={150} strokeWidth={12} label="Overall Grade" />
            <h3 className="text-sm font-semibold text-slate-400 dark:text-slate-500 mt-4 uppercase tracking-wider">ATS Score Level</h3>
            <span className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
              resume.overallScore >= 80 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400' :
              resume.overallScore >= 60 ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400' :
              'bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-400'
            }`}>
              {resume.overallScore >= 80 ? 'Optimized' : resume.overallScore >= 60 ? 'Needs Tweaks' : 'Underoptimized'}
            </span>
          </div>

          <div className="lg:col-span-9 h-full flex items-center">
            <ScoreCards
              ats={resume.atsScore}
              skills={resume.skillsScore}
              grammar={resume.grammarScore}
              experience={resume.experienceScore}
            />
          </div>
        </div>

        {/* Extra Tools Tabs */}
        <div className="flex border-b border-slate-200 dark:border-dark-850 mb-8 print:hidden">
          <button
            onClick={() => setActiveTab('feedback')}
            className={`py-4 px-6 font-semibold text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'feedback'
                ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <CheckCircle size={16} /> AI Feedback & Suggestions
          </button>
          <button
            onClick={() => setActiveTab('coverletter')}
            className={`py-4 px-6 font-semibold text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'coverletter'
                ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <FileCode size={16} /> Cover Letter Generator
          </button>
          <button
            onClick={() => setActiveTab('interview')}
            className={`py-4 px-6 font-semibold text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'interview'
                ? 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <HelpCircle size={16} /> Interview Prep
          </button>
        </div>

        {/* TAB 1: Main Feedback & Suggestion Panels */}
        {activeTab === 'feedback' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Strengths / Weaknesses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Strengths Panel */}
              <div className="glass-panel p-6 rounded-3xl border border-emerald-100 dark:border-emerald-950/20 bg-emerald-50/10 dark:bg-emerald-950/5">
                <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2 mb-4">
                  <CheckCircle size={20} /> Highlighted Strengths
                </h3>
                <ul className="space-y-3.5">
                  {resume.feedback.strengths?.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-600 dark:text-slate-350 flex items-start gap-2.5 leading-relaxed">
                      <ChevronRight size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {(!resume.feedback.strengths || resume.feedback.strengths.length === 0) && (
                    <p className="text-sm text-slate-400">No specific strengths highlighted.</p>
                  )}
                </ul>
              </div>

              {/* Weaknesses Panel */}
              <div className="glass-panel p-6 rounded-3xl border border-rose-100 dark:border-rose-950/20 bg-rose-50/10 dark:bg-rose-950/5">
                <h3 className="text-base font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2 mb-4">
                  <AlertTriangle size={20} /> Key Weaknesses
                </h3>
                <ul className="space-y-3.5">
                  {resume.feedback.weaknesses?.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-600 dark:text-slate-350 flex items-start gap-2.5 leading-relaxed">
                      <ChevronRight size={16} className="text-rose-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {(!resume.feedback.weaknesses || resume.feedback.weaknesses.length === 0) && (
                    <p className="text-sm text-slate-400">No weaknesses detected. Excellent work!</p>
                  )}
                </ul>
              </div>
            </div>

            {/* Keyword Optimization & Missing Keywords */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
              <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                <Key size={20} className="text-primary-500" /> Keyword Checklist & Optimization
              </h3>
              
              {resume.feedback.keywordOptimization && (
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {resume.feedback.keywordOptimization}
                </p>
              )}

              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                Missing Keywords Detected:
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {resume.feedback.missingKeywords?.map((kw, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-dark-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    + {kw}
                  </span>
                ))}
                {(!resume.feedback.missingKeywords || resume.feedback.missingKeywords.length === 0) && (
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">
                    No critical keywords missing!
                  </p>
                )}
              </div>
            </div>

            {/* Recommended Job Roles & Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Suggestions Panel */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
                <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                  <Lightbulb size={20} className="text-amber-500" /> Actionable Improvements
                </h3>
                <ul className="space-y-3">
                  {resume.feedback.suggestions?.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-600 dark:text-slate-350 flex items-start gap-2 leading-relaxed">
                      <CornerDownRight size={14} className="text-primary-500 flex-shrink-0 mt-1 mr-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {(!resume.feedback.suggestions || resume.feedback.suggestions.length === 0) && (
                    <p className="text-sm text-slate-400">No suggestions recorded.</p>
                  )}
                </ul>
              </div>

              {/* Roles & Education Panel */}
              <div className="space-y-6">
                {/* Roles Card */}
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                    <Briefcase size={20} className="text-slate-400" /> Recommended Job Matches
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {resume.feedback.recommendedRoles?.map((role, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950/20 dark:text-primary-300 border border-primary-200/30 dark:border-primary-800/20 text-xs font-semibold"
                      >
                        {role}
                      </span>
                    ))}
                    {(!resume.feedback.recommendedRoles || resume.feedback.recommendedRoles.length === 0) && (
                      <p className="text-sm text-slate-400">No career matches suggested.</p>
                    )}
                  </div>
                </div>

                {/* Education Card */}
                {resume.feedback.educationEvaluation && (
                  <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-2.5">
                      Education Evaluation
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {resume.feedback.educationEvaluation}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* ATS Optimization Checklist */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 bg-slate-50/50 dark:bg-dark-900/30">
              <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                <ShieldAlert size={20} className="text-slate-400" /> ATS Parser Checks & Optimization Tips
              </h3>
              <ul className="space-y-3">
                {resume.feedback.atsTips?.map((tip, idx) => (
                  <li key={idx} className="text-sm text-slate-600 dark:text-slate-350 flex items-start gap-2.5">
                    <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-dark-600 mt-2 flex-shrink-0"></div>
                    <span>{tip}</span>
                  </li>
                ))}
                {(!resume.feedback.atsTips || resume.feedback.atsTips.length === 0) && (
                  <li className="text-sm text-slate-600 dark:text-slate-400">
                    Make sure to upload in clean font weights, avoid multi-column layouts, and refrain from using header/footer shapes.
                  </li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 2: Cover Letter Generator */}
        {activeTab === 'coverletter' && (
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 space-y-6 animate-in fade-in duration-200 print:hidden">
            <div className="max-w-2xl">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Sparkles size={20} className="text-primary-500" /> Cover Letter Generator
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Provide the job requirement text to write an optimized and professional cover letter, aligning your resume achievements with the role details.
              </p>
            </div>

            <form onSubmit={handleGenerateCoverLetter} className="space-y-4">
              <textarea
                value={coverLetterJD}
                onChange={(e) => setCoverLetterJD(e.target.value)}
                placeholder="Paste the target Job Description description text here..."
                rows={6}
                required
                className="block w-full p-4 border border-slate-200 dark:border-dark-800 rounded-2xl bg-slate-50/50 dark:bg-dark-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm leading-relaxed"
              />
              <button
                type="submit"
                disabled={generatingCL || !coverLetterJD.trim()}
                className="gradient-bg px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {generatingCL ? (
                  <>
                    <LoadingSpinner size="sm" /> Creating Cover Letter...
                  </>
                ) : (
                  <>
                    Generate Cover Letter <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {coverLetter && (
              <div className="p-6 bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-800 rounded-2xl space-y-4 shadow-sm animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-dark-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                    Drafted Cover Letter
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(coverLetter);
                      alert('Cover letter copied to clipboard!');
                    }}
                    className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    Copy to Clipboard
                  </button>
                </div>
                <p className="text-sm text-slate-650 dark:text-slate-300 whitespace-pre-wrap leading-relaxed font-mono">
                  {coverLetter}
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Interview Preparation questions */}
        {activeTab === 'interview' && (
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 space-y-6 animate-in fade-in duration-200 print:hidden">
            <div className="max-w-2xl">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <HelpCircle size={20} className="text-primary-500" /> AI Interview Prep Assistant
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                Generate tailored interview questions based on your qualifications and the target role description, with ideal answer advice.
              </p>
            </div>

            <form onSubmit={handleGenerateInterviewQuestions} className="space-y-4">
              <textarea
                value={interviewJD}
                onChange={(e) => setInterviewJD(e.target.value)}
                placeholder="Paste target Job Description (Optional - improves alignment with target role)..."
                rows={4}
                className="block w-full p-4 border border-slate-200 dark:border-dark-800 rounded-2xl bg-slate-50/50 dark:bg-dark-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm leading-relaxed"
              />
              <button
                type="submit"
                disabled={generatingIQ}
                className="gradient-bg px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {generatingIQ ? (
                  <>
                    <LoadingSpinner size="sm" /> Generating Questions...
                  </>
                ) : (
                  <>
                    Generate Questions <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {interviewQuestions.length > 0 && (
              <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-300">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-555">
                  Interview Checklist
                </h4>
                <div className="space-y-4">
                  {interviewQuestions.map((q, idx) => (
                    <div key={idx} className="p-5 bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-800 rounded-2xl shadow-sm space-y-3">
                      <div className="flex justify-between items-start gap-2.5">
                        <span className="text-sm font-bold text-slate-800 dark:text-white leading-relaxed">
                          Q{idx + 1}: {q.question}
                        </span>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 dark:bg-dark-800 text-slate-500 rounded border border-slate-200 dark:border-dark-700">
                          {q.type}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <strong className="text-slate-700 dark:text-slate-300">Why asked:</strong> {q.rationale}
                      </div>
                      <div className="text-xs text-slate-655 dark:text-slate-350 bg-primary-50/30 dark:bg-primary-950/10 border border-primary-100/50 dark:border-primary-800/20 p-3.5 rounded-xl leading-relaxed">
                        <strong className="text-primary-700 dark:text-primary-400">Ideal Answer Tips:</strong> {q.idealAnswerTips}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer className="print:hidden" />
    </div>
  );
};

export default AnalysisResult;
