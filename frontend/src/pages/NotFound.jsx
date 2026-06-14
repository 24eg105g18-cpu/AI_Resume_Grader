import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-md mx-auto flex flex-col justify-center items-center p-6 text-center">
        <div className="p-4 bg-primary-100 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 rounded-full mb-4 shadow-sm border border-primary-200/40 dark:border-primary-800/30">
          <FileQuestion size={36} className="animate-bounce" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Page Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed max-w-xs">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/dashboard"
          className="gradient-bg px-6 py-3 rounded-xl font-semibold text-sm mt-8 inline-flex items-center gap-1.5"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
