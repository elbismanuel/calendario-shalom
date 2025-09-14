import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getWeekDays, DAYS_OF_WEEK_COMBINED, gregorianToHebrew, formatHebrewDateShort } from '../lib/dates';
import { getFestividadForDate } from '../lib/festividades';
import FestividadIndicator from './FestividadIndicator';

const CalendarWeek = () => {
  const { currentDateISO, setCurrentDate, setCurrentView, notas } = useCalendarStore();
  
  const weekDays = useMemo(() => getWeekDays(currentDateISO), [currentDateISO]);
  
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
    <>
      {/* VERSIÓN MÓVIL - Lista vertical tipo agenda */}
      <div className="md:hidden bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="divide-y divide-slate-200">
          {weekDays.map((day, index) => {
            const hebrew = gregorianToHebrew(day.date);
            const notesCount = notesCounts[day.date] || 0;
            const dayInfo = DAYS_OF_WEEK_COMBINED[index];
            const festividad = getFestividadForDate(day.date);
            
            return (
              <button
                key={day.date}
                onClick={() => handleDayClick(day.date)}
                className={`w-full p-4 hover:bg-slate-50 transition-colors text-left ${
                  day.isToday ? 'bg-yellow-50 border-l-4 border-yellow-500' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    {/* Día de la semana y fecha */}
                    <div className={`w-16 h-16 rounded-full flex flex-col items-center justify-center text-center ${
                      day.isToday 
                        ? 'bg-yellow-200 text-yellow-900' 
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      <div className="text-xs font-medium">
                        {dayInfo.es.substring(0, 3)}
                      </div>
                      <div className="text-lg font-bold">
                        {day.dayJs.date()}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-900">
                        {dayInfo.es}
                      </div>
                      {hebrew && (
                        <div className="text-sm text-slate-600 font-hebrew">
                          {formatHebrewDateShort(hebrew)}
                        </div>
                      )}
                      {festividad && (
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-lg">{festividad.emoji}</span>
                          <span className="text-sm font-medium" style={{ color: festividad.color }}>
                            {festividad.nombre}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {notesCount > 0 && (
                      <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
                        {notesCount}
                      </div>
                    )}
                    <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* VERSIÓN DESKTOP - Grilla de 7 columnas */}
      <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-7 gap-0">
          {weekDays.map((day, index) => {
            const hebrew = gregorianToHebrew(day.date);
            const notesCount = notesCounts[day.date] || 0;
            const dayInfo = DAYS_OF_WEEK_COMBINED[index];
            const festividad = getFestividadForDate(day.date);
            
            return (
              <div key={day.date} className="border-r border-slate-200 last:border-r-0">
                <div className={`p-4 border-b border-slate-200 ${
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
                
                <div className="p-4 min-h-40 flex flex-col">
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
                      className="w-full text-left p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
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
    </>
  );
};

export default CalendarWeek;