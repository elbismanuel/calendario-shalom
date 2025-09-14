import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getWeekDays, DAYS_OF_WEEK_COMBINED, gregorianToHebrew, formatHebrewDateShort } from '../lib/dates';
import { getFestividadForDate } from '../lib/festividades';
import FestividadIndicator from './FestividadIndicator';

const CalendarWeek = () => {
  const { currentDateISO, setCurrentDate, setCurrentView, notas } = useCalendarStore();
  
  const weekDays = useMemo(() => getWeekDays(currentDateISO), [currentDateISO]);
  
  // Contar notas por fecha
  const notesCounts = useMemo(() => {
    const counts = {};
    notas.forEach(note => {
      counts[note.dateISO] = (counts[note.dateISO] || 0) + 1;
    });
    return counts;
  }, [notas]);
  
  const handleDayClick = (date) => {
    setCurrentDate(date);
    setCurrentView('day');
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Versión móvil - Lista vertical */}
      <div className="block sm:hidden">
        {weekDays.map((day, index) => {
          const hebrew = gregorianToHebrew(day.date);
          const notesCount = notesCounts[day.date] || 0;
          const dayInfo = DAYS_OF_WEEK_COMBINED[index];
          const festividad = getFestividadForDate(day.date);
          
          return (
            <div key={day.date} className="border-b border-slate-200 last:border-b-0">
              <button
                onClick={() => handleDayClick(day.date)}
                className="w-full p-4 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                      day.isToday ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {day.dayJs.date()}
                    </div>
                    
                    <div>
                      <div className="font-bold text-slate-900 font-hebrew" dir="rtl">
                        {dayInfo.he}
                      </div>
                      <div className="text-sm text-slate-600">
                        {dayInfo.es}
                      </div>
                      {hebrew && (
                        <div className="text-xs text-slate-500 font-hebrew">
                          {formatHebrewDateShort(hebrew)}
                        </div>
                      )}
                      {festividad && (
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-base">{festividad.emoji}</span>
                          <span className="text-sm font-medium" style={{ color: festividad.color }}>
                            {festividad.nombre}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {notesCount > 0 && (
                      <span className="inline-flex items-center justify-center w-6 h-6 text-sm bg-blue-600 text-white rounded-full">
                        {notesCount}
                      </span>
                    )}
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Versión desktop - Grilla de 7 columnas */}
      <div className="hidden sm:grid sm:grid-cols-7 gap-0">
        {weekDays.map((day, index) => {
          const hebrew = gregorianToHebrew(day.date);
          const notesCount = notesCounts[day.date] || 0;
          const dayInfo = DAYS_OF_WEEK_COMBINED[index];
          const festividad = getFestividadForDate(day.date);
          
          return (
            <div key={day.date} className="border-r border-slate-200 last:border-r-0">
              <div className={`p-2 sm:p-4 border-b border-slate-200 ${
                index === 5 ? 'bg-blue-50' : index === 6 ? 'bg-purple-50' : 'bg-slate-50'
              }`}>
                <div className="text-center">
                  <div className="text-sm font-semibold text-slate-700">
                    {dayInfo.es}
                  </div>
                  <div className="text-xs text-slate-500 font-hebrew mb-2" dir="rtl">
                    {dayInfo.he}
                  </div>
                  <div className={`text-lg font-bold mt-1 ${
                    day.isToday ? 'text-yellow-600 bg-yellow-100 rounded-full w-8 h-8 flex items-center justify-center mx-auto' : 'text-slate-900'
                  }`}>
                    {day.dayJs.date()}
                  </div>
                  {hebrew && (
                    <div className="text-xs text-slate-500 mt-1">
                      {formatHebrewDateShort(hebrew)}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="p-2 sm:p-4 min-h-32 sm:min-h-40 flex flex-col">
                {/* Festividad con emoji grande */}
                {festividad && (
                  <div className="mb-3 text-center">
                    <FestividadIndicator festividad={festividad} size="normal" />
                    <div className="mt-2 text-xs font-bold" style={{ color: festividad.color }}>
                      {festividad.nombre}
                    </div>
                  </div>
                )}
                
                <div className="flex-1 flex items-end">
                  <button
                    onClick={() => handleDayClick(day.date)}
                    className="w-full text-left p-2 sm:p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">
                        Ver día completo
                      </span>
                      {notesCount > 0 && (
                        <span className="inline-flex items-center justify-center w-6 h-6 text-xs bg-blue-600 text-white rounded-full">
                          {notesCount}
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarWeek;