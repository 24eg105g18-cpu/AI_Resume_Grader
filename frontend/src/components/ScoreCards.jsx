import React from 'react';
import { Award, Briefcase, FileText, CheckCircle2 } from 'lucide-react';

const ScoreCards = ({ ats = 0, skills = 0, grammar = 0, experience = 0 }) => {
  const cards = [
    {
      title: 'ATS Optimizations',
      score: ats,
      icon: <Award className="text-primary-600 dark:text-primary-400" size={20} />,
      color: 'bg-primary-50 dark:bg-primary-950/20 border-primary-200 dark:border-primary-800/40',
      barColor: 'bg-primary-600 dark:bg-primary-500'
    },
    {
      title: 'Skills Match Score',
      score: skills,
      icon: <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" size={20} />,
      color: 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40',
      barColor: 'bg-emerald-600 dark:bg-emerald-500'
    },
    {
      title: 'Grammar & Readability',
      score: grammar,
      icon: <FileText className="text-indigo-600 dark:text-indigo-400" size={20} />,
      color: 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/40',
      barColor: 'bg-indigo-600 dark:bg-indigo-500'
    },
    {
      title: 'Experience Relevance',
      score: experience,
      icon: <Briefcase className="text-amber-600 dark:text-amber-400" size={20} />,
      color: 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40',
      barColor: 'bg-amber-600 dark:bg-amber-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {cards.map((card, idx) => (
        <div key={idx} className={`glass-card p-4 rounded-2xl border ${card.color} flex flex-col justify-between`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{card.title}</span>
            <div className="p-2 rounded-xl bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/50 shadow-sm">
              {card.icon}
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{card.score}%</span>
              <span className="text-[10px] text-slate-400 font-medium">Out of 100</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-dark-800 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-out ${card.barColor}`}
                style={{ width: `${card.score}%` }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScoreCards;
