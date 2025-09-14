import React, { useState, useEffect } from 'react';
import { getDaysUntilNextFestividad } from '../lib/festividades';
import { getCurrentHebrewMonth } from '../lib/dates';

const NextFestivalCountdown = () => {
  const [countdown, setCountdown] = useState(null);
  const [currentHebrewMonth, setCurrentHebrewMonth] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getDaysUntilNextFestividad());
      setCurrentHebrewMonth(getCurrentHebrewMonth());
    };

    // Actualizar inmediatamente
    updateCountdown();

    // Actualizar cada hora
    const interval = setInterval(updateCountdown, 3600000);

    return () => clearInterval(interval);
  }, []);

  if (!countdown || !countdown.festividad) return null;

  const { days, festividad } = countdown;

  const getCountdownMessage = () => {
    if (days === 0) {
      return `¡Hoy es ${festividad.nombre}!`;
    } else if (days === 1) {
      return `${festividad.nombre} es mañana`;
    } else if (days <= 7) {
      return `${festividad.nombre} en ${days} días`;
    } else if (days <= 30) {
      return `${days} días hasta ${festividad.nombre}`;
    } else {
      return `${festividad.nombre} el ${countdown.date ? countdown.date.format('D [de] MMMM') : ''}`;
    }
  };

  const getCountdownColor = () => {
    if (days === 0) return 'bg-red-500';
    if (days <= 3) return 'bg-orange-500';
    if (days <= 7) return 'bg-yellow-500';
    if (days <= 30) return 'bg-blue-500';
    return 'bg-slate-500';
  };

  const getEmojiSize = () => {
    if (days === 0) return 'text-xl sm:text-2xl';
    if (days <= 7) return 'text-lg sm:text-xl';
    return 'text-base sm:text-lg';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 mb-4 border-l-4" style={{ borderLeftColor: festividad.color }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          {/* Emoji de la festividad */}
          <div className="flex items-center justify-center flex-shrink-0">
            <span className={`${getEmojiSize()}`}>{festividad.emoji}</span>
            <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ml-2 ${getCountdownColor()}`}></div>
          </div>
          
          <div className="min-w-0 flex-1">
            <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-tight">
              {getCountdownMessage()}
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 text-xs text-slate-600 mt-1">
              {currentHebrewMonth && (
                <span>Mes actual: {currentHebrewMonth}</span>
              )}
              {festividad.nombreHebreo && (
                <>
                  <span className="hidden sm:inline">•</span>
                  <span className="font-hebrew" dir="rtl">{festividad.nombreHebreo}</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        {days > 0 && (
          <div className="text-center sm:text-right flex-shrink-0">
            <div className="text-lg sm:text-xl font-bold text-slate-900">
              {days}
            </div>
            <div className="text-xs text-slate-500">
              {days === 1 ? 'día' : 'días'}
            </div>
          </div>
        )}
      </div>
      
      {/* Descripción de la festividad */}
      {festividad.descripcion && (
        <div className="mt-2 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            {festividad.descripcion}
          </p>
        </div>
      )}
    </div>
  );
};

export default NextFestivalCountdown;