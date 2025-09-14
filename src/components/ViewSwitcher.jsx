import React from 'react';
import { useCalendarStore } from '../store/useCalendarStore';

const ViewSwitcher = () => {
  const { currentView, setCurrentView } = useCalendarStore();
  
  const views = [
    { key: 'month', label: 'Mes', shortLabel: 'M', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { key: 'week', label: 'Semana', shortLabel: 'S', icon: 'M9 5H7a2 2 0 00-2 2v6a2 2 0 002 2h2m0-10h10a2 2 0 012 2v6a2 2 0 01-2 2H9m0-10V9a2 2 0 002 2h2m-4-4v4' },
    { key: 'day', label: 'Día', shortLabel: 'D', icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' }
  ];
  
  return (
    <div className="flex bg-slate-700/50 rounded-lg p-1 shadow-inner">
      {views.map((view) => (
        <button
          key={view.key}
          onClick={() => setCurrentView(view.key)}
          className={`flex items-center justify-center sm:space-x-2 px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 min-w-0 ${
            currentView === view.key
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
              : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
          }`}
          aria-pressed={currentView === view.key}
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={view.icon} />
          </svg>
          <span className="hidden sm:inline">{view.label}</span>
          <span className="sm:hidden">{view.shortLabel}</span>
        </button>
      ))}
    </div>
  );
};

export default ViewSwitcher;