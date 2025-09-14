import React, { useState } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatDateHebrewFirst, gregorianToHebrew, formatHebrewDate, getCurrentHebrewMonth, getCurrentHebrewYear } from '../lib/dates';
import dayjs from 'dayjs';

const DatePicker = () => {
  const { currentDateISO, setCurrentDate } = useCalendarStore();
  const [showPicker, setShowPicker] = useState(false);
  
  const hebrew = gregorianToHebrew(currentDateISO);
  const currentDate = dayjs(currentDateISO);
  const currentHebrewMonth = getCurrentHebrewMonth();
  const currentHebrewYear = getCurrentHebrewYear();
  
  const handleDateChange = (event) => {
    setCurrentDate(event.target.value);
    setShowPicker(false);
  };
  
  return (
    <div className="relative">
      <button
        onClick={() => setShowPicker(!showPicker)}
        className="flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-all duration-200 text-left shadow-md border border-slate-600/50"
        aria-expanded={showPicker}
        aria-label="Seleccionar fecha"
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <div>
          {/* PRIORIDAD HEBREA - FECHA HEBREA PRIMERO */}
          <div className="text-xs sm:text-sm font-medium text-white font-hebrew">
            {currentHebrewMonth && `${currentHebrewMonth} ${currentHebrewYear}`}
          </div>
          <div className="text-xs text-slate-300">
            {currentDate.format('MMM YYYY')}
          </div>
        </div>
        <svg 
          className={`w-3 h-3 sm:w-4 sm:h-4 text-slate-400 transition-transform ${showPicker ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {showPicker && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setShowPicker(false)}
          />
          
          {/* Date picker RESPONSIVO */}
          <div className="absolute top-full left-0 right-0 sm:right-auto mt-2 z-20 bg-white rounded-xl shadow-2xl border border-slate-200 p-4 sm:p-6 w-screen max-w-xs sm:max-w-sm sm:min-w-80 mx-auto sm:mx-0">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-slate-800 mb-3">Información de Fecha</h3>
              
              <div className="space-y-3">
                {/* FECHA HEBREA PRIMERO Y MÁS PROMINENTE */}
                {hebrew && (
                  <div className="p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border-l-4 border-purple-500">
                    <div className="text-xs sm:text-sm font-medium text-purple-800 mb-1">📅 Fecha Hebrea (Principal)</div>
                    <div className="text-sm sm:text-lg font-bold text-slate-900 font-hebrew">{formatHebrewDate(hebrew)}</div>
                  </div>
                )}
                
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-xs sm:text-sm font-medium text-blue-800 mb-1">🗓️ Fecha Gregoriana</div>
                  <div className="text-xs sm:text-sm text-slate-900">{formatDateHebrewFirst(currentDateISO)}</div>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Cambiar fecha
              </label>
              <input
                type="date"
                value={currentDateISO}
                onChange={handleDateChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900"
              />
            </div>
            
            <div className="pt-4 border-t border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <div className="font-medium text-slate-800 mb-1">🕕 Calendario Hebreo</div>
                  <div className="font-hebrew">Mes: {currentHebrewMonth}</div>
                  <div className="font-hebrew">Año: {currentHebrewYear}</div>
                </div>
                <div>
                  <div className="font-medium text-slate-800 mb-1">📆 Calendario Gregoriano</div>
                  <div>Mes: {currentDate.format('MMMM YYYY')}</div>
                  <div>Día: {currentDate.format('dddd')}</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DatePicker;