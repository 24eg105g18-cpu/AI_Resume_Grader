import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UploadCloud, FileText, AlertCircle, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Upload = () => {
  const { api } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  // Analysis pipeline loading steps
  const steps = [
    'Uploading document securely...',
    'Extracting raw resume text...',
    'Grading against ATS keyword filters...',
    'Evaluating grammar and formatting...',
    'Generating career advice suggestions...'
  ];

  const triggerStepAnimation = () => {
    setLoadingStep(0);
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 2500);
    return interval;
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateFile = (selectedFile) => {
    if (!selectedFile) return false;
    const allowedExtensions = ['pdf', 'docx', 'doc'];
    const extension = selectedFile.name.split('.').pop().toLowerCase();
    
    if (!allowedExtensions.includes(extension)) {
      setError('Unsupported file type. Please upload a PDF or DOCX file.');
      return false;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File is too large. Maximum size is 5MB.');
      return false;
    }

    setError('');
    setFile(selectedFile);
    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      return setError('Please select a file to upload.');
    }

    setLoading(true);
    setError('');
    const stepInterval = triggerStepAnimation();

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await api.post('/resumes/upload', formData);
      clearInterval(stepInterval);
      navigate(`/resumes/${res.data.data._id}`);
    } catch (err) {
      clearInterval(stepInterval);
      setLoading(false);
      setError(err.response?.data?.message || 'Failed to analyze resume. Please try again.');
    }
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 transition-colors duration-200">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center">
        {loading ? (
          /* Analysis Pipeline Loader Screen */
          <div className="glass-panel p-10 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 shadow-xl max-w-lg mx-auto w-full text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="relative h-20 w-20 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-primary-100 dark:border-primary-950/40"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-primary-600 dark:border-t-primary-400 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-primary-600 dark:text-primary-400">
                <Sparkles size={24} className="animate-pulse" />
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Analyzing Your Resume</h2>
              <div className="h-6 overflow-hidden relative">
                <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 transition-all duration-500 animate-bounce">
                  {steps[loadingStep]}
                </p>
              </div>
            </div>

            {/* Pipeline progress steps bar indicators */}
            <div className="flex justify-between items-center max-w-xs mx-auto gap-1">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                    idx <= loadingStep ? 'bg-primary-600 dark:bg-primary-400' : 'bg-slate-200 dark:bg-dark-800'
                  }`}
                ></div>
              ))}
            </div>
          </div>
        ) : (
          /* Upload Card */
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200/60 dark:border-dark-800/60 shadow-xl">
            <div className="text-center max-w-md mx-auto mb-8">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Grade Your Resume
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Upload your resume in PDF or Word format to receive real-time ATS optimization metrics.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/40 text-red-700 dark:text-red-400 text-sm flex items-center gap-2.5 animate-in fade-in duration-200">
                <AlertCircle size={18} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer ${
                  dragActive
                    ? 'border-primary-500 bg-primary-50/30 dark:bg-primary-950/10'
                    : 'border-slate-300 dark:border-dark-750 hover:border-primary-400'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={onButtonClick}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.doc"
                  onChange={handleChange}
                />

                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="p-4 bg-slate-100 dark:bg-dark-900 border border-slate-200/60 dark:border-dark-800/60 rounded-full text-slate-400 dark:text-slate-500 shadow-inner">
                    <UploadCloud size={32} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 dark:text-slate-200 text-base">
                      Drag and drop your file here, or{' '}
                      <span className="text-primary-600 dark:text-primary-400 hover:underline">browse files</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX, DOC up to 5MB</p>
                  </div>
                </div>
              </div>

              {file && (
                <div className="p-4 bg-slate-100/50 dark:bg-dark-900/40 border border-slate-200/50 dark:border-dark-850/50 rounded-xl flex items-center justify-between animate-in slide-in-from-bottom-2 duration-250">
                  <div className="flex items-center space-x-3 truncate">
                    <FileText className="text-primary-500 flex-shrink-0" size={20} />
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                      {file.name}
                    </span>
                    <span className="text-xs text-slate-400 flex-shrink-0">
                      ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                    }}
                    className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={!file || loading}
                className="w-full py-4 rounded-xl gradient-bg font-semibold text-white flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Scan & Analyze Resume
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Upload;
