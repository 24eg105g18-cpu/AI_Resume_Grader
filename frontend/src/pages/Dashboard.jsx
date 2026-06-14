import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FileUp, Eye, Trash2, Calendar, FileText, ArrowUpRight, BarChart2, Plus, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProgressCircular from '../components/ProgressCircular';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { api, user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await api.get('/resumes');
        setResumes(res.data.data);
      } catch (err) {
        console.error('Failed to fetch resumes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResumes();
  }, [api]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this analysis? This action cannot be undone.')) {
      return;
    }

    setDeletingId(id);
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(resumes.filter((r) => r._id !== id));
    } catch (err) {
      console.error('Failed to delete resume:', err);
      alert('Failed to delete the resume analysis.');
    } finally {
      setDeletingId(null);
    }
  };

  // Calculate dashboard stats
  const totalCount = resumes.length;
  const averageScore = totalCount > 0
    ? Math.round(resumes.reduce((acc, curr) => acc + curr.overallScore, 0) / totalCount)
    : 0;
  const highestScore = totalCount > 0
    ? Math.max(...resumes.map(r => r.overallScore))
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome back, {user?.name}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Here is your resume ATS optimization overview.
            </p>
          </div>
          <Link
            to="/upload"
            className="gradient-bg px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            <Plus size={16} /> Upload New Resume
          </Link>
        </div>

        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stat card 1: Average Score circular */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-dark-800/50 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Average ATS Score</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Across all uploaded versions</p>
                </div>
                <ProgressCircular score={averageScore} size={90} strokeWidth={8} label="Avg" />
              </div>

              {/* Stat card 2: Highest Score */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-dark-800/50 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Highest Score</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your peak ATS optimization level</p>
                </div>
                <ProgressCircular score={highestScore} size={90} strokeWidth={8} label="Peak" />
              </div>

              {/* Stat card 3: Resumes Count */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/50 dark:border-dark-800/50 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Total Uploads</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Resume variations analyzed</p>
                  </div>
                  <div className="p-3 bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-2xl border border-primary-200/40 dark:border-primary-800/30 shadow-sm">
                    <BarChart2 size={22} />
                  </div>
                </div>
                <div className="text-4xl font-extrabold text-slate-800 dark:text-white">
                  {totalCount} <span className="text-sm font-medium text-slate-400">files</span>
                </div>
              </div>
            </div>

            {/* Resume History List */}
            <div className="glass-panel rounded-3xl border border-slate-200/60 dark:border-dark-800/60 overflow-hidden shadow-sm">
              <div className="px-6 py-5 border-b border-slate-200/60 dark:border-dark-800/60 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <FileText size={18} className="text-slate-400" /> Resume History & Versions
                </h2>
                <span className="text-xs font-semibold text-slate-500 px-2.5 py-1 bg-slate-100 dark:bg-dark-800 border border-slate-200/50 dark:border-dark-700/50 rounded-full">
                  {resumes.length} Analyses
                </span>
              </div>

              {resumes.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center justify-center">
                  <div className="h-16 w-16 bg-slate-100 dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/50 rounded-2xl flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4 shadow-inner">
                    <FileText size={28} />
                  </div>
                  <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">No resumes analyzed yet</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mb-6">
                    Get detailed score report and optimization checklist by uploading your resume document.
                  </p>
                  <Link
                    to="/upload"
                    className="gradient-bg px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-1.5 shadow-sm"
                  >
                    Upload first resume <Plus size={16} />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100/50 dark:bg-dark-900/40 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200/60 dark:border-dark-800/60">
                        <th className="px-6 py-4">Resume Name</th>
                        <th className="px-6 py-4">ATS Grade</th>
                        <th className="px-6 py-4">Upload Date</th>
                        <th className="px-6 py-4">Job Matches</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/50 dark:divide-dark-800/50">
                      {resumes.map((resume) => (
                        <tr
                          key={resume._id}
                          className="hover:bg-slate-100/30 dark:hover:bg-dark-900/20 transition-colors text-sm"
                        >
                          <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                            {resume.fileName}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${
                              resume.overallScore >= 80
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800/30'
                                : resume.overallScore >= 60
                                ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-800/30'
                                : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-800/30'
                            }`}>
                              {resume.overallScore}%
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <Calendar size={14} />
                            {new Date(resume.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                            {resume.jobMatches?.length || 0} matched
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <Link
                                to={`/resumes/${resume._id}`}
                                className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-800 transition-all"
                                title="View Report"
                              >
                                <Eye size={16} />
                              </Link>
                              <button
                                onClick={() => handleDelete(resume._id)}
                                disabled={deletingId === resume._id}
                                className="p-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-800 transition-all"
                                title="Delete Analysis"
                              >
                                {deletingId === resume._id ? (
                                  <LoadingSpinner size="sm" />
                                ) : (
                                  <Trash2 size={16} />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
