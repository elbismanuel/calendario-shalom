import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { gregorianToHebrew, formatHebrewDateShort } from '../lib/dates';
import { getFestividadForDate } from '../lib/festividades';
import FestividadIndicator from './FestividadIndicator';

const DayCell = ({ day, notesCount = 0, isMobile = false }) => {
  const { setCurrentDate, setCurrentView } = useCalendarStore();
  
  const hebrew = gregorianToHebrew(day.date);
  const festividad = useMemo(() => getFestividadForDate(day.date), [day.date]);
  
  const handleClick = () => {
    setCurrentDate(day.date);
    setCurrentView('day');
  };
  
  // VERSIÓN MÓVIL - Ultra compacta
  if (isMobile) {
    return (
      <button
        onClick={handleClick}
        className={`aspect-square p-1 text-xs transition-colors relative ${
          day.isToday 
            ? 'bg-yellow-200 text-yellow-900 font-bold' 
            : day.isCurrentMonth
              ? 'bg-white hover:bg-slate-50 text-slate-900'
              : 'bg-slate-100 text-slate-400'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          {/* Solo número del día en móvil */}
          <div className={`text-center ${day.isToday ? 'text-yellow-900' : ''}`}>
            {day.dayJs.date()}
          </div>
          
          {/* Indicador de festividad muy pequeño */}
          {festividad && (
            <div className="text-center text-xs">
              {festividad.emoji}
            </div>
          )}
          
          {/* Contador de notas muy pequeño */}
          {notesCount > 0 && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">
              {notesCount > 9 ? '9+' : notesCount}
            </div>
          )}
        </div>
      </button>
    );
  }

  // VERSIÓN DESKTOP - Completa con toda la información
  const getCellClasses = () => {
    let baseClasses = 'min-h-32 p-3 cursor-pointer transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500';
    
    if (day.isToday) {
      baseClasses += ' bg-yellow-100 border-yellow-300 border-2 shadow-md hover:bg-yellow-200';
    } else if (festividad) {
      baseClasses += ` border-2 shadow-sm hover:shadow-lg bg-gradient-to-br from-white`;
      baseClasses += ` to-${festividad.color}10`;
    } else {
      baseClasses += ' bg-white border border-slate-200 hover:bg-slate-50';
    }
    
    if (!day.isCurrentMonth) {
      baseClasses += ' text-slate-400 bg-slate-50';
    }
    
    return baseClasses;
  };

  return (
    <button
      className={getCellClasses()}
      onClick={handleClick}
      aria-label={`${formatHebrewDateShort(hebrew) || day.dayJs.format('D de MMMM')} ${festividad ? `- ${festividad.nombre}` : ''}`}
    >
      <div className="h-full flex flex-col justify-between">
        <div>
          {/* Fecha hebrea prominente en desktop */}
          {hebrew && (
            <div className={`text-sm font-bold mb-1 font-hebrew ${
              day.isToday 
                ? 'text-yellow-800' 
                : festividad
                  ? 'text-slate-900'
                  : day.isCurrentMonth ? 'text-slate-900' : 'text-slate-400'
            }`}>
              {hebrew.d} {hebrew.nombreMes}
            </div>
          )}
          
          {/* Número gregoriano secundario */}
          <div className={`text-xs font-medium mb-2 ${
            day.isToday 
              ? 'text-yellow-700 bg-yellow-200 rounded-full w-5 h-5 flex items-center justify-center mx-auto' 
              : 'text-slate-600'
          }`}>
            {day.dayJs.date()}
          </div>
        </div>

        {/* Festividad con emoji grande */}
        {festividad && (
          <div className="mb-2 flex justify-center">
            <FestividadIndicator festividad={festividad} size="small" />
          </div>
        )}
        
        <div className="flex flex-col items-center space-y-1">
          {/* Nombre completo de festividad */}
          {festividad && (
            <div 
              className="text-xs font-bold text-center leading-tight px-1 py-0.5 rounded"
              style={{ color: festividad.color }}
            >
              {festividad.nombre}
            </div>
          )}
          
          {/* Contador de notas */}
          {notesCount > 0 && (
            <span className={`inline-flex items-center justify-center w-5 h-5 text-xs text-white rounded-full ${
              day.isToday ? 'bg-yellow-600' : 'bg-blue-600'
            }`}>
              {notesCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

export default DayCell;