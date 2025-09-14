import React, { useMemo } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { gregorianToHebrew, formatHebrewDateShort } from '../lib/dates';
import { getFestividadForDate } from '../lib/festividades';
import FestividadIndicator from './FestividadIndicator';

const DayCell = ({ day, notesCount = 0 }) => {
  const { setCurrentDate, setCurrentView } = useCalendarStore();
  
  const hebrew = gregorianToHebrew(day.date);
  const festividad = useMemo(() => getFestividadForDate(day.date), [day.date]);
  
  const handleClick = () => {
    setCurrentDate(day.date);
    setCurrentView('day');
  };
  
  // Determinar el color de fondo basado en si es hoy o hay festividad
  const getCellClasses = () => {
    let baseClasses = 'min-h-16 sm:min-h-24 lg:min-h-32 p-1 sm:p-2 cursor-pointer transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset hover:shadow-md';
    
    if (day.isToday) {
      baseClasses += ' bg-yellow-100 border-yellow-300 border-2 shadow-md hover:bg-yellow-200';
    } else if (festividad) {
      baseClasses += ` border-2 shadow-sm hover:shadow-lg`;
      baseClasses += ` bg-gradient-to-br from-white to-${festividad.color}10`;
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
          {/* FECHA HEBREA PRIMERO - RESPONSIVA */}
          {hebrew && (
            <div className={`text-xs sm:text-sm font-bold mb-0.5 sm:mb-1 font-hebrew ${
              day.isToday 
                ? 'text-yellow-800' 
                : festividad
                  ? `text-slate-900`
                  : day.isCurrentMonth ? 'text-slate-900' : 'text-slate-400'
            }`}>
              {hebrew.d} {hebrew.nombreMes}
            </div>
          )}
          
          {/* Número del día gregoriano - secundario y más pequeño */}
          <div className={`text-xs font-medium mb-1 sm:mb-2 ${
            day.isToday 
              ? 'text-yellow-700 bg-yellow-200 rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center mx-auto text-xs' 
              : festividad
                ? 'text-slate-600'
                : day.isCurrentMonth ? 'text-slate-600' : 'text-slate-400'
          }`}>
            {day.dayJs.date()}
          </div>
        </div>

        {/* Indicador de festividad con emoji - RESPONSIVO */}
        {festividad && (
          <div className="mb-1 sm:mb-2 flex justify-center">
            <FestividadIndicator festividad={festividad} size="small" />
          </div>
        )}
        
        {/* Área inferior con nombre de festividad y contador de notas */}
        <div className="flex flex-col items-center space-y-0.5 sm:space-y-1">
          {/* Nombre COMPLETO de festividad - RESPONSIVO */}
          {festividad && (
            <div 
              className="text-xs font-bold text-center leading-tight px-0.5 sm:px-1 py-0.5 rounded hidden sm:block"
              style={{ color: festividad.color }}
            >
              {festividad.nombre}
            </div>
          )}
          
          {/* Versión móvil - solo emoji y primera palabra */}
          {festividad && (
            <div 
              className="text-xs font-bold text-center leading-tight px-0.5 py-0.5 rounded sm:hidden"
              style={{ color: festividad.color }}
            >
              {festividad.nombre.split(' ')[0]}
            </div>
          )}
          
          {/* Contador de notas */}
          {notesCount > 0 && (
            <span className={`inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 text-xs text-white rounded-full ${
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