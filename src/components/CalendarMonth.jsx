import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getMonthDays, DAYS_OF_WEEK_COMBINED } from '../lib/dates';
import DayCell from './DayCell';

const CalendarMonth = () => {
  const { currentDateISO, notas } = useCalendarStore();
  
  const monthDays = useMemo(() => getMonthDays(currentDateISO), [currentDateISO]);
  
  const notesCounts = useMemo(() => {
    const counts = {};
    notas.forEach(note => {
      counts[note.dateISO] = (counts[note.dateISO] || 0) + 1;
    });
    return counts;
  }, [notas]);
  
  return (
    <>
      {/* VERSIÓN MÓVIL - Ultra compacta */}
      <div className="md:hidden bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Encabezados móvil - Solo primeras 3 letras */}
        <div className="grid grid-cols-7 bg-slate-100 text-xs">
          {DAYS_OF_WEEK_COMBINED.map((day, index) => (
            <div
              key={day.es}
              className={`p-1 text-center font-bold ${
                index === 5 ? 'bg-blue-100 text-blue-800' : 
                index === 6 ? 'bg-purple-100 text-purple-800' : 
                'text-slate-700'
              }`}
            >
              {day.es.substring(0, 3)}
            </div>
          ))}
        </div>
        
        {/* Grilla móvil - Muy compacta */}
        <div className="grid grid-cols-7 gap-px bg-slate-200">
          {monthDays.map((day) => (
            <DayCell
              key={day.date}
              day={day}
              notesCount={notesCounts[day.date] || 0}
              isMobile={true}
            />
          ))}
        </div>
      </div>

      {/* VERSIÓN DESKTOP - Completa con información hebrea */}
      <div className="hidden md:block bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-7 bg-gradient-to-r from-slate-50 to-slate-100">
          {DAYS_OF_WEEK_COMBINED.map((day, index) => (
            <div
              key={day.es}
              className={`p-4 text-center border-b-2 border-slate-200 ${
                index === 5 ? 'bg-blue-50' : index === 6 ? 'bg-purple-50' : ''
              }`}
            >
              <div className="text-base font-bold text-slate-900 mb-1 font-hebrew" dir="rtl">
                {day.he}
              </div>
              <div className="text-xs text-slate-600 font-medium">
                {day.es}
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7">
          {monthDays.map((day) => (
            <DayCell
              key={day.date}
              day={day}
              notesCount={notesCounts[day.date] || 0}
              isMobile={false}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CalendarMonth;