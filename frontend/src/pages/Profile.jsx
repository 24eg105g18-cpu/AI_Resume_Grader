import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, ShieldAlert, Award, Calendar, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center">
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 shadow-xl max-w-xl mx-auto w-full">
          <div className="flex flex-col items-center text-center pb-8 border-b border-slate-200 dark:border-dark-850">
            <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-primary-600 to-indigo-500 flex items-center justify-center text-white text-4xl font-black shadow-md border-4 border-white dark:border-dark-950 mb-4">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{user?.name}</h1>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border mt-2.5 ${
              user?.role === 'admin' 
                ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/20 dark:border-amber-800/40 dark:text-amber-400' 
                : 'bg-primary-50 border-primary-200 text-primary-700 dark:bg-primary-950/20 dark:border-primary-800/40 dark:text-primary-400'
            }`}>
              {user?.role === 'admin' ? 'Administrator' : 'Premium Member'}
            </span>
          </div>

          <div className="py-8 space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-slate-100 dark:bg-dark-900 text-slate-450 dark:text-slate-500 rounded-xl border border-slate-200/50 dark:border-dark-800/50 shadow-inner">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Email Address</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="p-3 bg-slate-100 dark:bg-dark-900 text-slate-450 dark:text-slate-500 rounded-xl border border-slate-200/50 dark:border-dark-800/50 shadow-inner">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Account Created</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' }) : 'June 11, 2026'}
                </p>
              </div>
            </div>

            {user?.role === 'admin' && (
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-xl border border-amber-100/50 dark:border-amber-900/20">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Permissions Level</p>
                  <p className="text-sm font-semibold text-slate-850 dark:text-slate-250 mt-0.5">Full System Admin Access</p>
                </div>
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-dark-850">
            <button
              onClick={handleLogout}
              className="w-full py-3.5 px-4 rounded-xl border border-red-200 dark:border-red-950/50 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-650 dark:text-red-400 font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              Sign Out Account <LogOut size={16} />
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
