import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatDateHebrewFirst, gregorianToHebrew, formatHebrewDate } from '../lib/dates';
import { getFestividadForDate } from '../lib/festividades';
import NoteList from './NoteList';
import FestividadIndicator from './FestividadIndicator';

const CalendarDay = () => {
  const { currentDateISO, openModal, notas } = useCalendarStore();
  
  const hebrew = gregorianToHebrew(currentDateISO);
  const festividad = useMemo(() => getFestividadForDate(currentDateISO), [currentDateISO]);
  
  // Corregir: incluir 'notas' en las dependencias para que se actualice
  const dayNotes = useMemo(() => {
    return notas.filter(note => note.dateISO === currentDateISO);
  }, [currentDateISO, notas]);
  
  const handleNewNote = () => {
    openModal();
  };
  
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Encabezado del día con PRIORIDAD HEBREA - RESPONSIVO */}
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
        <div className="text-center">
          {/* FECHA HEBREA PRIMERO Y MÁS GRANDE - RESPONSIVA */}
          {hebrew && (
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-2 font-hebrew">
              {formatHebrewDate(hebrew)}
            </h2>
          )}
          
          {/* Fecha gregoriana secundaria */}
          <p className="text-sm sm:text-lg text-slate-600 mb-4">
            {formatDateHebrewFirst(currentDateISO)}
          </p>

          {/* Indicador de festividad si existe - EMOJI RESPONSIVO */}
          {festividad && (
            <div className="mb-4 flex flex-col items-center">
              <FestividadIndicator festividad={festividad} size="large" />
              <div className="mt-3 text-center">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2" style={{ color: festividad.color }}>
                  {festividad.nombre}
                </h3>
                <p className="text-sm sm:text-lg font-hebrew text-slate-600 mb-1" dir="rtl">
                  {festividad.nombreHebreo}
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  {festividad.descripcion}
                </p>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleNewNote}
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nueva Nota
          </button>
        </div>
      </div>
      
      {/* Lista de notas - RESPONSIVA */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-4">
            Notas del día ({dayNotes.length})
          </h3>
          <NoteList notes={dayNotes} />
        </div>
      </div>
    </div>
  );
};

export default CalendarDay;