import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getMonthDays, DAYS_OF_WEEK_COMBINED } from '../lib/dates';
import DayCell from './DayCell';

const CalendarMonth = () => {
  const { currentDateISO, notas } = useCalendarStore();
  
  const monthDays = useMemo(() => getMonthDays(currentDateISO), [currentDateISO]);
  
  // Contar notas por fecha
  const notesCounts = useMemo(() => {
    const counts = {};
    notas.forEach(note => {
      counts[note.dateISO] = (counts[note.dateISO] || 0) + 1;
    });
    return counts;
  }, [notas]);
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Encabezados con PRIORIDAD HEBREA - RESPONSIVOS */}
      <div className="grid grid-cols-7 bg-gradient-to-r from-slate-50 to-slate-100">
        {DAYS_OF_WEEK_COMBINED.map((day, index) => (
          <div
            key={day.es}
            className={`p-2 sm:p-3 lg:p-4 text-center border-b-2 border-slate-200 ${
              index === 5 ? 'bg-blue-50' : index === 6 ? 'bg-purple-50' : ''
            }`}
          >
            {/* HEBREO PRIMERO - MÁS PROMINENTE - RESPONSIVO */}
            <div className="text-xs sm:text-sm lg:text-base font-bold text-slate-900 mb-0.5 sm:mb-1 font-hebrew" dir="rtl">
              {day.he}
            </div>
            {/* Español secundario - más pequeño */}
            <div className="text-xs text-slate-600 font-medium">
              {day.es}
            </div>
          </div>
        ))}
      </div>
      
      {/* Grilla de días RESPONSIVA */}
      <div className="grid grid-cols-7">
        {monthDays.map((day) => (
          <DayCell
            key={day.date}
            day={day}
            notesCount={notesCounts[day.date] || 0}
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarMonth;