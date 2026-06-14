import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, FileText, Trash2, Shield, Calendar, ShieldCheck, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const { api } = useAuth();
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'resumes'
  const [users, setUsers] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'users') {
          const res = await api.get('/admin/users');
          setUsers(res.data.data);
        } else {
          const res = await api.get('/admin/resumes');
          setResumes(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab, api]);

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user? All their resumes and reports will be deleted permanently. This cannot be undone.')) {
      return;
    }

    setDeletingId(id);
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteResume = async (id) => {
    if (!window.confirm('Delete this resume grading log? The document will be removed from storage.')) {
      return;
    }

    setDeletingId(id);
    try {
      await api.delete(`/admin/resumes/${id}`);
      setResumes(resumes.filter(r => r._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete resume log.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Title */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-3 bg-amber-500/10 text-amber-600 rounded-2xl border border-amber-500/20 shadow-sm">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Admin Control Panel</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Oversee registered members and resume reports in the database.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-dark-850 mb-8">
          <button
            onClick={() => setActiveTab('users')}
            className={`py-4 px-6 font-semibold text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'users'
                ? 'border-amber-500 text-amber-600 dark:border-amber-400 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-350'
            }`}
          >
            <Users size={16} /> Manage Members ({activeTab === 'users' ? users.length : '...'})
          </button>
          <button
            onClick={() => setActiveTab('resumes')}
            className={`py-4 px-6 font-semibold text-sm border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'resumes'
                ? 'border-amber-500 text-amber-600 dark:border-amber-400 dark:text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-350'
            }`}
          >
            <FileText size={16} /> Resume Analyses Database ({activeTab === 'resumes' ? resumes.length : '...'})
          </button>
        </div>

        {/* Content list */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : activeTab === 'users' ? (
          /* USERS TABLE */
          <div className="glass-panel rounded-3xl border border-slate-200/60 dark:border-dark-800/60 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/50 dark:bg-dark-900/40 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200/60 dark:border-dark-800/60">
                    <th className="px-6 py-4">User Details</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Registered On</th>
                    <th className="px-6 py-4 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/50 dark:divide-dark-800/50 text-sm">
                  {users.map((member) => (
                    <tr key={member._id} className="hover:bg-slate-100/30 dark:hover:bg-dark-900/20 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200 flex items-center space-x-2.5">
                        <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-dark-900 flex items-center justify-center text-slate-700 dark:text-slate-450 font-bold border border-slate-250 dark:border-dark-800">
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{member.name}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Mail size={14} /> {member.email}
                      </td>
                      <td className="px-6 py-4">
                        {member.role === 'admin' ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-800/30 gap-1">
                            <ShieldCheck size={12} /> Admin
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-250 dark:bg-dark-900 dark:text-slate-400 dark:border-dark-800">
                            Member
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Calendar size={14} />
                        {new Date(member.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteUser(member._id)}
                          disabled={deletingId === member._id || member.role === 'admin'}
                          className="p-2 text-slate-450 hover:text-red-600 dark:text-slate-500 dark:hover:text-red-400 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          title="Delete Account"
                        >
                          {deletingId === member._id ? <LoadingSpinner size="sm" /> : <Trash2 size={16} />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* RESUMES TABLE */
          <div className="glass-panel rounded-3xl border border-slate-200/60 dark:border-dark-800/60 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/50 dark:bg-dark-900/40 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200/60 dark:border-dark-800/60">
                    <th className="px-6 py-4">Uploaded File</th>
                    <th className="px-6 py-4">Uploaded By</th>
                    <th className="px-6 py-4">ATS Grade</th>
                    <th className="px-6 py-4">Upload Date</th>
                    <th className="px-6 py-4 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/50 dark:divide-dark-800/50 text-sm">
                  {resumes.map((resume) => (
                    <tr key={resume._id} className="hover:bg-slate-100/30 dark:hover:bg-dark-900/20 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px]">
                        {resume.fileName}
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                        {resume.userId?.name || 'Deleted User'} ({resume.userId?.email || 'N/A'})
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200/35 dark:bg-primary-950/20 dark:text-primary-300 dark:border-primary-800/20">
                          {resume.overallScore}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Calendar size={14} />
                        {new Date(resume.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteResume(resume._id)}
                          disabled={deletingId === resume._id}
                          className="p-2 text-slate-450 hover:text-red-600 dark:text-slate-500 dark:hover:text-red-400 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-800 transition-colors"
                          title="Delete Analysis"
                        >
                          {deletingId === resume._id ? <LoadingSpinner size="sm" /> : <Trash2 size={16} />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
